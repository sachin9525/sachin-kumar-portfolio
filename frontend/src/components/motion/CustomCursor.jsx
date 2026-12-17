import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

/**
 * Desktop-only dot + ring cursor.
 * Grows on interactive elements and switches to a "View" pill over project cards.
 */
export function CustomCursor() {
  const { enablePointerEffects } = useDeviceCapabilities();
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'pointer' | 'view'
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.2 });

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (!enablePointerEffects) return undefined;

    const handleMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target;
      if (!target || typeof target.closest !== 'function') {
        setCursorMode('default');
        return;
      }

      if (target.closest('[data-cursor="view"]')) {
        setCursorMode('view');
      } else if (target.closest('a, button, input, textarea, [role="button"]')) {
        setCursorMode('pointer');
      } else {
        setCursorMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enablePointerEffects, mouseX, mouseY]);

  if (!enablePointerEffects || !visible) return null;

  const isView = cursorMode === 'view';
  const isPointer = cursorMode === 'pointer';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      {/* Outer ring / View pill */}
      <motion.div
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: isView ? 68 : isPointer ? 44 : 30,
          height: isView ? 32 : isPointer ? 44 : 30,
          backgroundColor: isView
            ? 'rgba(16, 185, 129, 0.92)'
            : isPointer
              ? 'rgba(16, 185, 129, 0.14)'
              : 'rgba(16, 185, 129, 0)',
          borderColor: isView
            ? 'rgba(16, 185, 129, 1)'
            : isPointer
              ? 'rgba(16, 185, 129, 0.7)'
              : 'rgba(16, 185, 129, 0.45)',
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 rounded-full border flex items-center justify-center backdrop-blur-[2px]"
      >
        {isView && (
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-950">
            View
          </span>
        )}
      </motion.div>

      {/* Center precision dot */}
      {!isView && (
        <motion.div
          style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
          animate={{ scale: isPointer ? 0.5 : 1 }}
          transition={{ duration: 0.14 }}
          className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-emerald-500"
        />
      )}
    </div>
  );
}
