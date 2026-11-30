import { browser } from '$app/environment';
import { getHealthUrl, getToken } from '$lib/api';
import { gradesApi, authApi, enrollmentApi } from '$lib/api';
import { currentUser } from '$lib/stores/auth';
import { get } from 'svelte/store';
import {
  preloadingStatus,
  wakeUpStatus,
  preloadedProfile,
  preloadedGrades,
  preloadedMyGrades,
  preloadedMyEnrollments
} from '$lib/stores/preloaded';

const CACHE_TTL = 5 * 60 * 1000;
let lastFetchTime = 0;
let wakeInProgress = false;
let preloadInProgress = false;

let resolveWake: (() => void) | null = null;
const wakePromise = new Promise<void>((resolve) => {
  resolveWake = resolve;
});

export { wakePromise };

export async function wakeBackend(maxAttempts = 3): Promise<void> {
  if (wakeInProgress) return wakePromise;
  wakeInProgress = true;
  wakeUpStatus.set('waking');

  let success = false;
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 25000);
      const res = await fetch(getHealthUrl(), { signal: controller.signal, mode: 'cors' });
      clearTimeout(timeout);
      if (res.ok) {
        success = true;
        break;
      }
    } catch {
      if (i < maxAttempts - 1) {
        await new Promise(r => setTimeout(r, 3000));
      }
    }
  }

  wakeUpStatus.set(success ? 'warm' : 'warm');
  wakeInProgress = false;
  if (resolveWake) resolveWake();
}

export async function preloadAll(skipWake = false): Promise<void> {
  if (preloadInProgress) return;
  preloadInProgress = true;
  preloadingStatus.set('loading');

  if (!skipWake) await wakeBackend();

  const token = getToken();
  if (!token) {
    preloadingStatus.set('done');
    preloadInProgress = false;
    return;
  }

  try {
    const profilePromise = authApi.profile().catch(() => null);
    const myGradesPromise = gradesApi.getMine().catch(() => null);
    const myEnrollmentsPromise = enrollmentApi.getMine().catch(() => null);
    const allGradesPromise = tryPreloadAllGrades();

    const [profile, myGrades, myEnrollments] = await Promise.all([profilePromise, myGradesPromise, myEnrollmentsPromise]);

    if (profile) preloadedProfile.set(profile);
    if (myGrades) preloadedMyGrades.set(myGrades);
    if (myEnrollments) preloadedMyEnrollments.set(myEnrollments);

    const allGrades = await allGradesPromise;
    if (allGrades) preloadedGrades.set(allGrades);

    lastFetchTime = Date.now();
    preloadingStatus.set('done');
  } catch {
    preloadingStatus.set('done');
  } finally {
    preloadInProgress = false;
  }
}

async function tryPreloadAllGrades(): Promise<any[] | null> {
  try {
    const user = get(currentUser);
    if (user?.role === 'admin' || user?.role === 'teacher' || user?.role === 'coordinator') {
      return await gradesApi.getAll({});
    }
  } catch {}
  return null;
}

/**
 * Tras un login, el preloader de +layout ya corrió SIN token y no cargó nada.
 * Se fuerza una recarga inmediata (sin esperar wake: la página de login ya
 * verificó el servidor) para que el dashboard tenga las inscripciones listas
 * antes de navegar, sin obligar al usuario a recargar la página.
 */
export async function preloadAfterLogin(): Promise<void> {
  lastFetchTime = 0;
  await preloadAll(true);
}

export async function ensureDataFresh(): Promise<void> {
  const elapsed = Date.now() - lastFetchTime;
  if (elapsed > CACHE_TTL) {
    await preloadAll();
  }
}

export function startPreloader(): void {
  if (!browser) return;
  wakeBackend();
  const token = getToken();
  if (token) {
    setTimeout(() => preloadAll(), 100);
  }
}
