import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

/**
 * 3D tilt container with a cursor-following border spotlight glow.
 * Disabled gracefully on touch devices and prefers-reduced-motion.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  ...props
}) {
  const ref = useRef(null);
  const { enablePointerEffects } = useDeviceCapabilities();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glowOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${glowX}% ${glowY}%, rgba(16, 185, 129, 0.22), transparent 65%)`;

  const handleMouseMove = (event) => {
    if (!enablePointerEffects || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    glowX.set(px * 100);
    glowY.set(py * 100);
    glowOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glowOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enablePointerEffects
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`relative ${className}`}
      {...props}
    >
      {enablePointerEffects && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight, opacity: glowOpacity }}
          className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300 z-0"
        />
      )}
      {children}
    </motion.div>
  );
}
