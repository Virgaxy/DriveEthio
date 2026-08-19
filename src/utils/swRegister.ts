import { Workbox } from 'workbox-window';
import { QUESTIONS_BANK } from '../data/questionsData';
import { ExamCategory } from '../types';

export interface OfflineStatus {
  isOnline: boolean;
  isServiceWorkerReady: boolean;
  isFullyCached: boolean;
  cachedQuestionsCount: number;
}

let wbInstance: Workbox | null = null;
const listeners = new Set<(status: OfflineStatus) => void>();

let currentStatus: OfflineStatus = {
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  isServiceWorkerReady: false,
  isFullyCached: false,
  cachedQuestionsCount: QUESTIONS_BANK.length,
};

function notifyListeners() {
  listeners.forEach((fn) => fn({ ...currentStatus }));
}

/**
 * Register Service Worker using Workbox
 */
export function initServiceWorker() {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }

  // Pre-seed local questions cache immediately
  try {
    localStorage.setItem('driveethio_offline_questions_count', String(QUESTIONS_BANK.length));
    localStorage.setItem('driveethio_questions_backup', JSON.stringify(QUESTIONS_BANK));
    currentStatus.isFullyCached = true;
    notifyListeners();
  } catch (e) {
    console.warn('Could not seed local backup:', e);
  }

  // Listen to online/offline network transitions
  window.addEventListener('online', () => {
    currentStatus.isOnline = true;
    notifyListeners();
  });

  window.addEventListener('offline', () => {
    currentStatus.isOnline = false;
    notifyListeners();
  });

  try {
    wbInstance = new Workbox('/sw.js');

    wbInstance.addEventListener('activated', () => {
      currentStatus.isServiceWorkerReady = true;
      notifyListeners();
    });

    wbInstance.addEventListener('controlling', () => {
      currentStatus.isServiceWorkerReady = true;
      notifyListeners();
    });

    wbInstance.register().then((registration) => {
      if (registration) {
        currentStatus.isServiceWorkerReady = true;
        notifyListeners();
      }
    }).catch((err) => {
      console.warn('[ServiceWorker] Registration notice (expected in some sandboxed iframes):', err);
    });
  } catch (err) {
    console.warn('[ServiceWorker] Workbox init error:', err);
  }
}

/**
 * Explicitly cache all question sets and study data for offline mode
 */
export async function precacheAllStudyMaterials(): Promise<{ success: boolean; count: number }> {
  try {
    // 1. Ensure local storage has questions and modules backup
    localStorage.setItem('driveethio_questions_backup', JSON.stringify(QUESTIONS_BANK));
    localStorage.setItem('driveethio_offline_ready_timestamp', new Date().toISOString());

    // 2. Fetch and warm API endpoints if online
    if (navigator.onLine) {
      const categories: ExamCategory[] = ['final', 'mechanics', 'signs', 'safety', 'behavior'];
      const fetches = categories.map((cat) =>
        fetch(`/api/questions?category=${cat}&count=50`).catch(() => null)
      );
      await Promise.allSettled([...fetches, fetch('/api/site-settings').catch(() => null), fetch('/api/study-tip').catch(() => null)]);
    }

    // 3. Message Service Worker to cache payloads if available
    if (wbInstance && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({
        type: 'PRECACHE_ALL_STUDY_DATA',
      });
    }

    currentStatus.isFullyCached = true;
    notifyListeners();
    return { success: true, count: QUESTIONS_BANK.length };
  } catch (err) {
    console.error('Failed to precache offline data:', err);
    return { success: false, count: 0 };
  }
}

/**
 * Subscribe to offline status changes in React components
 */
export function subscribeOfflineStatus(callback: (status: OfflineStatus) => void): () => void {
  listeners.add(callback);
  callback({ ...currentStatus });
  return () => {
    listeners.delete(callback);
  };
}

export function getOfflineStatus(): OfflineStatus {
  return { ...currentStatus };
}
