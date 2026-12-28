'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useTransition } from 'react';
import { usePolling } from './usePolling';

/** Pick up completed server refreshes without discarding scroll or reloading the page. */
export function useTrainingRefresh() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const busy = useRef(false);
  useEffect(() => {
    busy.current = pending;
  }, [pending]);

  const lastAttempt = useRef(0);
  const refresh = useCallback(() => {
    if (document.visibilityState !== 'visible' || !navigator.onLine || busy.current) return;
    const now = Date.now();
    if (now - lastAttempt.current < 5000) return;
    lastAttempt.current = now;
    startTransition(() => router.refresh());
  }, [router]);
  usePolling(refresh);
}
