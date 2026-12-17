/**
 * Shared Motion Design System
 * GPU-friendly defaults (transform & opacity only) with consistent easing and cadence.
 */

export const EASINGS = {
  entrance: [0.22, 1, 0.36, 1],
  exit: [0.65, 0, 0.35, 1],
  spring: { type: 'spring', stiffness: 320, damping: 28, mass: 0.8 },
};

export const DURATIONS = {
  micro: 0.18,
  ui: 0.4,
  section: 0.8,
};

export const STAGGER = {
  fast: 0.06,
  base: 0.08,
};

export const VIEWPORT_ONCE = {
  once: true,
  margin: '-72px',
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: DURATIONS.ui,
      delay,
      ease: EASINGS.entrance,
    },
  }),
};

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.section,
      delay,
      ease: EASINGS.entrance,
    },
  }),
};

export const maskUp = {
  hidden: { opacity: 0, y: '105%' },
  visible: (delay = 0) => ({
    opacity: 1,
    y: '0%',
    transition: {
      duration: DURATIONS.section,
      delay,
      ease: EASINGS.entrance,
    },
  }),
};

export const staggerContainer = (stagger = STAGGER.base, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const chipSpring = {
  hidden: { opacity: 0, scale: 0.86, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: EASINGS.spring,
  },
};

export const cardEntrance = {
  hidden: { opacity: 0, y: 28 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.section,
      delay: index * STAGGER.base,
      ease: EASINGS.entrance,
    },
  }),
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: DURATIONS.micro,
      ease: EASINGS.exit,
    },
  },
};

export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATIONS.ui, ease: EASINGS.entrance },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: DURATIONS.micro, ease: EASINGS.exit },
  },
};

export const buttonTap = {
  scale: 0.97,
  transition: { duration: 0.12, ease: EASINGS.exit },
};
