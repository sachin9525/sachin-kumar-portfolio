import { motion } from 'framer-motion';
import { STAGGER, fadeIn, maskUp } from '../../motion/motion';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

/**
 * Splits a headline into masked words that rise cleanly upward.
 * Preserves semantic text flow for screen readers.
 */
export function SplitText({
  text,
  highlightWord = '',
  highlightClassName = '',
  className = '',
  delay = 0,
}) {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    return (
      <motion.span
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        custom={delay}
        className={className}
      >
        {words.map((word, idx) => {
          const isHighlighted =
            highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
          return (
            <span key={`${word}-${idx}`}>
              <span className={isHighlighted ? highlightClassName : undefined}>{word}</span>
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </motion.span>
    );
  }

  return (
    <span className={className} aria-label={text}>
      {words.map((word, idx) => {
        const isHighlighted =
          highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <span
            key={`${word}-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pb-1 mr-[0.26em] last:mr-0"
          >
            <motion.span
              variants={maskUp}
              initial="hidden"
              animate="visible"
              custom={delay + idx * STAGGER.base}
              className={`inline-block ${isHighlighted ? highlightClassName : ''}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
