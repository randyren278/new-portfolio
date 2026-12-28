'use client';

import { useEffect } from 'react';

/** Call `load` now, every 30 seconds, and whenever the page may have gone stale. */
export function usePolling(load: () => void) {
  useEffect(() => {
    load();
    const timer = window.setInterval(load, 30_000);
    window.addEventListener('focus', load);
    window.addEventListener('pageshow', load);
    window.addEventListener('online', load);
    document.addEventListener('visibilitychange', load);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', load);
      window.removeEventListener('pageshow', load);
      window.removeEventListener('online', load);
      document.removeEventListener('visibilitychange', load);
    };
  }, [load]);
}
