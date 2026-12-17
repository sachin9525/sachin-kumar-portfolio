import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

/**
 * Infinite GPU-accelerated horizontal marquee that slows on hover.
 * Falls back to a clean static wrapped list when prefers-reduced-motion is enabled.
 */
export function Marquee({ items = [], renderItem, className = '' }) {
  const { prefersReducedMotion } = useDeviceCapabilities();

  if (prefersReducedMotion) {
    return (
      <div className={`flex flex-wrap gap-3 ${className}`}>
        {items.map((item, idx) => (
          <div key={item.id || item.label || idx}>{renderItem(item, idx)}</div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`marquee-wrapper relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
      aria-label="Core technology stack marquee"
    >
      <div className="marquee-track gap-4 py-2">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex items-center gap-4 shrink-0"
          >
            {items.map((item, idx) => (
              <div key={`${dupIndex}-${item.id || item.label || idx}`}>
                {renderItem(item, idx)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
