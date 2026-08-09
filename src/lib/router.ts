import { useEffect, useState } from 'react';

type Listener = () => void;
let current: 'home' | 'check' | 'simulator' | 'learn' | 'report' | 'dashboard' = 'home';
const listeners = new Set<Listener>();

export function navigate(route: typeof current) {
  current = route;
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  listeners.forEach((l) => l());
}

export function useRoute() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const l = () => setTick((t) => t + 1);
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, []);
  return current;
}
