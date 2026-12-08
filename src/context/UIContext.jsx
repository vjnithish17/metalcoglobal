import { createContext, useContext, useEffect, useState } from 'react';

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isLowPerfDevice, setIsLowPerfDevice] = useState(false);
  const [activeQuoteProduct, setActiveQuoteProduct] = useState('');

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPrefersReducedMotion(mediaQuery.matches);
    updateMotion();
    mediaQuery.addEventListener('change', updateMotion);

    // Heuristic for low-power / constrained hardware so 3D can gracefully fall back
    const cores = navigator.hardwareConcurrency || 4;
    const memory = navigator.deviceMemory || 4;
    const isSmall = window.innerWidth < 480;
    if (cores <= 2 || memory <= 2) {
      setIsLowPerfDevice(true);
    } else if (isSmall && cores <= 4) {
      setIsLowPerfDevice(false);
    }

    return () => mediaQuery.removeEventListener('change', updateMotion);
  }, []);

  const value = {
    prefersReducedMotion,
    isLowPerfDevice,
    shouldRender3D: !prefersReducedMotion && !isLowPerfDevice,
    activeQuoteProduct,
    setActiveQuoteProduct,
  };

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return ctx;
}
