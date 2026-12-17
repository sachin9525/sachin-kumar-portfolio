import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Detects reduced-motion preference and coarse/touch pointer devices
 * so heavy cursor, tilt, and magnetic effects stay desktop-only and accessible.
 */
export function useDeviceCapabilities() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isTouchDevice, setIsTouchDevice] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(hover: none), (pointer: coarse)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const media = window.matchMedia('(hover: none), (pointer: coarse)');
    const onChange = () => setIsTouchDevice(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return {
    prefersReducedMotion,
    isTouchDevice,
    enablePointerEffects: !prefersReducedMotion && !isTouchDevice,
  };
}
