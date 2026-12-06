<script lang="ts">
  import { selectRandomQuestions } from '$lib/data/parcial2_algo';
  import { gradesApi, authApi, API_URL, scheduleApi, getHealthUrl, apiUploadFile, examDraftApi, saveAlgoP2DraftKeepalive } from '$lib/api';
  import { currentUser } from '$lib/stores/auth';
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
  import { isP2LockedFor, getP2Window, getStudentOverride } from '$lib/guards/examLock';
  import { mergeDraftWithLocal, isResumableDraft } from '$lib/examDraft';
  import {
    P2_CONFIG, formatTimeP2, getAttemptLabelP2, getAttemptTypeP2, isAnsweredP2,
    scoreExamP2, buildP2ExamData, getLocalAttemptsP2, getSyncQueueP2,
    addToSyncQueueP2, removeFromSyncQueueP2, saveAnswersSnapshotP2,
    getSavedAnswersP2, clearSavedAnswersP2, setHealthCheckOkP2, isHealthCheckRecentP2
  } from '$lib/examP2';
  import { preloadedMyGrades, preloadingStatus, wakeUpStatus } from '$lib/stores/preloaded';

  const cfg = P2_CONFIG.algo;
  const STORAGE_KEY = cfg.storageKey;
  const DETAIL_KEY = cfg.detailKey;

  // Ventana propia: simulacro 30/11 08:00 → 01/12 18:30, evaluación 01/12 desde 18:30 hasta medianoche.
  // Dos estudiantes tienen ventana anticipada configurada por correo (ver guards/examLock.js).
  let examLocked = $derived(isP2LockedFor('algo', $currentUser));
  $effect(() => {
    if (!$currentUser) { goto('/login'); return; }
    if (examLocked) goto('/algoritmos');
  });

  let { data } = $props();

  let started = $state(false);
  let finished = $state(false);
  let startNotice = $state('');
  let serverDraftPromise: Promise<any> | null = null;
  let draftSaveTimer: ReturnType<typeof setTimeout> | null = null;
  let draftSaveInFlight = false;
  let draftDirty = false;
  let questions = $state<any[]>([]);
  let answers = $state<Record<number, any>>({});
  let currentIndex = $state(0);

  let timeLeft = $state(cfg.duration);
  // 19 teóricas × 4 min = 76 min; el resto del tiempo (120 - 76 = 44 min)
  // corresponde al ejercicio DFD (pregunta 20). Al vencer el tiempo de una
  // pregunta se deja SIN responder y avanza automáticamente (no anula).
  const timePerTheoryQuestion = 4 * 60;
  const theoryQuestionCount = 19;
  const timeForDfdQuestion = cfg.duration - theoryQuestionCount * timePerTheoryQuestion;
  const timeForQuestion = (index: number) => index < theoryQuestionCount ? timePerTheoryQuestion : timeForDfdQuestion;
  let questionTimeLeft = $state(timeForQuestion(0));
  let questionInterval: ReturnType<typeof setInterval> | null = null;
  let autoSkipped = $state(0);
  let timerInterval: ReturnType<typeof setInterval> | null = null;
  let tabSwitchCount = $state(0);
  let annulled = $state(false);
  let annulReason = $state('');
  let submitting = $state(false);
  let mcScore = $state(0); // puntaje automático (teoría)
  let mcTotal = $state(0); // máximo automático
  let pendingOpen = $state(0); // preguntas de revisión manual (abiertas + DFD)
  let results = $state<Record<number, { correct: boolean; userAnswer: any; correctAnswer: any }>>({});
  let dfdFile = $state<File | null>(null);
  let dfdFileName = $state('');
  let dfdUploadStatus = $state<'idle' | 'uploading' | 'success' | 'error'>('idle');
  let dfdUploadError = $state('');

  let currentAttemptNumber = $state(0);
  let serverAttempts = $state(0);
  let serverGrades = $state<any[]>(data.serverGrades || []);
  let loadingServer = $state(!data.serverGrades);
  let saveError = $state('');
  let saveSuccess = $state(false);
  let isSaving = $state(false);
  let serverCheckOk = $state(false);
  // Empieza en true: evita que el aviso "No se pudo verificar el servidor"
  // aparezca en el HTML inicial (SSR) antes del primer chequeo de salud.
  let checkingServer = $state(true);
  let pendingSyncCount = $state(0);
  let syncingInProgress = $state(false);

  const totalQuestions = cfg.totalQuestions;
  let totalTime = $state(cfg.duration);
  let isUnlimited = $derived($currentUser?.email === 'coordinacion@cinarsistemas.edu.co');
  let serverTimeOffset = $state(0);
  let srvWindowKind = $state<string | null>(null);
  let srvEvalStart = $state<number | null>(null);
  let srvEvalEnd = $state<number | null>(null);
  let srvMaxAttempts = $state<number | null>(null);
  let hasParcial2Override = $state(false);

  function getNow(): Date {
    return new Date(Date.now() + serverTimeOffset);
  }

  async function loadServerSchedule() {
    try {
      const sched = await scheduleApi.get();
      if (sched?.serverNow) {
        serverTimeOffset = sched.serverNow - Date.now();
      }
      const w = sched?.algoP2?.window;
      if (w) {
        srvWindowKind = w.kind;
        srvEvalStart = w.evalStart;
        srvEvalEnd = w.evalEnd;
        srvMaxAttempts = typeof w.maxAttempts === 'number' ? w.maxAttempts : null;
        hasParcial2Override = !!sched.algoP2.override;
      }
    } catch {}
  }

  function getLocalAttempts(): any[] {
    return getLocalAttemptsP2(STORAGE_KEY);
  }

  function getAttemptCount(): number {
    if (loadingServer) return getLocalAttempts().length;
    if (serverAttempts === 0) {
      try { localStorage.removeItem(STORAGE_KEY); localStorage.removeItem(DETAIL_KEY); } catch {}
      return 0;
    }
    return Math.max(serverAttempts, getLocalAttempts().length);
  }

  async function loadServerAttempts() {
    if (!$currentUser?.id) { loadingServer = false; return; }
    try {
      let all = data.serverGrades;
      if (!all || all.length === 0) {
        all = await gradesApi.getMine();
        preloadedMyGrades.set(all);
      }
      const examGrades = all.filter((g: any) => g.subject === 'Algoritmos - Parcial 2');
      serverGrades = examGrades;
      serverAttempts = examGrades.length;
    } catch {
      serverAttempts = getLocalAttempts().length;
    } finally {
      loadingServer = false;
    }
  }

  function getAvailableSlots(): { total: number; used: number; remaining: number; windowLabel: string; enabled: boolean } {
    const used = getAttemptCount();
    if (isUnlimited) {
      return { total: Infinity, used, remaining: Infinity, windowLabel: 'Intentos ilimitados (coordinador)', enabled: true };
    }

    const window = srvWindowKind
      ? { kind: srvWindowKind }
      : getP2Window('algo', $currentUser, getNow());

    if (window.kind === 'habilitado') {
      const max = srvMaxAttempts ?? getStudentOverride($currentUser)?.algoP2MaxAttempts ?? 2;
      return {
        total: max, used, remaining: Math.max(0, max - used),
        windowLabel: 'Simulacro y evaluación habilitados', enabled: used < max
      };
    }
    if (window.kind === 'preparacion') {
      return {
        total: 1, used: Math.min(used, 1), remaining: Math.max(0, 1 - used),
        windowLabel: hasParcial2Override ? 'Simulacro (tu ventana habilitada)' : 'Simulacro (30/11 08:00 → 01/12 18:30)',
        enabled: used < 1
      };
    }
    if (window.kind === 'evaluacion') {
      const usedInEval = Math.max(0, used - 1);
      return {
        total: 1, used: usedInEval, remaining: Math.max(0, 1 - usedInEval),
        windowLabel: 'Evaluación (01/12, 18:30 → medianoche)', enabled: used < 2
      };
    }
    return { total: 2, used, remaining: 0, windowLabel: 'Fuera de la ventana de examen', enabled: false };
  }

  let slots = $derived.by(() => getAvailableSlots());

  function buildDraftPayload() {
    const dfdKey = String(questions[currentIndex]?.id ?? 101);
    return {
      attemptNumber: currentAttemptNumber || (getAttemptCount() + 1),
      questions,
      answers,
      currentIndex,
      timeLeft,
      timeUsed: totalTime - timeLeft,
      tabSwitchCount,
      uploadedFileNames: dfdFileName ? { [dfdKey]: dfdFileName } : {},
      dfdSubmissions: {},
      clientUpdatedAt: Date.now()
    };
  }

  function loadServerDraft() {
    if (!serverDraftPromise) {
      serverDraftPromise = (async () => {
        try {
          const draft = await examDraftApi.getAlgoP2();
          return isResumableDraft(draft) ? draft : null;
        } catch {
          return null;
        }
      })();
    }
    return serverDraftPromise;
  }

  async function saveDraftNow() {
    if (!started || finished || annulled) return;
    if (draftSaveInFlight) { draftDirty = true; return; }
    draftSaveInFlight = true;
    try {
      await examDraftApi.saveAlgoP2(buildDraftPayload());
      draftDirty = false;
    } catch {
      // Si falla la red, el snapshot local sigue disponible.
    } finally {
      draftSaveInFlight = false;
      if (draftDirty) { draftDirty = false; queueDraftSave(900); }
    }
  }

  function queueDraftSave(delay = 700) {
    if (!started || finished) return;
    draftDirty = true;
    if (draftSaveTimer) clearTimeout(draftSaveTimer);
    draftSaveTimer = setTimeout(() => { draftSaveTimer = null; void saveDraftNow(); }, delay);
  }

  function saveDraftKeepalive() {
    if (!started || finished || annulled) return;
    try { saveAlgoP2DraftKeepalive(buildDraftPayload()); } catch {}
  }

  function handleBeforeUnload() {
    saveDraftKeepalive();
  }

  // Sin límite de tiempo: los estudiantes tienen todo el tiempo disponible para terminar su evaluación

  onMount(() => {
    void loadServerDraft();
    loadServerAttempts();
    loadServerSchedule();
    checkBackendHealth();
    window.addEventListener('beforeunload', handleBeforeUnload);
  });

  $effect(() => {
    if ($currentUser) loadServerAttempts();
  });

  function getProgressPercent(): number {
    const answered = Object.keys(answers).length;
    return (answered / totalQuestions) * 100;
  }

  async function startExam() {
    startNotice = '';
    const healthy = await checkBackendHealth();
    if (!healthy) {
      const proceed = confirm('El servidor no responde. Puedes comenzar, pero las respuestas se guardarán localmente y se sincronizarán después. ¿Deseas continuar?');
      if (!proceed) return;
    }

    const localSaved = getSavedAnswersP2(cfg);
    const serverSaved = await loadServerDraft();
    const saved = mergeDraftWithLocal(serverSaved, localSaved);

    if (saved && saved.questions && saved.answers && Object.keys(saved.answers).length > 0) {
      const resume = confirm(
        `Tienes un examen en progreso guardado (${Object.keys(saved.answers).length} preguntas respondidas).\n\nAceptar = continuar donde ibas.\nCancelar = no continuar ahora (tu progreso NO se borra).`
      );
      if (resume) {
        questions = saved.questions;
        answers = saved.answers;
        currentIndex = saved.currentIndex || 0;
        timeLeft = Number.isFinite(saved.timeLeft) ? saved.timeLeft : cfg.duration;
        questionTimeLeft = saved.questionTimeLeft || localSaved?.questionTimeLeft || timeForQuestion(saved.currentIndex || 0);
        autoSkipped = saved.autoSkipped ?? localSaved?.autoSkipped ?? 0;
        tabSwitchCount = saved.tabSwitchCount || 0;
        totalTime = timeLeft;
        started = true;
        finished = false;
        currentAttemptNumber = Number(saved.attemptNumber) || (getAttemptCount() + 1);
        const uploaded = Object.values(saved.uploadedFileNames || {});
        dfdFileName = typeof uploaded[0] === 'string' ? uploaded[0] : '';
        saveAnswersSnapshotP2(cfg, questions, answers, timeLeft, currentIndex, tabSwitchCount, { questionTimeLeft, autoSkipped });
        timerInterval = setInterval(() => { timeLeft--; }, 1000);
        document.addEventListener('visibilitychange', handleVisibility);
        return;
      }
      const discard = confirm(
        '¿Quieres borrar ese progreso guardado y empezar un examen nuevo?\n\nAceptar = borrar y empezar de nuevo.\nCancelar = conservar el progreso.'
      );
      if (!discard) {
        startNotice = 'Tu progreso sigue guardado. No se borró nada; puedes cerrar y volver cuando quieras, incluso desde otro equipo.';
        return;
      }
    }
    clearSavedAnswersP2(cfg);
    await examDraftApi.deleteAlgoP2().catch(() => {});

    // El ejercicio práctico (pregunta 20) se reparte por estudiante: mitad «Número mágico»,
    // mitad «Torres de Hanoi». El seed es estable para que un reintento no cambie el juego.
    questions = selectRandomQuestions(totalQuestions, $currentUser?.email || $currentUser?.username || $currentUser?.id || '');
    totalTime = cfg.duration;
    started = true;
    finished = false;
    answers = {};
    currentIndex = 0;
    timeLeft = cfg.duration;
    questionTimeLeft = timeForQuestion(0);
    autoSkipped = 0;
    if (questionInterval) { clearInterval(questionInterval); questionInterval = null; }
    tabSwitchCount = 0;
    annulled = false;
    annulReason = '';
    submitting = false;
    dfdFile = null;
    dfdFileName = '';
    dfdUploadStatus = 'idle';
    dfdUploadError = '';

    currentAttemptNumber = getAttemptCount() + 1;

    questionTimeLeft = timeForQuestion(0);
    timerInterval = setInterval(() => {
      if (annulled || finished) return;
      timeLeft--;
      if (timeLeft <= 0) {
        // Agotado el tiempo total: entrega normal (NO anulación).
        if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
        void handleSubmit();
      }
    }, 1000);
    questionInterval = setInterval(() => {
      if (annulled || finished) return;
      questionTimeLeft--;
      if (questionTimeLeft <= 0) handleQuestionTimeout();
    }, 1000);

    document.addEventListener('visibilitychange', handleVisibility);
  }

  function handleVisibility() {
    if (!document.hidden || !started || finished || annulled) return;
    tabSwitchCount++;
    if (tabSwitchCount >= 3) {
      annulled = true;
      annulReason = 'ANULADO por 3 cambios de pestaña';
      if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
      void handleSubmit(annulReason);
      return;
    }
    saveDraftKeepalive();
  }

  function goToQuestion(index: number) {
    if (index >= 0 && index < totalQuestions) {
      if (index > currentIndex && !isAnsweredP2(questions[currentIndex], answers[questions[currentIndex]?.id])) return;
      currentIndex = index;
      questionTimeLeft = timeForQuestion(index);
      queueDraftSave(400);
    }
  }

  function handleQuestionTimeout() {
    if (annulled || finished) return;
    if (currentIndex < totalQuestions - 1) {
      autoSkipped++;
      currentIndex++;
      questionTimeLeft = timeForQuestion(currentIndex);
    } else {
      // Última pregunta sin responder: se entrega el examen normalmente.
      void handleSubmit();
    }
  }

  function handleAnswer(value: any) {
    if (annulled || finished) return;
    answers[questions[currentIndex].id] = value;
    autoSaveAnswers();
    queueDraftSave();
  }

  function toggleMultiple(id: number, index: number) {
    const current = Array.isArray(answers[id]) ? [...answers[id]] : [];
    const next = current.includes(index) ? current.filter((i: number) => i !== index) : [...current, index];
    handleAnswer(next);
  }

  function setAssociation(id: number, leftIndex: number, rightIndex: number) {
    const current = Array.isArray(answers[id]) ? [...answers[id]] : [];
    while (current.length <= leftIndex) current.push(undefined);
    current[leftIndex] = rightIndex;
    handleAnswer(current);
  }

  function handleDfdFile(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.dfd')) {
      dfdUploadError = 'El archivo debe tener extensión .dfd';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      dfdUploadError = 'El archivo no puede superar los 2 MB';
      return;
    }
    dfdFile = file;
    dfdFileName = file.name;
    dfdUploadError = '';
    const qId = questions[currentIndex]?.id;
    if (qId !== undefined) answers[qId] = 'file-selected';
    autoSaveAnswers();
    queueDraftSave();
    void uploadDfd(file);
  }

  async function uploadDfd(file: File) {
    dfdUploadStatus = 'uploading';
    try {
      await apiUploadFile('/dfd/upload', file, {
        examType: 'parcial-2',
        period: '2026-4',
        attemptNumber: String(currentAttemptNumber || getAttemptCount() + 1),
        questionId: String(questions[currentIndex]?.id ?? 20)
      });
      dfdUploadStatus = 'success';
    } catch (err) {
      dfdUploadStatus = 'error';
      dfdUploadError = err instanceof Error ? err.message : 'No se pudo subir el archivo .dfd';
    }
  }

  function isQuestionAnswered(qId: number): boolean {
    return answers[qId] !== undefined && answers[qId] !== '';
  }

  function autoSaveAnswers() {
    if (!started || finished) return;
    saveAnswersSnapshotP2(cfg, questions, answers, timeLeft, currentIndex, tabSwitchCount, { questionTimeLeft, autoSkipped });
  }

  async function checkBackendHealth(): Promise<boolean> {
    if (isHealthCheckRecentP2(cfg)) {
      // Chequeo reciente: el servidor está OK; marcar explícitamente para no
      // dejar encendido el aviso de "No se pudo verificar el servidor".
      serverCheckOk = true;
      checkingServer = false;
      return true;
    }
    checkingServer = true;
    const baseUrl = getHealthUrl();
    try {
      for (let i = 0; i < 3; i++) {
        try {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 25000);
          await fetch(baseUrl, { signal: controller.signal, mode: 'cors' });
          clearTimeout(timeout);
          setHealthCheckOkP2(cfg);
          serverCheckOk = true;
          return true;
        } catch {
          if (i < 2) await new Promise(r => setTimeout(r, 3000));
        }
      }
      serverCheckOk = false;
      return false;
    } finally {
      checkingServer = false;
    }
  }

  async function processSyncQueue() {
    if (syncingInProgress) return;
    const queue = getSyncQueueP2(cfg.syncQueueKey);
    if (queue.length === 0) return;
    syncingInProgress = true;
    pendingSyncCount = queue.length;

    for (const entry of queue) {
      if (!$currentUser?.id) break;
      try {
        const res = await gradesApi.submitMine({
          subject: 'Algoritmos - Parcial 2',
          score: entry.score,
          max_score: entry.maxScore,
          period: '2026-4',
          comments: entry.comments,
          submittedAt: entry.createdAt || Date.now()
        });
        const grade = res.grade || res;
        if (grade && grade._id && entry.examData) {
          await gradesApi.updateMine(grade._id, { examData: entry.examData });
        }
        removeFromSyncQueueP2(cfg.syncQueueKey, entry.createdAt);
        pendingSyncCount--;
      } catch {
        break;
      }
    }
    syncingInProgress = false;
    pendingSyncCount = getSyncQueueP2(cfg.syncQueueKey).length;
    if (pendingSyncCount > 0) loadServerAttempts();
  }

  async function attemptSubmitWithRetry(maxRetries = 3, reason = ''): Promise<{ success: boolean; gradeId?: string; error?: string }> {
    const attemptNumLocal = getAttemptCount() + 1;

    for (let i = 0; i < maxRetries; i++) {
      try {
        const res = await gradesApi.submitMine({
          subject: 'Algoritmos - Parcial 2',
          score: mcScore,
          max_score: cfg.maxScore,
          period: '2026-4',
          comments: `${getAttemptLabelP2(attemptNumLocal)} | Teoría: ${mcScore}/${mcTotal} | Revisión manual: ${pendingOpen} | Cambios: ${tabSwitchCount}/3 | Tiempo: ${formatTimeP2(totalTime - timeLeft)}${reason ? ` | ${reason}` : ''}`,
          submittedAt: Date.now()
        });
        const grade = res.grade || res;
        if (grade && grade._id) {
          try {
            const examDataForServer = {
              attemptNumber: attemptNumLocal,
              tabSwitches: tabSwitchCount,
              timeUsed: totalTime - timeLeft,
              mcScore, mcTotal,
              dfdFile: dfdFileName || null,
              annulled,
              annulReason,
              questions: buildP2ExamData(questions, answers, cfg)
            };
            await gradesApi.updateMine(grade._id, { examData: JSON.stringify(examDataForServer) });
          } catch {}
          return { success: true, gradeId: grade._id };
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error de conexión';
        if (i < maxRetries - 1) {
          await new Promise(r => setTimeout(r, 3000 * (i + 1)));
        } else {
          return { success: false, error: msg };
        }
      }
    }
    return { success: false, error: 'No se pudo conectar después de varios intentos' };
  }

  async function retrySave() {
    saveError = '';
    saveSuccess = false;
    isSaving = true;
    const result = await attemptSubmitWithRetry(3);
    isSaving = false;
    if (result.success) {
      saveSuccess = true;
      const localList = getLocalAttempts();
      if (localList.length > 0) {
        localList[localList.length - 1].gradeId = result.gradeId;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(localList));
      }
      await loadServerAttempts();
    } else {
      saveError = result.error || 'Error al guardar';
    }
  }

  async function handleSubmit(reason = '') {
    if (submitting || finished) return;
    submitting = true;
    saveError = '';
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (questionInterval) {
      clearInterval(questionInterval);
      questionInterval = null;
    }

    const scored = scoreExamP2(questions, answers, cfg);
    const score = scored.score;
    const totalMc = scored.maxScore;
    const openCount = scored.manualCount;

    mcScore = score;
    mcTotal = totalMc;
    pendingOpen = openCount;
    results = scored.details as any;
    finished = true;

    const attemptNum = getAttemptCount() + 1;
    const localRecord = { date: new Date().toISOString(), mcScore: score, mcTotal: totalMc, openCount, tabSwitches: tabSwitchCount, timeUsed: totalTime - timeLeft, gradeId: undefined as string | undefined };

    const examData = {
      attemptNumber: attemptNum,
      tabSwitches: tabSwitchCount,
      timeUsed: totalTime - timeLeft,
      mcScore: score,
      mcTotal: totalMc,
      dfdFile: dfdFileName || null,
      annulled,
      annulReason,
      questions: buildP2ExamData(questions, answers, cfg)
    };

    let gradeId: string | undefined;
    if ($currentUser?.id) {
      isSaving = true;
      const result = await attemptSubmitWithRetry(3, reason || annulReason);
      isSaving = false;
      if (result.success) {
        gradeId = result.gradeId;
        localRecord.gradeId = result.gradeId;
        saveSuccess = true;
      } else {
        saveError = `No se pudo guardar en el servidor: ${result.error}. Las respuestas están guardadas localmente. Se reintentará automáticamente.`;
        addToSyncQueueP2(cfg.syncQueueKey, {
          score, maxScore: cfg.maxScore, openCount,
          comments: `${getAttemptLabelP2(attemptNum)} | Teoría: ${score}/${totalMc} | Revisión manual: ${openCount} | DFD: ${dfdFileName || 'sin archivo'} | Cambios: ${tabSwitchCount}/3 | Tiempo: ${formatTimeP2(totalTime - timeLeft)}${reason ? ` | ${reason}` : ''}`,
          examData: JSON.stringify(examData)
        });
      }
    }

    const localList = getLocalAttempts();
    localList.push(localRecord);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(localList));
    if (gradeId) await loadServerAttempts();

    clearSavedAnswersP2(cfg);
    if (draftSaveTimer) { clearTimeout(draftSaveTimer); draftSaveTimer = null; }
    void examDraftApi.deleteAlgoP2().catch(() => {});
    submitting = false;
  }

  onDestroy(() => {
    if (draftSaveTimer) {
      clearTimeout(draftSaveTimer);
      draftSaveTimer = null;
    }
    saveDraftKeepalive();
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (questionInterval) {
      clearInterval(questionInterval);
      questionInterval = null;
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', handleVisibility);
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    }
  });
</script>

<svelte:head>
  <title>Parcial 2 - Algoritmos</title>
</svelte:head>

<div class="page">
  <button class="back-btn" onclick={() => goto('/algoritmos')}>
    <span>←</span> Volver a Algoritmos
  </button>
  {#if !started && !finished}
    <div class="welcome-screen">
      <div class="welcome-card">
        <div class="welcome-icon">📋</div>
        <h1>Parcial 2 - Algoritmos</h1>
        <p class="welcome-subtitle">Evaluación de conocimientos</p>

        <div class="urgent-notice" role="alert">
          <strong>⚠️ AVISO URGENTE — NO CAMBIES DE PESTAÑA NI DE VENTANA</strong>
          <p>
            Durante el examen <strong>no realices consultas externas</strong>. Solo se permiten
            <strong>2 advertencias</strong> por cambiar de pestaña; en la <strong>tercera vez el parcial se ANULA
            automáticamente</strong> y se califica <strong>únicamente con lo contestado hasta ese momento</strong>.
          </p>
        </div>

        <div class="attempts-section">
          <h2>🎯 Intentos disponibles</h2>
          <p class="attempts-info">
            {#if isUnlimited}
              Dispones de <strong>intentos ilimitados</strong> como coordinador.
            {:else if srvWindowKind === 'habilitado'}
              Dispones de <strong>{slots.total} {slots.total === 1 ? 'intento' : 'intentos'}</strong> en tu ventana habilitada.
            {:else}
              Dispones de <strong>2 intentos</strong>: <strong>1 Simulacro</strong> (30/11 desde las 8:00 a. m.) y <strong>1 Evaluación</strong> (01/12 desde las 6:30 p. m. hasta medianoche).
            {/if}
          </p>
          <div class="attempts-grid">
            {#if srvWindowKind === 'habilitado' && !isUnlimited}
              {#each Array(Math.max(1, Math.min(slots.total, 10))) as _, i}
                {@const num = i + 1}
                {@const isUsed = getAttemptCount() >= num}
                {@const isAvailable = !isUsed && slots.enabled}
                <div class="attempt-card {isAvailable ? 'available' : (isUsed ? 'used' : 'blocked')}">
                  <div class="attempt-number">{getAttemptLabelP2(num)}</div>
                  <div class="attempt-type-badge {i === 0 ? 'prep' : 'eval'}">{i === 0 ? 'Simulacro' : (i === 1 ? 'Evaluación' : 'Adicional')}</div>
                  <div class="attempt-status">
                    {#if isUsed}
                      <span class="used-badge">✓ Utilizado</span>
                    {:else if isAvailable}
                      <span class="ready-badge">Disponible</span>
                    {:else}
                      <span class="blocked-badge">Bloqueado</span>
                    {/if}
                  </div>
                </div>
              {/each}
            {:else}
            <div class="attempt-card {isUnlimited || slots.enabled ? 'available' : (getAttemptCount() >= 1 ? 'used' : 'blocked')}">
              <div class="attempt-number">{getAttemptLabelP2(1)}</div>
              <div class="attempt-type-badge prep">Simulacro</div>
              <div class="attempt-status">
                {#if isUnlimited}
                  <span class="ready-badge">Disponible</span>
                {:else if getAttemptCount() >= 1}
                  <span class="used-badge">✓ Utilizado</span>
                {:else if slots.enabled && (slots.windowLabel.includes('Simulacro') || slots.windowLabel.includes('habilitados'))}
                  <span class="ready-badge">Disponible</span>
                {:else}
                  <span class="blocked-badge">—</span>
                {/if}
              </div>
            </div>
            <div class="attempt-card {isUnlimited || (slots.enabled && (slots.windowLabel.includes('Evaluación') || slots.windowLabel.includes('habilitados'))) ? 'available' : (getAttemptCount() >= 2 ? 'used' : 'blocked')}">
              <div class="attempt-number">{getAttemptLabelP2(2)}</div>
              <div class="attempt-type-badge eval">Evaluación</div>
              <div class="attempt-status">
                {#if isUnlimited}
                  <span class="ready-badge">Disponible</span>
                {:else if getAttemptCount() >= 2}
                  <span class="used-badge">✓ Utilizado</span>
                {:else if slots.enabled && (slots.windowLabel.includes('Evaluación') || slots.windowLabel.includes('habilitados'))}
                  <span class="ready-badge">Disponible</span>
                {:else}
                  <span class="blocked-badge">Bloqueado</span>
                {/if}
              </div>
            </div>
            {/if}
          </div>
          {#if !isUnlimited}
          <div class="window-info">
            {#if slots.windowLabel.includes('habilitados')}
              <strong>📅 Ventana habilitada:</strong> simulacro y evaluación disponibles hasta el cierre de tu ventana.<br>
            {:else if hasParcial2Override}
              <strong>📅 Simulacro:</strong> disponible en tu ventana habilitada hasta el 01/12 a las 6:30 p. m.<br>
            {:else}
              <strong>📅 Simulacro:</strong> 30/11 desde las 8:00 a. m. hasta el 01/12 a las 6:30 p. m.<br>
            {/if}
            <strong>📅 Evaluación:</strong> 01/12 desde las 6:30 p. m. hasta medianoche (hora Colombia)
          </div>
          {/if}
        </div>

        {#if serverGrades.length > 0}
          <div class="previous-attempts">
            <h2>📊 Intentos anteriores</h2>
            {#each serverGrades as g, i}
              <div class="attempt-history-item">
                <span class="attempt-label">{getAttemptLabelP2(i + 1)}</span>
                <span class="attempt-meta">{new Date(g.createdAt || g.date).toLocaleString('es-CO')}</span>
                <span class="attempt-meta">Puntaje: {g.score}/{g.max_score}</span>
                <span class="attempt-meta">{(g.comments || '').split('|')[0] || ''}</span>
              </div>
            {/each}
          </div>
        {/if}

        <div class="recommendations">
            <h2>📌 Recomendaciones importantes</h2>
            <ul>
              <li>
                <strong>⏱ Duración: 120 minutos.</strong> Las <strong>19 preguntas teóricas tienen 4 minutos cada una</strong> (76 min) y las <strong>preguntas 20 y 21 comparten los 44 minutos restantes</strong>. Si se agota el tiempo de una pregunta, se deja sin responder y avanza automáticamente.
              </li>
              <li>
                <strong>💯 Puntaje:</strong> las <strong>19 teóricas valen 10 puntos en total</strong> (10/19 cada una) y el <strong>Número mágico (P20) vale 10 puntos</strong> → base <strong>20</strong>. La <strong>pregunta 21 (Torres de Hanoi) es OPCIONAL y vale 15 puntos adicionales</strong>: se suma a tu nota; si obtienes menos que tu pregunta de menor puntaje, la reemplaza. <strong>Máximo posible: 35 puntos.</strong> Puedes dejar la P21 sin responder y no se penaliza.
              </li>
              <li>
                <strong>📝 Tipos de preguntas:</strong> <strong>selección única</strong> (6), <strong>selección múltiple</strong> (5),
                <strong>respuesta abierta</strong> (4), <strong>asociación de 5 elementos con 5</strong> (4) y un <strong>ejercicio DFD</strong> (pregunta 20).
              </li>
              <li>
                <strong>✅ Corrección automática:</strong> selección única, selección múltiple y asociación se califican al finalizar.
              </li>
              <li>
                <strong>⏳ Revisión manual:</strong> las respuestas abiertas y el archivo <code>.dfd</code> serán revisados por el docente.
              </li>
              <li>
                <strong>🚫 Sin consultas externas:</strong> No está permitido cambiar de pestaña o ventana. Recibes
                <strong>hasta 3 advertencias</strong>; en la tercera el examen se <strong>anula</strong> y se califica
                solo lo respondido hasta ese momento.
              </li>
              <li>
                <strong>⏳ Tiempo total:</strong> Al agotarse los 120 minutos el examen se entrega normalmente
                (sin anulación), calificando lo respondido hasta ese punto.
              </li>
              <li>
                <strong>✅ Navegación secuencial:</strong> Debes responder cada pregunta para poder avanzar a la siguiente.
                Puedes volver atrás con el botón Anterior.
              </li>
              <li>
                <strong>📊 Progreso:</strong> Revisa la barra de progreso para saber cuántas preguntas has respondido.
              </li>
              <li>
                <strong>💾 Auto-guardado:</strong> Tus respuestas se guardan automáticamente en <strong>este navegador</strong> al responder cada pregunta.
                Si cierras el examen sin terminar, podrás retomarlo en el mismo equipo. No borres los datos del navegador.
              </li>
          </ul>
        </div>

        {#if loadingServer}
          <p class="loading-text">Cargando datos del servidor...</p>
        {:else if slots.remaining > 0}
          {#if checkingServer}
            <p class="server-check">Verificando conexión con el servidor...</p>
          {:else if !isUnlimited && !serverCheckOk && getAttemptCount() === 0}
            <p class="server-warning">⚠ No se pudo verificar el servidor. Si continúas, las respuestas se guardarán localmente.</p>
          {/if}

          {#if pendingSyncCount > 0}
            <div class="sync-notice">
              ⏳ Tienes <strong>{pendingSyncCount} intento(s)</strong> pendiente(s) por sincronizar.
              <button onclick={processSyncQueue} disabled={syncingInProgress} class="sync-btn">
                {syncingInProgress ? 'Sincronizando...' : 'Sincronizar ahora'}
              </button>
            </div>
          {/if}

          {#if startNotice}
            <p class="start-notice">{startNotice}</p>
          {/if}

          <button onclick={startExam} class="start-btn" disabled={checkingServer}>
            {checkingServer ? 'Verificando...' : (getAttemptCount() === 0 ? 'Comenzar Examen' : `Iniciar ${getAttemptLabelP2(getAttemptCount() + 1)}`)}
          </button>
        {:else}
          <div class="no-attempts">
            <p>Una vez se asigne la fecha del taller o parcial en cuestión, ya se anunciará y se habilitará el acceso.</p>
          </div>
          <a href="/" class="back-btn">Volver al Inicio</a>
        {/if}
      </div>
    </div>

  {:else if finished}
    <div class="finish-screen">
      <div class="finish-card">
        <div class="finish-icon">{annulled ? '⛔' : '✅'}</div>
        <h1>{getAttemptLabelP2(currentAttemptNumber)} — {annulled ? 'Anulado' : 'Finalizado'}</h1>
        {#if annulled}
          <div class="annul-banner" role="status">
            ⛔ {annulReason}. Se calificó únicamente lo respondido hasta ese momento.
          </div>
        {/if}
        {#if tabSwitchCount > 0}
          <p class="tab-warning">
            ⚠ Se detectaron {tabSwitchCount} cambio(s) de pestaña durante el examen.
          </p>
        {/if}
        <p class="finish-info">Has completado el Parcial 2 de Algoritmos.</p>

        <div class="score-section">
          <div class="score-card">
            <div class="score-value">{mcScore}/{mcTotal}</div>
            <div class="score-label">Selección múltiple</div>
            <div class="score-status auto">✓ Corregido automáticamente</div>
          </div>
          <div class="score-card">
            <div class="score-value">{pendingOpen}</div>
            <div class="score-label">Preguntas abiertas</div>
            <div class="score-status pending">⏳ Pendiente de revisión</div>
          </div>
        </div>

        {#if saveSuccess}
          <div class="save-success">✅ Calificación guardada exitosamente en el servidor.</div>
        {/if}
        {#if saveError}
          <div class="save-error">⚠ {saveError}</div>
          <button onclick={retrySave} disabled={isSaving} class="retry-btn">
            {isSaving ? 'Guardando...' : '🔄 Reintentar guardado'}
          </button>
        {/if}

        <div class="summary">
          <div class="summary-item">
            <span class="summary-label">Preguntas respondidas</span>
            <span class="summary-value">{Object.keys(answers).length} / {totalQuestions}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">Tiempo utilizado</span>
            <span class="summary-value">{formatTimeP2(totalTime - timeLeft)}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">Preguntas saltadas por tiempo</span>
            <span class="summary-value">{autoSkipped}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">Intentos restantes</span>
            <span class="summary-value">{slots.remaining}</span>
          </div>
        </div>

        <div class="answers-review">
          <h2>Detalle de respuestas</h2>
          {#each questions as q, i}
            <div class="review-item">
              <span class="review-num">Pregunta {i + 1}</span>
              {#if results[q.id]}
                {#if results[q.id]?.correct}
                  <span class="review-status correct">✓ Correcta</span>
                {:else if isQuestionAnswered(q.id)}
                  <span class="review-status incorrect">✗ Incorrecta</span>
                {:else}
                  <span class="review-status unanswered">— Sin responder</span>
                {/if}
              {:else}
                {#if isQuestionAnswered(q.id)}
                  <span class="review-status pending-review">⏳ Por revisar</span>
                {:else}
                  <span class="review-status unanswered">— Sin responder</span>
                {/if}
              {/if}
            </div>
          {/each}
        </div>

        {#if slots.remaining > 0}
          <button onclick={() => { finished = false; }} class="start-btn" style="margin-bottom:0.75rem">
            {slots.remaining > 0 ? `Realizar ${getAttemptLabelP2(getAttemptCount() + 1)}` : ''}
          </button>
        {/if}
        <a href="/" class="back-btn">Volver al Inicio</a>
      </div>
    </div>

  {:else}
    <div class="exam-screen">
      <div class="exam-header">
        <div class="exam-header-left">
          <h1>{getAttemptLabelP2(currentAttemptNumber)}</h1>
          <span class="question-counter">Pregunta {currentIndex + 1} de {totalQuestions}</span>
        </div>
        <div class="exam-header-right">
          <span class="question-timer" class:urgent={questionTimeLeft <= 30 && !annulled}>
            ⏱ {formatTimeP2(questionTimeLeft)} / pregunta
          </span>
          {#if tabSwitchCount > 0}
            <span class="tab-warning-badge">{annulled ? '⛔ Examen anulado' : `⚠ Advertencia ${tabSwitchCount} de 2 permitidas — la 3.ª anula el parcial`}</span>
          {/if}
        </div>
      </div>

      <div class="progress-bar-container">
        <div class="progress-bar" style="transform: scaleX({getProgressPercent() / 100})"></div>
      </div>

      <div class="exam-body">
  <div class="question-card">
          <div class="question-header">
            <span class="question-type-badge {questions[currentIndex]?.type === 'open' || questions[currentIndex]?.type === 'dfd' ? 'open' : 'mc'}">
              {questions[currentIndex]?.type === 'mc' ? 'Selección única'
                : questions[currentIndex]?.type === 'multiple' ? 'Selección múltiple'
                : questions[currentIndex]?.type === 'association' ? 'Asociación'
                : questions[currentIndex]?.type === 'dfd' ? 'Ejercicio DFD' : 'Respuesta abierta'}
            </span>
            <span class="question-tema">Tema {questions[currentIndex]?.tema}</span>
            <span class="question-counter">{currentIndex + 1} / {totalQuestions}</span>
            {#if questions[currentIndex]?.variant === 'torres-hanoi'}
              <span class="optional-badge">⭐ OPCIONAL — 15 pts adicionales (puedes dejarla sin responder)</span>
            {/if}
          </div>

          <p class="question-text">{questions[currentIndex]?.question}</p>

          {#if questions[currentIndex]?.type === 'mc'}
            <div class="options">
              {#each questions[currentIndex].options as option, optIndex}
                <label class="option-label {answers[questions[currentIndex]?.id] === optIndex ? 'selected' : ''}">
                  <input
                    type="radio"
                    name="question-{questions[currentIndex]?.id}"
                    value={optIndex}
                    checked={answers[questions[currentIndex]?.id] === optIndex}
                    onchange={() => handleAnswer(optIndex)}
                  />
                  <span class="option-text">{option}</span>
                </label>
              {/each}
            </div>
          {:else if questions[currentIndex]?.type === 'multiple'}
            <p class="option-hint">Selecciona todas las opciones que correspondan.</p>
            <div class="options">
              {#each questions[currentIndex].options as option, optIndex}
                <label class="option-label {Array.isArray(answers[questions[currentIndex]?.id]) && answers[questions[currentIndex].id].includes(optIndex) ? 'selected' : ''}">
                  <input
                    type="checkbox"
                    checked={Array.isArray(answers[questions[currentIndex]?.id]) && answers[questions[currentIndex].id].includes(optIndex)}
                    onchange={() => toggleMultiple(questions[currentIndex].id, optIndex)}
                  />
                  <span class="option-text">{option}</span>
                </label>
              {/each}
            </div>
          {:else if questions[currentIndex]?.type === 'association'}
            <div class="association-grid">
              {#each questions[currentIndex].left as leftItem, leftIndex}
                <div class="association-row">
                  <span class="association-left">{leftIndex + 1}. {leftItem}</span>
                  <select
                    class="association-select"
                    value={answers[questions[currentIndex]?.id]?.[leftIndex] ?? ''}
                    onchange={(e) => setAssociation(questions[currentIndex].id, leftIndex, Number((e.target as HTMLSelectElement).value))}
                  >
                    <option value="" disabled>Selecciona…</option>
                    {#each questions[currentIndex].right as rightItem, rightIndex}
                      <option value={rightIndex}>{rightItem}</option>
                    {/each}
                  </select>
                </div>
              {/each}
            </div>
          {:else if questions[currentIndex]?.type === 'dfd'}
            <div class="dfd-upload">
              <p>Descarga el enunciado y sube tu archivo <code>.dfd</code> resuelto (máx. 2 MB).</p>
              <input type="file" accept=".dfd" onchange={handleDfdFile} />
              {#if dfdFileName}<p class="dfd-file-name">📎 {dfdFileName}</p>{/if}
              {#if dfdUploadStatus === 'uploading'}<p class="dfd-status">⬆️ Subiendo archivo…</p>{/if}
              {#if dfdUploadStatus === 'success'}<p class="dfd-status ok">✅ Archivo subido correctamente</p>{/if}
              {#if dfdUploadError}<p class="dfd-status error">⚠ {dfdUploadError}</p>{/if}
            </div>
          {:else}
            <textarea
              class="open-answer"
              placeholder="Escribe tu respuesta aquí..."
              value={answers[questions[currentIndex]?.id] || ''}
              oninput={(e) => handleAnswer((e.target as HTMLTextAreaElement).value)}
            ></textarea>
          {/if}
        </div>

        <div class="exam-actions">
          <button
            class="nav-btn"
            onclick={() => goToQuestion(currentIndex - 1)}
            disabled={currentIndex === 0}
          >
            ← Anterior
          </button>

          {#if currentIndex < totalQuestions - 1}
            <button
              class="nav-btn"
              onclick={() => goToQuestion(currentIndex + 1)}
              disabled={!isAnsweredP2(questions[currentIndex], answers[questions[currentIndex]?.id])}
            >
              Siguiente →
            </button>
          {:else}
            <button class="submit-btn" onclick={() => handleSubmit()}>
              Finalizar {getAttemptTypeP2(currentAttemptNumber)}
            </button>
          {/if}
        </div>
      </div>
    </div>
  {/if}
</div>

<style>
  .page {
    padding: 1rem 0;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .welcome-screen, .finish-screen {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: 1rem;
  }

  .welcome-card, .finish-card {
    background: var(--color-surface);
    backdrop-filter: blur(10px);
    border-radius: 16px;
    padding: 2.5rem;
    width: 100%;
    max-width: 680px;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
  }

  .welcome-icon, .finish-icon {
    font-size: 3rem;
    text-align: center;
    margin-bottom: 0.75rem;
  }

  .welcome-card h1, .finish-card h1 {
    font-size: 1.6rem;
    text-align: center;
    margin: 0 0 0.25rem;
  }

  .welcome-subtitle {
    text-align: center;
    color: var(--color-text-secondary);
    margin: 0 0 1.5rem;
    font-size: 0.95rem;
  }

  .attempts-section {
    margin-bottom: 1.5rem;
  }

  .attempts-section h2 {
    font-size: 1.05rem;
    margin: 0 0 0.5rem;
  }

  .attempts-info {
    font-size: 0.9rem;
    color: var(--color-text-secondary);
    margin: 0 0 1rem;
  }

  .attempts-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.6rem;
    margin-bottom: 0.75rem;
  }

  .attempt-card {
    border: 2px solid #e5e7eb;
    border-radius: 10px;
    padding: 0.75rem;
    text-align: center;
    background: var(--color-surface-alt);
  }

  .attempt-card.available {
    border-color: #22c55e;
    background: var(--color-success-bg);
  }

  .attempt-card.used {
    border-color: var(--color-border);
    background: var(--color-surface-alt);
    opacity: 0.7;
  }

  .attempt-card.blocked {
    border-color: #fca5a5;
    background: var(--color-error-bg);
    opacity: 0.7;
  }

  .attempt-number {
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--color-text-primary);
    margin-bottom: 0.2rem;
  }

  .attempt-type-badge {
    font-size: 0.65rem;
    font-weight: 700;
    padding: 0.1rem 0.45rem;
    border-radius: 10px;
    display: inline-block;
    margin-bottom: 0.3rem;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  .attempt-type-badge.prep {
    background: var(--color-info-bg);
    color: var(--color-info-text);
  }

  .attempt-type-badge.eval {
    background: var(--color-success-bg);
    color: var(--color-success-text);
  }

  .attempt-status {
    font-size: 0.72rem;
    font-weight: 600;
  }

  .ready-badge {
    color: var(--color-success-text);
  }

  .used-badge {
    color: var(--color-text-secondary);
  }

  .blocked-badge {
    color: var(--color-error-text);
  }

  .window-info {
    font-size: 0.8rem;
    color: var(--color-text-secondary);
    line-height: 1.6;
    background: var(--color-surface-alt);
    padding: 0.6rem 0.85rem;
    border-radius: 8px;
  }

  .previous-attempts {
    margin-bottom: 1.5rem;
  }

  .previous-attempts h2 {
    font-size: 1rem;
    margin: 0 0 0.6rem;
  }

  .attempt-history-item {
    display: flex;
    gap: 0.75rem;
    align-items: center;
    padding: 0.45rem 0;
    border-bottom: 1px solid #f3f4f6;
    font-size: 0.82rem;
    flex-wrap: wrap;
  }

  .attempt-label {
    font-weight: 700;
    color: var(--color-text-primary);
    min-width: 80px;
  }

  .attempt-meta {
    color: var(--color-text-secondary);
  }

  .no-attempts {
    text-align: center;
    padding: 2rem;
    color: var(--color-error-text);
    font-weight: 600;
    background: var(--color-error-bg);
    border-radius: 10px;
    margin-bottom: 1rem;
  }

  .recommendations {
    background: var(--color-surface-alt);
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
    border-top: 2px solid var(--cat-color, #e2e8f0);
  }

  .recommendations h2 {
    font-size: 1.05rem;
    margin: 0 0 1rem;
    color: var(--color-theme-1, #3b82f6);
  }

  .recommendations ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .recommendations li {
    font-size: 0.92rem;
    line-height: 1.5;
    color: var(--color-text-primary);
    padding-left: 0.25rem;
  }

  .start-btn, .back-btn {
    display: block;
    width: 100%;
    padding: 1rem;
    background: var(--color-theme-1, #3b82f6);
    color: white;
    border: none;
    border-radius: 10px;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    transition: opacity 0.2s;
    text-align: center;
    text-decoration: none;
  }

  .start-btn:hover, .back-btn:hover {
    opacity: 0.9;
  }

  .exam-screen {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .exam-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .exam-header-left h1 {
    font-size: 1.3rem;
    margin: 0;
  }

  .question-counter {
    font-size: 0.85rem;
    color: var(--color-text-secondary);
  }

  .exam-header-right {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .tab-warning-badge {
    background: var(--color-warning-bg);
    color: var(--color-warning-text);
    padding: 0.3rem 0.65rem;
    border-radius: 6px;
    font-size: 0.78rem;
    font-weight: 600;
  }

  .timer {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    background: var(--color-success-bg);
    padding: 0.5rem 1rem;
    border-radius: 8px;
    font-weight: 700;
    font-size: 1.1rem;
    font-variant-numeric: tabular-nums;
  }

  .timer-warning {
    background: var(--color-error-bg);
    color: var(--color-error-text);
    animation: pulse 1s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
  }

  .timer-icon {
    font-size: 1.1rem;
  }

  .progress-bar-container {
    width: 100%;
    height: 6px;
    background: var(--color-surface-alt);
    border-radius: 3px;
    overflow: hidden;
  }

  .progress-bar {
    height: 100%;
    width: 100%;
    background: var(--color-theme-1, #3b82f6);
    border-radius: 3px;
    transform-origin: left;
    transition: transform 0.3s ease;
  }

  .exam-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

.question-card {
    background: var(--color-surface);
    backdrop-filter: blur(10px);
    border-radius: 14px;
    padding: 2rem;
    box-shadow: 0 2px 16px rgba(0, 0, 0, 0.06);
    flex: 1;
  }

  .question-header {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 1.25rem;
  }

  .question-type-badge {
    padding: 0.25rem 0.7rem;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  .question-type-badge.mc {
    background: var(--color-info-bg);
    color: var(--color-info-text);
  }

  .question-type-badge.open {
    background: var(--color-warning-bg);
    color: var(--color-warning-text);
  }

  .question-tema {
    font-size: 0.78rem;
    color: var(--color-text-secondary);
    font-weight: 600;
  }

  .question-text {
    font-size: 1.05rem;
    line-height: 1.6;
    color: var(--color-text-primary);
    margin: 0 0 1.5rem;
    font-weight: 500;
  }

  .options {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .option-label {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 0.85rem 1rem;
    border: 2px solid #e5e7eb;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 0.95rem;
    line-height: 1.4;
  }

  .option-label:hover {
    border-color: var(--color-border);
    background: var(--color-surface-alt);
  }

  .option-label.selected {
    border-color: var(--color-theme-1, #3b82f6);
    background: var(--color-info-bg);
  }

  .option-label input[type="radio"] {
    margin-top: 0.15rem;
    accent-color: var(--color-theme-1, #3b82f6);
  }

  .option-text {
    flex: 1;
  }

  .open-answer {
    width: 100%;
    min-height: 160px;
    padding: 1rem;
    border: 2px solid #e5e7eb;
    border-radius: 10px;
    font-size: 0.95rem;
    font-family: inherit;
    line-height: 1.6;
    resize: vertical;
    transition: border-color 0.2s;
    box-sizing: border-box;
  }

  .open-answer:focus {
    outline: none;
    border-color: var(--color-theme-1, #3b82f6);
  }

  .exam-actions {
    display: flex;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .nav-btn {
    padding: 0.7rem 1.5rem;
    border: 2px solid #e5e7eb;
    border-radius: 10px;
    background: var(--color-surface);
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    color: var(--color-text-primary);
  }

  .nav-btn:hover:not(:disabled) {
    border-color: var(--color-theme-1, #3b82f6);
    color: var(--color-theme-1, #3b82f6);
  }

  .nav-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .submit-btn {
    padding: 0.7rem 1.5rem;
    background: #16a34a;
    color: white;
    border: none;
    border-radius: 10px;
    font-size: 0.95rem;
    font-weight: 700;
    cursor: pointer;
    transition: opacity 0.2s;
  }

  .submit-btn:hover {
    opacity: 0.9;
  }

  .finish-card {
    text-align: center;
  }

  .tab-warning {
    background: var(--color-warning-bg);
    color: var(--color-warning-text);
    padding: 0.75rem;
    border-radius: 8px;
    font-size: 0.9rem;
    margin: 1rem 0;
  }

  .finish-info {
    color: var(--color-text-secondary);
    margin: 0.5rem 0 1.5rem;
  }

  .save-error {
    background: var(--color-error-bg);
    border: 1px solid #fca5a5;
    color: var(--color-error-text);
    padding: 0.75rem 1rem;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 600;
    margin-bottom: 1rem;
    text-align: center;
  }

  .summary {
    display: flex;
    justify-content: center;
    gap: 2rem;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
  }

  .summary-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
  }

  .summary-label {
    font-size: 0.82rem;
    color: var(--color-text-secondary);
    font-weight: 600;
  }

  .summary-value {
    font-size: 1.3rem;
    font-weight: 700;
    color: var(--color-text-primary);
  }

  .answers-review {
    text-align: left;
    margin-bottom: 1.5rem;
  }

  .answers-review h2 {
    font-size: 1rem;
    margin: 0 0 0.75rem;
  }

  .review-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0;
    border-bottom: 1px solid #f3f4f6;
    font-size: 0.88rem;
  }

  .review-num {
    font-weight: 600;
    color: var(--color-text-primary);
  }

  .review-status {
    font-weight: 600;
  }

  .score-section {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
    justify-content: center;
    flex-wrap: wrap;
  }

  .score-card {
    background: var(--color-surface-alt);
    border: 2px solid #e5e7eb;
    border-radius: 12px;
    padding: 1.25rem 1.5rem;
    text-align: center;
    flex: 1;
    min-width: 180px;
    max-width: 260px;
  }

  .score-value {
    font-size: 2rem;
    font-weight: 800;
    color: var(--color-theme-1, #3b82f6);
  }

  .score-label {
    font-size: 0.85rem;
    color: var(--color-text-secondary);
    font-weight: 600;
    margin: 0.25rem 0 0.5rem;
  }

  .score-status {
    font-size: 0.75rem;
    font-weight: 700;
    padding: 0.2rem 0.6rem;
    border-radius: 20px;
    display: inline-block;
  }

  .score-status.auto {
    background: var(--color-success-bg);
    color: var(--color-success-text);
  }

  .score-status.pending {
    background: var(--color-warning-bg);
    color: var(--color-warning-text);
  }

  .review-status.unanswered {
    color: var(--color-text-secondary);
  }

  .review-status.correct {
    color: var(--color-success-text);
  }

  .review-status.incorrect {
    color: var(--color-error-text);
  }

  .review-status.pending-review {
    color: var(--color-warning-text);
  }

  @media (max-width: 600px) {
    .welcome-card, .finish-card {
      padding: 1.25rem;
    }

    .welcome-card h1, .finish-card h1 {
      font-size: 1.2rem;
    }

    .attempts-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .attempt-card {
      padding: 0.5rem;
    }

    .attempt-number {
      font-size: 0.75rem;
    }

    .exam-header {
      flex-direction: column;
      align-items: stretch;
    }

    .exam-header-right {
      justify-content: space-between;
    }

    .exam-header-left h1 {
      font-size: 1.1rem;
    }

    .timer {
      font-size: 0.95rem;
      padding: 0.4rem 0.75rem;
    }

    .question-card {
      padding: 1rem;
    }

    .question-text {
      font-size: 0.95rem;
    }

    .option-label {
      padding: 0.65rem 0.85rem;
      font-size: 0.88rem;
    }

    .open-answer {
      min-height: 120px;
      padding: 0.75rem;
      font-size: 0.88rem;
    }

    .exam-actions {
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .exam-actions .nav-btn,
    .exam-actions .submit-btn {
      flex: 1;
      min-width: 0;
      text-align: center;
      padding: 0.6rem 0.75rem;
      font-size: 0.85rem;
    }

    .exam-actions .submit-btn {
      width: 100%;
    }

    .score-section {
      flex-direction: column;
      align-items: stretch;
    }

    .score-card {
      min-width: 0;
      max-width: none;
    }

    .score-value {
      font-size: 1.5rem;
    }

    .summary {
      gap: 1rem;
    }

    .summary-value {
      font-size: 1.1rem;
    }

    .recommendations {
      padding: 1rem;
    }

    .recommendations li {
      font-size: 0.85rem;
    }

    .previous-attempts {
      font-size: 0.82rem;
    }

    .attempt-history-item {
      font-size: 0.75rem;
      gap: 0.4rem;
    }

    .attempt-label {
      min-width: 60px;
    }

    .window-info {
      font-size: 0.72rem;
    }

    .tab-warning-badge {
      font-size: 0.7rem;
      padding: 0.2rem 0.5rem;
    }
  }

  .back-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-text-secondary);
    padding: 0.4rem 1rem;
    border-radius: 20px;
    font-size: 0.82rem;
    cursor: pointer;
    margin-bottom: 1.5rem;
    transition: border-color 0.2s ease, transform 0.15s ease;
  }

  .back-btn:hover {
    color: var(--color-text-primary);
    border-color: var(--color-accent);
    transform: translateX(-3px);
  }

  .back-btn:active {
    transform: scale(0.96);
  }

  .server-check, .server-warning {
    text-align: center;
    padding: 0.6rem;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 600;
    margin-bottom: 0.75rem;
  }

  .server-check { background: var(--color-info-bg); color: var(--color-info-text); }
  .server-warning { background: var(--color-warning-bg); color: var(--color-warning-text); }

  .start-notice {
    text-align: center;
    padding: 0.7rem 1rem;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 600;
    margin-bottom: 0.75rem;
    background: var(--color-info-bg);
    color: var(--color-info-text);
    border: 1px solid var(--color-info-text);
  }

  .sync-notice {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    background: var(--color-warning-bg);
    border: 1px solid #fde68a;
    padding: 0.6rem 1rem;
    border-radius: 8px;
    font-size: 0.85rem;
    margin-bottom: 0.75rem;
    flex-wrap: wrap;
  }

  .sync-btn {
    padding: 0.4rem 0.85rem;
    background: #1d4ed8;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
  }

  .sync-btn:disabled { opacity: 0.6; cursor: not-allowed; }

  .save-success {
    background: var(--color-success-bg);
    border: 1px solid #86efac;
    color: var(--color-success-text);
    padding: 0.75rem 1rem;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 600;
    margin-bottom: 1rem;
    text-align: center;
  }

  .retry-btn {
    display: block;
    width: 100%;
    padding: 0.75rem;
    background: #dc2626;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 0.95rem;
    font-weight: 700;
    cursor: pointer;
    margin-bottom: 1rem;
    transition: opacity 0.2s;
  }

  .retry-btn:hover { opacity: 0.9; }
  .retry-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  .start-btn:disabled { opacity: 0.6; cursor: not-allowed; }
  .optional-badge {
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--color-warning-text);
    background: var(--color-warning-bg);
    border: 1px solid #fcd34d;
    border-radius: 999px;
    padding: 0.25rem 0.6rem;
  }

  .question-timer {
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    color: var(--color-info-text);
    background: var(--color-info-bg);
    border: 1px solid #bfdbfe;
    border-radius: 999px;
    padding: 0.3rem 0.7rem;
    font-size: 0.85rem;
  }
  .question-timer.urgent { color: var(--color-error-text); background: var(--color-error-bg); border-color: var(--color-border); }

  .annul-banner {
    background: var(--color-error-bg);
    border: 1px solid #fecaca;
    color: var(--color-error-text);
    border-radius: 10px;
    padding: 0.9rem 1rem;
    margin: 0.75rem 0 1rem;
    font-weight: 600;
  }

  /* Parcial 2 — nuevos tipos de pregunta */
  .option-hint { font-size: 0.9rem; color: var(--color-text-secondary); margin: 0.25rem 0 0.75rem; }
  .association-grid { display: grid; gap: 0.6rem; margin-top: 0.5rem; }
  .association-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; align-items: center; }
  .association-left { font-weight: 600; color: var(--color-text-primary); }
  .association-select { width: 100%; padding: 0.6rem 0.7rem; border: 1px solid #d1d5db; border-radius: 8px; background: var(--color-surface); color: var(--color-text-primary); }
  .dfd-upload { display: grid; gap: 0.6rem; padding: 1rem; border: 1px dashed #93c5fd; border-radius: 10px; background: var(--color-surface-alt); }
  .dfd-file-name { font-weight: 600; }
  .dfd-status.ok { color: var(--color-success-text); }
  .dfd-status.error { color: var(--color-error-text); }
  @media (max-width: 640px) {
    .association-row { grid-template-columns: 1fr; gap: 0.3rem; }
  }
</style>
