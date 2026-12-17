import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { DURATIONS, EASINGS } from '../../motion/motion';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

/**
 * Counts up numeric values (integers or decimals, e.g. '4+', '8.17', '2') on viewport entry.
 */
export function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const { prefersReducedMotion } = useDeviceCapabilities();

  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
  const numericTarget = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0;

  const [display, setDisplay] = useState(() => {
    if (numericTarget === null || prefersReducedMotion) return value;
    return `0${suffix}`;
  });

  useEffect(() => {
    if (numericTarget === null || prefersReducedMotion) {
      setDisplay(value);
      return undefined;
    }
    if (!inView) return undefined;

    const controls = animate(0, numericTarget, {
      duration: DURATIONS.section,
      ease: EASINGS.entrance,
      onUpdate: (latest) => {
        const formatted =
          decimals > 0 ? latest.toFixed(decimals) : Math.round(latest).toString();
        setDisplay(`${formatted}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [inView, numericTarget, suffix, decimals, value, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
