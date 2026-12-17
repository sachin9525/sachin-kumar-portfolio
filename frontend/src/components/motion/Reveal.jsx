import { motion } from 'framer-motion';
import { VIEWPORT_ONCE, fadeIn, fadeUp } from '../../motion/motion';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

export function Reveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
}) {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const Component = motion[as] || motion.div;

  return (
    <Component
      variants={prefersReducedMotion ? fadeIn : fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      custom={delay}
      className={className}
    >
      {children}
    </Component>
  );
}
