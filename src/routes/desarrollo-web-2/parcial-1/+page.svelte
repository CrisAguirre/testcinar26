<script lang="ts">
  import { selectRandomQuestions, questionBank } from '$lib/data/parcial1_dw2';
  import { gradesApi, authApi, API_URL, getHealthUrl, examDraftApi, saveDw2P1DraftKeepalive } from '$lib/api';
  import { currentUser } from '$lib/stores/auth';
  import { onMount, onDestroy } from 'svelte';
  import { goto } from '$app/navigation';
  import { isDW2P1LockedFor, getStudentOverride } from '$lib/guards/examLock';
  import { mergeDraftWithLocal, isResumableDraft } from '$lib/examDraft';

  // Parcial 1 DW2: evaluación habilitada del lunes 19/10 al miércoles 21/10 a medianoche (admin siempre entra).
  let examLocked = $derived(isDW2P1LockedFor($currentUser));
  $effect(() => {
    if (!$currentUser) { goto('/login'); return; }
    if (examLocked) goto('/desarrollo-web-2');
  });
  import {
    DW2P1_SUBJECT,
    DW2P1_STORAGE_KEY,
    DW2P1_DETAIL_KEY,
    DW2P1_SYNC_QUEUE_KEY,
    DW2P1_SAVED_ANSWERS_KEY,
    DW2P1_HEALTH_CHECK_KEY,
    DW2P1_PREP_OPEN,
    DW2P1_PREP_CLOSE,
    DW2P1_OPEN,
    DW2P1_CLOSE,
    TIME_PER_MC,
    TIME_PER_OPEN,
    calculateTotalTime,
    formatTime,
    getAttemptLabel,
    getAttemptType,
    getSyncQueue,
    addToSyncQueue,
    removeFromSyncQueue,
    setHealthCheckOk,
    isHealthCheckRecent,
    getSavedAnswers,
    saveAnswersSnapshot,
    clearSavedAnswers,
    migrateDw2SavedAnswers
  } from '$lib/exam';
  import { preloadedMyGrades, preloadingStatus, wakeUpStatus } from '$lib/stores/preloaded';

  let { data } = $props();

  let started = $state(false);
  let finished = $state(false);
  let questions = $state<any[]>([]);
  let answers = $state<Record<number, any>>({});
  let currentIndex = $state(0);

  let timeLeft = $state(45 * 60);
  let timerInterval: ReturnType<typeof setInterval> | null = null;
  let tabSwitchCount = $state(0);
  let mcScore = $state(0);
  let mcTotal = $state(0);
  let pendingOpen = $state(0);
  let results = $state<Record<number, { correct: boolean; userAnswer: any; correctAnswer: any }>>({});

  let currentAttemptNumber = $state(0);
  let serverAttempts = $state(0);
  let serverGrades = $state<any[]>(data?.serverGrades ?? []);
  let loadingServer = $state(!data?.serverGrades);
  let saveError = $state('');
  let saveSuccess = $state(false);
  let isSaving = $state(false);
  let serverCheckOk = $state(false);
  // Empieza en true: evita que el aviso "No se pudo verificar el servidor"
  // aparezca en el HTML inicial (SSR) antes del primer chequeo de salud.
  let checkingServer = $state(true);
  let pendingSyncCount = $state(0);
  let syncingInProgress = $state(false);
  let submitting = $state(false);
  let lastSubmitAt = $state(0);
  let lastAttemptNum = $state(0);
  let autoSaveTimer: ReturnType<typeof setInterval> | null = null;
  let autoSaveTimeout: ReturnType<typeof setTimeout> | null = null;

  // Borrador de examen en servidor: permite retomar en otro dispositivo o red
  let serverDraft = $state<any>(null);
  let serverDraftLoading = $state(false);
  let serverDraftLoadFailed = $state(false);
  let draftSaving = $state(false);
  let draftSaveError = $state('');
  let draftSavedAt = $state<number | null>(null);
  let draftSaveInFlight = false;
  let draftDirty = false;
  let draftSaveTimer: ReturnType<typeof setTimeout> | null = null;
  let draftInterval: ReturnType<typeof setInterval> | null = null;
  let draftLoadPromise: Promise<boolean> | null = null;
  let draftUserId = '';

  const totalQuestions = 20;
  let totalTime = $state(45 * 60);
  let isUnlimited = $derived($currentUser?.email === 'coordinacion@cinarsistemas.edu.co');

  function getLocalAttempts(): any[] {
    try {
      const data = localStorage.getItem(DW2P1_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch { return []; }
  }

  function getAttemptCount(): number {
    if (loadingServer) return getLocalAttempts().length;
    if (serverAttempts === 0) {
      try {
        localStorage.removeItem(DW2P1_STORAGE_KEY);
        localStorage.removeItem(DW2P1_DETAIL_KEY);
      } catch {}
      return 0;
    }
    return Math.max(serverAttempts, getLocalAttempts().length);
  }

  async function loadServerAttempts(force = false) {
    if (!$currentUser?.id) { loadingServer = false; return; }
    try {
      let all = force ? null : data.serverGrades;
      if (!all || all.length === 0) {
        all = await gradesApi.getMine();
        preloadedMyGrades.set(all);
      }
      const examGrades = all.filter((g: any) => g.subject === DW2P1_SUBJECT);
      serverGrades = examGrades;
      serverAttempts = examGrades.length;
    } catch {
      serverAttempts = getLocalAttempts().length;
    } finally {
      loadingServer = false;
    }
  }

  let inPrepWindow = $derived.by(() => {
    const n = new Date();
    return n >= DW2P1_PREP_OPEN && n <= DW2P1_PREP_CLOSE;
  });
  let inOverride = $derived.by(() => {
    const n = new Date();
    const o = getStudentOverride($currentUser);
    return !!(o?.dw2P1Open && o?.dw2P1Close && n >= o.dw2P1Open && n <= o.dw2P1Close);
  });
  let inEvalWindow = $derived.by(() => {
    const n = new Date();
    const o = getStudentOverride($currentUser);
    if (o?.dw2P1Open && o?.dw2P1Close) {
      return n >= o.dw2P1Open && n <= o.dw2P1Close;
    }
    return n >= DW2P1_OPEN && n <= DW2P1_CLOSE;
  });

  function getAvailableSlots(): { total: number; used: number; remaining: number; windowLabel: string; enabled: boolean } {
    const now = new Date();
    const used = getAttemptCount();

    if (isUnlimited) {
      return { total: Infinity, used, remaining: Infinity, windowLabel: 'Intentos ilimitados (coordinador)', enabled: true };
    }

    const override = getStudentOverride($currentUser);
    if (override?.dw2P1Open && override?.dw2P1Close) {
      if (now >= override.dw2P1Open && now <= override.dw2P1Close) {
        const max = override.dw2P1MaxAttempts || 4;
        return {
          total: max,
          used,
          remaining: Math.max(0, max - used),
          windowLabel: 'Habilitación especial activa',
          enabled: used < max
        };
      }
    }

    // Parcial 1 DW2: 2 de Preparación (histórica, hasta el 13/10 23:59) + 2 de Evaluación
    // habilitadas del lunes 19/10 al miércoles 21/10 a medianoche. Máximo 4 intentos (esquema 2+2).
    if (now < DW2P1_PREP_OPEN) {
      return { total: 4, used, remaining: 4, windowLabel: 'La preparación abre el 08/10', enabled: false };
    } else if (now <= DW2P1_PREP_CLOSE) {
      return { total: 4, used, remaining: Math.max(0, 2 - used), windowLabel: 'Preparación (hasta 13/10 23:59)', enabled: used < 2 };
    } else if (now < DW2P1_OPEN) {
      return { total: 4, used, remaining: Math.max(0, 4 - used), windowLabel: '📅 Evaluación: del 19/10 al miércoles 21/10 (hasta medianoche)', enabled: false };
    } else if (now <= DW2P1_CLOSE) {
      const usedEval = Math.max(0, used - 2);
      return { total: 4, used, remaining: Math.max(0, 2 - usedEval), windowLabel: 'Evaluación (19 al 21/10, hasta medianoche)', enabled: used < 4 };
    } else {
      return { total: 4, used, remaining: 0, windowLabel: 'El parcial ha finalizado', enabled: false };
    }
  }

  let slots = $derived.by(() => getAvailableSlots());

  $effect(() => {
    if (timeLeft <= 0 && started && !finished) {
      handleSubmit();
    }
  });

  function readLocalSnapshot(): any {
    try {
      const raw = localStorage.getItem(DW2P1_SAVED_ANSWERS_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function buildDraftPayload() {
    return {
      attemptNumber: currentAttemptNumber || (getAttemptCount() + 1),
      questions,
      answers,
      currentIndex,
      timeLeft,
      timeUsed: (totalTime || calculateTotalTime(questions)) - timeLeft,
      tabSwitchCount,
      clientUpdatedAt: Date.now()
    };
  }

  function queueDraftSave(delay = 400) {
    if (!started || finished || !$currentUser?.id) return;
    draftDirty = true;
    if (draftSaveTimer) clearTimeout(draftSaveTimer);
    draftSaveTimer = setTimeout(() => {
      draftSaveTimer = null;
      void flushDraftSave();
    }, delay);
  }

  async function flushDraftSave(keepalive = false) {
    if (!started || finished || !$currentUser?.id) return;
    if (draftSaveTimer) {
      clearTimeout(draftSaveTimer);
      draftSaveTimer = null;
    }

    const payload = buildDraftPayload();
    if (keepalive) {
      saveDw2P1DraftKeepalive(payload);
      return;
    }
    if (draftSaveInFlight) {
      draftDirty = true;
      return;
    }

    draftSaveInFlight = true;
    draftSaving = true;
    try {
      await examDraftApi.saveDw2P1(payload);
      draftSaveError = '';
      draftSavedAt = Date.now();
      draftDirty = false;
    } catch (err) {
      draftSaveError = err instanceof Error ? err.message : 'No se pudo guardar el borrador en el servidor';
    } finally {
      draftSaveInFlight = false;
      draftSaving = false;
    }

    if (draftDirty) {
      draftDirty = false;
      setTimeout(() => { void flushDraftSave(); }, 1200);
    }
  }

  async function loadServerDraft(): Promise<boolean> {
    if (!$currentUser?.id) return false;
    if (draftLoadPromise) return draftLoadPromise;

    serverDraftLoading = true;
    draftLoadPromise = (async () => {
      try {
        const draft = await examDraftApi.getDw2P1();
        serverDraft = isResumableDraft(draft) ? draft : null;
        serverDraftLoadFailed = false;
        return true;
      } catch (err) {
        const status = err && typeof err === 'object' ? (err as any).status : undefined;
        if (status === 404) {
          serverDraft = null;
          serverDraftLoadFailed = false;
          return true;
        }
        serverDraftLoadFailed = true;
        return false;
      } finally {
        serverDraftLoading = false;
        draftLoadPromise = null;
      }
    })();

    return draftLoadPromise;
  }

  function hydrateQuestions(rawQuestions: any[]): any[] {
    const bankById = new Map(questionBank.map((q) => [q.id, q]));
    return (rawQuestions || []).map((q) => {
      const bank = bankById.get(q.id);
      return {
        ...q,
        options: Array.isArray(q.options) && q.options.length > 0 ? q.options : (bank?.options || []),
        answer: q.answer ?? bank?.answer ?? null,
        explanation: q.explanation ?? bank?.explanation ?? ''
      };
    });
  }

  function applyResumedState(state: any) {
    questions = hydrateQuestions(state.questions);
    answers = state.answers || {};
    currentIndex = Math.min(
      Math.max(Number(state.currentIndex) || 0, 0),
      Math.max(questions.length - 1, 0)
    );
    const dynamicTime = calculateTotalTime(questions);
    totalTime = dynamicTime;
    timeLeft = typeof state.timeLeft === 'number' ? state.timeLeft : dynamicTime;
    tabSwitchCount = Number(state.tabSwitchCount) || 0;
    currentAttemptNumber = Number(state.attemptNumber) || (getAttemptCount() + 1);
    started = true;
    finished = false;
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => { timeLeft--; }, 1000);
    document.addEventListener('visibilitychange', handleVisibility);
    queueDraftSave(0);
  }

  function resumeServerDraft() {
    if (!serverDraft) return;
    const merged = mergeDraftWithLocal(serverDraft, readLocalSnapshot());
    applyResumedState(merged);
  }

  function beginNewExam() {
    clearSavedAnswers(DW2P1_SAVED_ANSWERS_KEY);
    questions = selectRandomQuestions();
    const dynamicTime = calculateTotalTime(questions);
    totalTime = dynamicTime;
    started = true;
    finished = false;
    answers = {};
    currentIndex = 0;
    timeLeft = dynamicTime;
    tabSwitchCount = 0;
    currentAttemptNumber = getAttemptCount() + 1;
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => { timeLeft--; }, 1000);
    document.addEventListener('visibilitychange', handleVisibility);
    queueDraftSave(0);
  }

  async function startNewAttempt() {
    if (serverDraft && !confirm('Se descartará el intento guardado en el servidor y comenzarás uno nuevo. ¿Deseas continuar?')) {
      return;
    }
    try {
      await examDraftApi.deleteDw2P1();
    } catch {}
    serverDraft = null;
    beginNewExam();
  }

  onMount(() => {
    migrateDw2SavedAnswers();
    loadServerAttempts();
    pendingSyncCount = getSyncQueue(DW2P1_SYNC_QUEUE_KEY).length;
    checkBackendHealth();

    // Autoguardado periódico en el servidor cada 10 segundos durante el examen
    draftInterval = setInterval(() => {
      if (started && !finished) queueDraftSave(0);
    }, 10000);

    autoSaveTimer = setInterval(() => {
      if (started && !finished) autoSaveAnswers(true);
      if (!started || finished) {
        if (!isSaving && !submitting && !syncingInProgress && getSyncQueue(DW2P1_SYNC_QUEUE_KEY).length > 0) {
          processSyncQueue();
        }
      }
    }, 15000);

    window.addEventListener('online', handleOnline);
    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      if (draftInterval) {
        clearInterval(draftInterval);
        draftInterval = null;
      }
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('pagehide', handlePageHide);
    };
  });

  $effect(() => {
    if ($currentUser?.id) {
      loadServerAttempts();
      if (draftUserId !== $currentUser.id) {
        draftUserId = $currentUser.id;
        loadServerDraft();
      }
      if (!isSaving && !submitting && getSyncQueue(DW2P1_SYNC_QUEUE_KEY).length > 0) processSyncQueue();
    }
  });

  function handleOnline() {
    if (!isSaving && !submitting && getSyncQueue(DW2P1_SYNC_QUEUE_KEY).length > 0) processSyncQueue();
    if (started && !finished) queueDraftSave(0);
  }

  function handleBeforeUnload() {
    if (started && !finished) {
      autoSaveAnswers(true);
      flushDraftSave(true);
    }
  }

  function handlePageHide() {
    if (started && !finished) {
      autoSaveAnswers(true);
      flushDraftSave(true);
    }
  }

  function getProgressPercent(): number {
    const answered = Object.keys(answers).length;
    return (answered / totalQuestions) * 100;
  }

  async function startExam() {
    if (!isUnlimited && !getAvailableSlots().enabled) return;
    saveError = '';
    saveSuccess = false;
    migrateDw2SavedAnswers();

    // 1. Prioridad: borrador del servidor (retomar en cualquier equipo o red)
    if (serverDraft) {
      resumeServerDraft();
      return;
    }

    // 2. Consulta borrador del servidor en paralelo con salud
    const [healthy, draftOk] = await Promise.all([checkBackendHealth(), loadServerDraft()]);
    if (serverDraft) {
      resumeServerDraft();
      return;
    }

    if (!healthy) {
      const proceed = confirm('El servidor no responde. Puedes comenzar, pero las respuestas se guardarán localmente y se sincronizarán después. ¿Deseas continuar?');
      if (!proceed) return;
    }

    // 3. Fallback: borrador local si existía antes
    const saved = getSavedAnswers(DW2P1_SAVED_ANSWERS_KEY);
    if (saved && saved.questions && saved.answers && Object.keys(saved.answers).length > 0) {
      const resume = confirm(`Tienes un examen local en progreso (${Object.keys(saved.answers).length} preguntas respondidas). ¿Deseas continuar?`);
      if (resume) {
        applyResumedState(saved);
        return;
      }
    }

    beginNewExam();
  }

  function handleVisibility() {
    if (document.hidden && started && !finished) {
      tabSwitchCount++;
      autoSaveAnswers(true);
      queueDraftSave(0);
    }
  }

  function goToQuestion(index: number) {
    if (index >= 0 && index < totalQuestions) {
      if (index > currentIndex && !isQuestionAnswered(questions[currentIndex]?.id)) return;
      currentIndex = index;
      queueDraftSave(100);
    }
  }

  function handleAnswer(value: any) {
    answers[questions[currentIndex].id] = value;
    autoSaveAnswers();
    queueDraftSave(300);
  }

  function isQuestionAnswered(qId: number): boolean {
    return answers[qId] !== undefined && answers[qId] !== '';
  }

  function autoSaveAnswers(immediate = false) {
    if (!started || finished) return;
    if (autoSaveTimeout) {
      clearTimeout(autoSaveTimeout);
      autoSaveTimeout = null;
    }
    if (immediate) {
      saveAnswersSnapshot(questions, answers, timeLeft, currentIndex, tabSwitchCount, DW2P1_SAVED_ANSWERS_KEY);
      return;
    }
    // Debounce: al escribir una respuesta abierta no serializamos el examen
    // completo en cada tecla, pero guardamos pocos milisegundos después.
    autoSaveTimeout = setTimeout(() => {
      autoSaveTimeout = null;
      saveAnswersSnapshot(questions, answers, timeLeft, currentIndex, tabSwitchCount, DW2P1_SAVED_ANSWERS_KEY);
    }, 400);
  }

  async function checkBackendHealth(): Promise<boolean> {
    if (isHealthCheckRecent(DW2P1_HEALTH_CHECK_KEY)) {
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
          setHealthCheckOk(DW2P1_HEALTH_CHECK_KEY);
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
    const queue = getSyncQueue(DW2P1_SYNC_QUEUE_KEY);
    if (queue.length === 0) {
      pendingSyncCount = 0;
      return;
    }
    if (!$currentUser?.id) return;
    syncingInProgress = true;
    pendingSyncCount = queue.length;
    let savedAny = false;

    try {
      for (const entry of queue) {
        try {
          const rawSubmittedAt = entry.submittedAt ?? entry.createdAt;
          const submittedAt = typeof rawSubmittedAt === 'string'
            ? Date.parse(rawSubmittedAt)
            : Number(rawSubmittedAt);
          // Guardado atómico: la calificación y sus respuestas viajan en la
          // misma petición. Si esto falla, la entrada sigue en la cola.
          await gradesApi.submitMine({
            subject: DW2P1_SUBJECT,
            score: entry.score,
            max_score: entry.maxScore,
            period: '2026-1',
            comments: entry.comments,
            examData: entry.examData,
            // Conserva la hora real del intento aunque se sincronice después
            // de que cierre la ventana del parcial.
            submittedAt: Number.isFinite(submittedAt) ? submittedAt : Date.now()
          });
          removeFromSyncQueue(entry.createdAt, DW2P1_SYNC_QUEUE_KEY);
          savedAny = true;
          try {
            await examDraftApi.deleteDw2P1();
          } catch {}
        } catch {
          break;
        }
      }
    } finally {
      syncingInProgress = false;
      pendingSyncCount = getSyncQueue(DW2P1_SYNC_QUEUE_KEY).length;
    }
    if (savedAny) {
      await loadServerAttempts(true);
      if (lastSubmitAt && !isSaving) {
        if (pendingSyncCount === 0) {
          saveSuccess = true;
          saveError = '';
        } else {
          saveSuccess = false;
          saveError = `Quedan ${pendingSyncCount} intento(s) por sincronizar. Se reintentará automáticamente.`;
        }
      }
    }
  }

  function buildDw2ExamData(attemptNum: number, submittedAt: number) {
    return {
      attemptNumber: attemptNum,
      submittedAt: new Date(submittedAt).toISOString(),
      tabSwitches: tabSwitchCount,
      timeUsed: totalTime - timeLeft,
      mcScore,
      mcTotal,
      questions: questions.map(q => ({
        id: q.id,
        tema: q.tema,
        area: q.area,
        type: q.type,
        question: q.question,
        rubric: q.type === 'open' ? q.rubric : undefined,
        options: q.type === 'mc' ? q.options : undefined,
        correctAnswer: q.type === 'mc' ? q.answer : undefined,
        studentAnswer: answers[q.id],
        isCorrect: q.type === 'mc' ? answers[q.id] === q.answer : undefined,
        openScore: null,
        openMaxScore: q.type === 'open' ? 5 : undefined
      }))
    };
  }

  async function attemptSubmitWithRetry(
    maxRetries = 3,
    submittedAt = Date.now(),
    attemptNum = getAttemptCount() + 1
  ): Promise<{ success: boolean; gradeId?: string; error?: string }> {
    const comments = `${getAttemptLabel(attemptNum)} | MC: ${mcScore}/${mcTotal} | Abiertas: ${pendingOpen} | Cambios: ${tabSwitchCount} | Tiempo: ${formatTime(totalTime - timeLeft)}`;
    const examData = buildDw2ExamData(attemptNum, submittedAt);

    for (let i = 0; i < maxRetries; i++) {
      try {
        const res = await gradesApi.submitMine({
          subject: DW2P1_SUBJECT,
          score: mcScore,
          max_score: mcTotal,
          period: '2026-1',
          comments,
          examData: JSON.stringify(examData),
          submittedAt
        });
        const grade = res.grade || res;
        if (grade && grade._id) return { success: true, gradeId: grade._id };
        return { success: false, error: 'El servidor no confirmó la calificación' };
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
    try {
      if (getSyncQueue(DW2P1_SYNC_QUEUE_KEY).length > 0) {
        await processSyncQueue();
        if (getSyncQueue(DW2P1_SYNC_QUEUE_KEY).length === 0) {
          saveSuccess = true;
          clearSavedAnswers(DW2P1_SAVED_ANSWERS_KEY);
        } else {
          saveError = 'Todavía no se pudo sincronizar. Revisa la conexión e inténtalo de nuevo.';
        }
      } else {
        const result = await attemptSubmitWithRetry(
          3,
          lastSubmitAt || Date.now(),
          lastAttemptNum || getAttemptCount() + 1
        );
        if (result.success) {
          saveSuccess = true;
          serverDraft = null;
          try {
            await examDraftApi.deleteDw2P1();
          } catch {}
          clearSavedAnswers(DW2P1_SAVED_ANSWERS_KEY);
          const localList = getLocalAttempts();
          if (localList.length > 0) {
            localList[localList.length - 1].gradeId = result.gradeId;
            localStorage.setItem(DW2P1_STORAGE_KEY, JSON.stringify(localList));
          }
          await loadServerAttempts(true);
        } else {
          saveError = result.error || 'Error al guardar';
        }
      }
    } finally {
      isSaving = false;
    }
  }

  async function handleSubmit() {
    if (submitting || finished) return;
    submitting = true;
    saveError = '';
    saveSuccess = false;
    if (autoSaveTimeout) {
      clearTimeout(autoSaveTimeout);
      autoSaveTimeout = null;
    }
    if (draftSaveTimer) {
      clearTimeout(draftSaveTimer);
      draftSaveTimer = null;
    }
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }

    let score = 0;
    let totalMc = 0;
    let openCount = 0;
    const res: Record<number, { correct: boolean; userAnswer: any; correctAnswer: any }> = {};

    for (const q of questions) {
      if (q.type === 'mc') {
        totalMc++;
        const userAnswer = answers[q.id];
        const isCorrect = userAnswer === q.answer;
        if (isCorrect) score++;
        res[q.id] = { correct: isCorrect, userAnswer, correctAnswer: q.answer };
      } else {
        openCount++;
      }
    }

    mcScore = score;
    mcTotal = totalMc;
    pendingOpen = openCount;
    results = res;
    finished = true;

    const attemptNum = getAttemptCount() + 1;
    const submittedAt = Date.now();
    lastSubmitAt = submittedAt;
    lastAttemptNum = attemptNum;
    const localRecord = {
      date: new Date(submittedAt).toISOString(),
      submittedAt,
      mcScore: score,
      mcTotal: totalMc,
      openCount,
      tabSwitches: tabSwitchCount,
      timeUsed: totalTime - timeLeft,
      gradeId: undefined as string | undefined
    };
    const examData = buildDw2ExamData(attemptNum, submittedAt);

    let gradeId: string | undefined;
    let queued = false;
    if ($currentUser?.id) {
      isSaving = true;
      const result = await attemptSubmitWithRetry(3, submittedAt, attemptNum);
      isSaving = false;
      if (result.success) {
        gradeId = result.gradeId;
        localRecord.gradeId = result.gradeId;
        saveSuccess = true;
        serverDraft = null;
        try {
          await examDraftApi.deleteDw2P1();
        } catch {}
      } else {
        try {
          addToSyncQueue({
            subject: DW2P1_SUBJECT,
            score,
            maxScore: totalMc,
            openCount,
            comments: `${getAttemptLabel(attemptNum)} | MC: ${score}/${totalMc} | Abiertas: ${openCount} | Cambios: ${tabSwitchCount} | Tiempo: ${formatTime(totalTime - timeLeft)}`,
            examData: JSON.stringify(examData),
            submittedAt
          }, DW2P1_SYNC_QUEUE_KEY);
          queued = true;
          saveError = `No se pudo guardar en el servidor: ${result.error}. Las respuestas quedaron guardadas localmente y se reintentará automáticamente.`;
        } catch {
          saveError = `No se pudo guardar en el servidor ni localmente: ${result.error}. No cierres esta página; intenta de nuevo.`;
        }
        pendingSyncCount = getSyncQueue(DW2P1_SYNC_QUEUE_KEY).length;
      }
    }

    try {
      const localList = getLocalAttempts();
      localList.push(localRecord);
      localStorage.setItem(DW2P1_STORAGE_KEY, JSON.stringify(localList));
    } catch {
      if (!saveError) saveError = 'No se pudo guardar el resumen local del intento.';
    }

    if (gradeId) await loadServerAttempts(true);
    // Solo borrar el borrador cuando existe una copia en el servidor o en la
    // cola local. Si ambos fallan, el borrador sigue disponible para reintentar.
    if (gradeId || queued) clearSavedAnswers(DW2P1_SAVED_ANSWERS_KEY);
    submitting = false;
  }

  onDestroy(() => {
    // Guarda el borrador también al navegar fuera con el botón "Volver"
    // (la navegación de SvelteKit no dispara beforeunload).
    if (started && !finished) {
      saveAnswersSnapshot(questions, answers, timeLeft, currentIndex, tabSwitchCount, DW2P1_SAVED_ANSWERS_KEY);
      flushDraftSave(true);
    }
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (autoSaveTimer) {
      clearInterval(autoSaveTimer);
      autoSaveTimer = null;
    }
    if (draftInterval) {
      clearInterval(draftInterval);
      draftInterval = null;
    }
    if (autoSaveTimeout) {
      clearTimeout(autoSaveTimeout);
      autoSaveTimeout = null;
    }
    if (draftSaveTimer) {
      clearTimeout(draftSaveTimer);
      draftSaveTimer = null;
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', handleVisibility);
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('pagehide', handlePageHide);
    }
  });
</script>

<svelte:head>
  <title>Parcial 1 - Desarrollo Web 2</title>
</svelte:head>

<div class="page">
  <button class="back-btn" onclick={() => goto('/desarrollo-web-2')}>
    <span>←</span> Volver a Desarrollo Web 2
  </button>
  {#if !started && !finished}
    <div class="welcome-screen">
      <div class="welcome-card">
        <div class="welcome-icon">📋</div>
        <h1>Parcial 1 - Desarrollo Web 2</h1>
        <p class="welcome-subtitle">Evaluación de conocimientos</p>

        <div class="attempts-section">
          <h2>🎯 Intentos disponibles</h2>
          <p class="attempts-info">
            {#if isUnlimited}
              Dispones de <strong>intentos ilimitados</strong> como coordinador.
            {:else if getStudentOverride($currentUser)?.dw2P1Close}
              Dispones de <strong>habilitación especial</strong> hasta el 04/12/2026 a medianoche (máximo {getStudentOverride($currentUser)?.dw2P1MaxAttempts || 4} {getStudentOverride($currentUser)?.dw2P1MaxAttempts === 1 ? 'intento' : 'intentos'}).
            {:else}
              Dispones de <strong>4 intentos</strong> en total: <strong>2 de Preparación</strong> (hasta el 13/10) y <strong>2 de Evaluación</strong> (del 19 al 21/10, hasta medianoche).
            {/if}
          </p>
          <div class="attempts-grid">
            {#if inOverride && !isUnlimited}
              {#each Array(Math.max(1, Math.min(slots.total, 10))) as _, i}
                {@const num = i + 1}
                {@const isUsed = getAttemptCount() >= num}
                {@const isAvailable = !isUsed && slots.enabled}
                <div class="attempt-card {isAvailable ? 'available' : (isUsed ? 'used' : 'blocked')}">
                  <div class="attempt-number">{getAttemptLabel(num)}</div>
                  <div class="attempt-type-badge {i === 0 ? 'prep' : 'eval'}">{i === 0 ? 'Preparación' : 'Evaluación'}</div>
                  <div class="attempt-status">
                    {#if isUsed}
                      <span class="used-badge">✓ Utilizado</span>
                    {:else if isAvailable}
                      <span class="ready-badge">Disponible</span>
                    {:else}
                      <span class="blocked-badge">—</span>
                    {/if}
                  </div>
                </div>
              {/each}
            {:else}
            <div class="attempt-card {isUnlimited || ((inPrepWindow || inOverride) && getAttemptCount() < 1) ? 'available' : (getAttemptCount() >= 1 ? 'used' : 'blocked')}">
              <div class="attempt-number">{getAttemptLabel(1)}</div>
              <div class="attempt-type-badge prep">Preparación</div>
              <div class="attempt-status">
                {#if isUnlimited}
                  <span class="ready-badge">Disponible</span>
                {:else if getAttemptCount() >= 1}
                  <span class="used-badge">✓ Utilizado</span>
                {:else if inPrepWindow || inOverride}
                  <span class="ready-badge">Disponible</span>
                {:else}
                  <span class="blocked-badge">—</span>
                {/if}
              </div>
            </div>
            <div class="attempt-card {isUnlimited || ((inPrepWindow || inOverride) && getAttemptCount() < 2) ? 'available' : (getAttemptCount() >= 2 ? 'used' : 'blocked')}">
              <div class="attempt-number">{getAttemptLabel(2)}</div>
              <div class="attempt-type-badge prep">Preparación</div>
              <div class="attempt-status">
                {#if isUnlimited}
                  <span class="ready-badge">Disponible</span>
                {:else if getAttemptCount() >= 2}
                  <span class="used-badge">✓ Utilizado</span>
                {:else if inPrepWindow || inOverride}
                  <span class="ready-badge">Disponible</span>
                {:else}
                  <span class="blocked-badge">—</span>
                {/if}
              </div>
            </div>
            <div class="attempt-card {isUnlimited || (inEvalWindow && getAttemptCount() < 3) ? 'available' : (getAttemptCount() >= 3 ? 'used' : 'blocked')}">
              <div class="attempt-number">{getAttemptLabel(3)}</div>
              <div class="attempt-type-badge eval">Evaluación</div>
              <div class="attempt-status">
                {#if isUnlimited}
                  <span class="ready-badge">Disponible</span>
                {:else if getAttemptCount() >= 3}
                  <span class="used-badge">✓ Utilizado</span>
                {:else if inEvalWindow}
                  <span class="ready-badge">Disponible ya</span>
                {:else}
                  <span class="blocked-badge">19–21/10</span>
                {/if}
              </div>
            </div>
            <div class="attempt-card {isUnlimited || (inEvalWindow && getAttemptCount() < 4) ? 'available' : (getAttemptCount() >= 4 ? 'used' : 'blocked')}">
              <div class="attempt-number">{getAttemptLabel(4)}</div>
              <div class="attempt-type-badge eval">Evaluación</div>
              <div class="attempt-status">
                {#if isUnlimited}
                  <span class="ready-badge">Disponible</span>
                {:else if getAttemptCount() >= 4}
                  <span class="used-badge">✓ Utilizado</span>
                {:else if inEvalWindow}
                  <span class="ready-badge">Disponible ya</span>
                {:else}
                  <span class="blocked-badge">19–21/10</span>
                {/if}
              </div>
            </div>
            {/if}
          </div>
          {#if !isUnlimited}
          <div class="window-info">
            {#if getStudentOverride($currentUser)?.dw2P1Close}
              <strong>📅 Habilitación especial:</strong> Hasta el 04/12/2026 a medianoche<br>
            {:else}
              <strong>📅 Preparación (Intentos 1-2):</strong> Hasta el martes 13/10, 23:59 (finalizada)<br>
              <strong>📅 Evaluación (Intentos 3-4):</strong> Del lunes 19/10 al miércoles 21/10, hasta medianoche<br>
            {/if}
            <strong>📝 20 preguntas:</strong> 10 de Arquitectura TrueX + 10 de Svelte (Clases 1–5) · 10 abiertas + 10 selección múltiple
          </div>
          {/if}
        </div>

        {#if serverGrades.length > 0}
          <div class="previous-attempts">
            <h2>📊 Intentos anteriores</h2>
            {#each serverGrades as g, i}
              <div class="attempt-history-item">
                <span class="attempt-label">{getAttemptLabel(i + 1)}</span>
                <span class="attempt-meta">{new Date(g.createdAt || g.date).toLocaleString('es-CO')}</span>
                <span class="attempt-meta">Puntaje: {g.score}/{g.max_score}</span>
                <span class="attempt-meta">{(g.comments || '').split('|')[0] || ''}</span>
              </div>
            {/each}
          </div>
        {/if}

        {#if pendingSyncCount > 0}
          <div class="sync-notice">
            ⏳ Tienes <strong>{pendingSyncCount} intento(s)</strong> pendiente(s) por sincronizar.
            <button onclick={processSyncQueue} disabled={syncingInProgress} class="sync-btn">
              {syncingInProgress ? 'Sincronizando...' : 'Sincronizar ahora'}
            </button>
          </div>
        {/if}

        {#if loadingServer}
          <p class="loading-text">Cargando datos del servidor...</p>
        {:else if slots.enabled}
          <div class="recommendations">
            <h2>📌 Recomendaciones importantes</h2>
            <ul>
              <li>
                <strong>⏱ Tiempo límite:</strong> Dispondrás de aproximadamente <strong>1 hora y 10 minutos</strong> para completar las 20 preguntas.
                El tiempo por pregunta es de <strong>{Math.floor(TIME_PER_MC / 60)} min</strong> para selección múltiple y <strong>{Math.floor(TIME_PER_OPEN / 60)} min</strong> para abiertas.
                El examen se enviará automáticamente al cumplirse el tiempo.
              </li>
              <li>
                <strong>📝 Tipos de preguntas:</strong> El examen incluye <strong>10 de selección múltiple</strong>
                (5 de Arquitectura TrueX + 5 de Svelte) y <strong>10 abiertas</strong> (5 + 5). Las preguntas
                salen de un banco de 50 y no se repiten entre estudiantes.
              </li>
              <li>
                <strong>✅ Corrección automática (selección múltiple):</strong> Al finalizar el examen, las preguntas
                de selección múltiple se calificarán automáticamente y verás tu resultado de inmediato.
              </li>
              <li>
                <strong>⏳ Revisión manual (abiertas):</strong> Las preguntas abiertas serán revisadas y calificadas
                posteriormente por el administrador del sitio.
              </li>
              <li>
                <strong>🚫 Sin consultas externas:</strong> No está permitido cambiar de pestaña o ventana para consultar
                en Google u otros recursos. El sistema detectará los cambios de pestaña.
              </li>
              <li>
                <strong>✅ Navegación secuencial:</strong> Debes responder cada pregunta para poder avanzar a la siguiente.
                Puedes volver atrás con el botón Anterior.
              </li>
              <li>
                <strong>📊 Progreso:</strong> Revisa la barra de progreso para saber cuántas preguntas has respondido.
              </li>
              <li>
                <strong>💾 Auto-guardado:</strong> Tus respuestas se guardan automáticamente al responder cada pregunta.
                Si cierras el examen sin terminar, podrás retomarlo en cualquier momento.
              </li>
            </ul>
          </div>

          {#if serverDraftLoading}
            <div class="draft-notice">
              <h2>Buscando intento guardado...</h2>
              <p>Consultando si tienes un intento en progreso en el servidor.</p>
            </div>
          {:else if serverDraft}
            <div class="draft-notice">
              <h2>⚠️ Tienes un intento en progreso guardado en el servidor</h2>
              <p>
                Estás en <strong>pregunta {Math.min((serverDraft.currentIndex || 0) + 1, serverDraft.questions.length)} de {serverDraft.questions.length}</strong>,
                <strong>{Object.keys(serverDraft.answers || {}).length}</strong> respondidas,
                <strong>{formatTime(serverDraft.timeLeft ?? 0)}</strong> restantes.
              </p>
              <p class="draft-meta">
                Último guardado: {new Date(serverDraft.updatedAt).toLocaleString('es-CO')}. Puedes continuar desde este equipo o cualquier otro sin perder tus respuestas ni tus preguntas.
              </p>
            </div>
          {/if}

          {#if checkingServer && !serverDraft}
            <p class="server-check">Verificando conexión con el servidor...</p>
          {:else if !isUnlimited && !serverCheckOk && getAttemptCount() === 0 && !serverDraft}
            <p class="server-warning">⚠ No se pudo verificar el servidor. Si continúas, las respuestas se guardarán localmente.</p>
          {/if}

          {#if serverDraft}
            <button onclick={startExam} class="start-btn" disabled={serverDraftLoading}>
              {serverDraftLoading ? 'Buscando intento...' : `Continuar intento (pregunta ${Math.min((serverDraft.currentIndex || 0) + 1, serverDraft.questions.length)})`}
            </button>
            <button onclick={startNewAttempt} class="new-attempt-btn" disabled={serverDraftLoading}>
              Descartar borrador y comenzar intento nuevo
            </button>
          {:else}
            <button onclick={startExam} class="start-btn" disabled={checkingServer || serverDraftLoading}>
              {serverDraftLoading ? 'Buscando intento en el servidor...' : checkingServer ? 'Verificando...' : (getAttemptCount() === 0 ? 'Comenzar Examen' : `Iniciar ${getAttemptLabel(getAttemptCount() + 1)}`)}
            </button>
          {/if}
        {:else}
          <div class="no-attempts">
            <p>{slots.windowLabel}</p>
          </div>
          <a href="/" class="back-btn">Volver al Inicio</a>
        {/if}
      </div>
    </div>

  {:else if finished}
    <div class="finish-screen">
      <div class="finish-card">
        <div class="finish-icon">✅</div>
        <h1>{getAttemptLabel(currentAttemptNumber)} — Finalizado</h1>
        {#if tabSwitchCount > 0}
          <p class="tab-warning">
            ⚠ Se detectaron {tabSwitchCount} cambio(s) de pestaña durante el examen.
          </p>
        {/if}
        <p class="finish-info">Has completado el Parcial 1 de Desarrollo Web 2.</p>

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
            <span class="summary-value">{formatTime(totalTime - timeLeft)}</span>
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
              {#if q.type === 'mc'}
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
          <button onclick={() => { finished = false; started = false; }} class="start-btn" style="margin-bottom:0.75rem">
            {slots.remaining > 0 ? `Realizar ${getAttemptLabel(getAttemptCount() + 1)}` : ''}
          </button>
        {/if}
        <a href="/" class="back-btn">Volver al Inicio</a>
      </div>
    </div>

  {:else}
    <div class="exam-screen">
      <div class="exam-header">
        <div class="exam-header-left">
          <h1>{getAttemptLabel(currentAttemptNumber)}</h1>
          <span class="question-counter">Pregunta {currentIndex + 1} de {totalQuestions}</span>
        </div>
        <div class="exam-header-right">
          {#if draftSaving}
            <span class="draft-status draft-saving">Guardando...</span>
          {:else if draftSavedAt}
            <span class="draft-status">Guardado</span>
          {/if}
          {#if tabSwitchCount > 0}
            <span class="tab-warning-badge">⚠ {tabSwitchCount} cambio(s)</span>
          {/if}
          <div class="timer {timeLeft <= 300 ? 'timer-warning' : ''}">
            <span class="timer-icon">⏱</span>
            <span class="timer-text">{formatTime(timeLeft)}</span>
          </div>
        </div>
      </div>

      <div class="progress-bar-container">
        <div class="progress-bar" style="transform: scaleX({getProgressPercent() / 100})"></div>
      </div>

      <div class="exam-body">
  <div class="question-card">
          <div class="question-header">
            <span class="question-type-badge {questions[currentIndex]?.type === 'mc' ? 'mc' : 'open'}">
              {questions[currentIndex]?.type === 'mc' ? 'Selección Múltiple' : 'Pregunta Abierta'}
            </span>
            <span class="question-tema">Tema {questions[currentIndex]?.tema}</span>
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
              disabled={!isQuestionAnswered(questions[currentIndex]?.id)}
            >
              Siguiente →
            </button>
          {:else}
            <button class="submit-btn" onclick={handleSubmit}>
              Finalizar {getAttemptType(currentAttemptNumber)}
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
    color: #888;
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
    color: #666;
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
    color: #444;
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
    color: #888;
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
    color: #444;
    min-width: 80px;
  }

  .attempt-meta {
    color: #888;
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
    color: #444;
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
    color: #888;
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
    color: #888;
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
    color: #444;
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
    color: #666;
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
    color: #888;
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
    color: #444;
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
    color: #666;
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

  .draft-notice {
    background: var(--color-success-bg);
    border: 1px solid #a7f3d0;
    border-radius: 12px;
    padding: 1rem 1.25rem;
    margin-bottom: 1rem;
    color: var(--color-success-text);
  }

  .draft-notice h2 {
    font-size: 1rem;
    margin: 0 0 0.4rem;
    color: var(--color-success-text);
  }

  .draft-notice p {
    margin: 0.25rem 0;
    font-size: 0.9rem;
    line-height: 1.5;
  }

  .draft-meta {
    color: var(--color-success-text);
    opacity: 0.85;
  }

  .new-attempt-btn {
    display: block;
    width: 100%;
    margin-top: 0.6rem;
    padding: 0.7rem;
    background: transparent;
    color: var(--color-text-secondary);
    border: 1px solid #d1d5db;
    border-radius: 10px;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    text-align: center;
  }

  .new-attempt-btn:hover {
    background: var(--color-surface-alt);
    color: var(--color-text-primary);
  }

  .new-attempt-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .draft-status {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-success-text);
    background: var(--color-success-bg);
    padding: 0.3rem 0.6rem;
    border-radius: 6px;
  }

  .draft-status.draft-saving {
    color: var(--color-warning-text);
    background: var(--color-warning-bg);
  }
</style>
