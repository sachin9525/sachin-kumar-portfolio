import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, MapPin, Server, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { EASINGS, STAGGER, buttonTap, fadeIn, fadeUp, staggerContainer } from '../motion/motion';
import { SplitText } from './motion/SplitText';
import { Magnetic } from './motion/Magnetic';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

export function Hero() {
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const sectionRef = useRef(null);
  const { prefersReducedMotion, enablePointerEffects } = useDeviceCapabilities();

  // Cursor spotlight & portrait subtle parallax
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(35);
  const spotX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const spotY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${spotX}% ${spotY}%, rgba(16, 185, 129, 0.12), transparent 65%)`;

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 180, damping: 22 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 180, damping: 22 });

  const handleMouseMove = (event) => {
    if (!enablePointerEffects || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    mouseX.set(px * 100);
    mouseY.set(py * 100);
    tiltY.set((px - 0.5) * 8);
    tiltX.set((0.5 - py) * 8);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden scroll-mt-20"
    >
      {/* Architectural grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_60%,transparent_100%)] pointer-events-none"
      />

      {/* Aurora drifting blobs (GPU transform only) */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            aria-hidden="true"
            animate={{
              x: ['-4%', '6%', '-4%'],
              y: ['-3%', '5%', '-3%'],
              scale: [1, 1.07, 1],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-28 left-1/2 -translate-x-1/2 w-[680px] h-[420px] rounded-full bg-emerald-500/14 dark:bg-emerald-500/12 blur-[120px] pointer-events-none"
          />
          <motion.div
            aria-hidden="true"
            animate={{
              x: ['6%', '-5%', '6%'],
              y: ['4%', '-4%', '4%'],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-24 -right-24 w-[420px] h-[360px] rounded-full bg-teal-500/10 blur-[110px] pointer-events-none"
          />
        </>
      )}

      {/* Cursor-follow spotlight */}
      {enablePointerEffects && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="absolute inset-0 pointer-events-none"
        />
      )}

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            variants={staggerContainer(STAGGER.base, 0.1)}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            {/* Availability status badge */}
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-600/25 dark:border-emerald-500/25 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 text-xs font-mono tracking-wide"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!prefersReducedMotion && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{PROFILE.status}</span>
            </motion.div>

            <div className="space-y-4">
              <motion.p
                variants={fadeUp}
                className="text-sm font-mono uppercase tracking-[0.16em] text-zinc-600 dark:text-zinc-400"
              >
                {PROFILE.name} · {PROFILE.role}
              </motion.p>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.06] text-zinc-950 dark:text-white">
                <SplitText
                  text={PROFILE.tagline}
                  highlightWord="logic"
                  highlightClassName="animate-gradient-text bg-gradient-to-r from-emerald-700 via-teal-500 to-emerald-600 dark:from-emerald-300 dark:via-teal-300 dark:to-emerald-400 bg-clip-text text-transparent"
                  delay={0.12}
                />
              </h1>
            </div>

            <motion.p
              variants={fadeUp}
              className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl"
            >
              {PROFILE.pitch}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 pt-2">
              <Magnetic>
                <motion.a
                  href="#projects"
                  whileHover={{ y: -2 }}
                  whileTap={buttonTap}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-zinc-950 font-semibold text-sm shadow-lg shadow-emerald-600/20 dark:shadow-emerald-500/20 transition-colors"
                >
                  View my work
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.a>
              </Magnetic>

              <Magnetic>
                <motion.a
                  href={PROFILE.resumeUrl}
                  download
                  whileHover={{ y: -2 }}
                  whileTap={buttonTap}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-zinc-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] hover:bg-zinc-100 dark:hover:bg-white/[0.08] text-zinc-900 dark:text-white font-semibold text-sm transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download resume
                </motion.a>
              </Magnetic>
            </motion.div>

            {/* Credibility strip */}
            <motion.div
              variants={fadeUp}
              className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-zinc-600 dark:text-zinc-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                Node.js &amp; Express APIs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                JWT Auth &amp; RBAC
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </motion.div>
          </motion.div>

          {/* Framed Portrait Card with clip-path reveal + blur-up + cursor parallax */}
          <motion.div
            variants={prefersReducedMotion ? fadeIn : undefined}
            initial={
              prefersReducedMotion
                ? 'hidden'
                : { opacity: 0, clipPath: 'inset(14% 0% 0% 0% round 24px)', scale: 0.97 }
            }
            animate={
              prefersReducedMotion
                ? 'visible'
                : { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)', scale: 1 }
            }
            transition={{ duration: 0.9, delay: 0.16, ease: EASINGS.entrance }}
            style={
              enablePointerEffects
                ? {
                    rotateX: smoothTiltX,
                    rotateY: smoothTiltY,
                    transformPerspective: 900,
                  }
                : undefined
            }
            className="lg:col-span-5"
          >
            <div className="relative max-w-sm mx-auto">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-emerald-500/30 via-transparent to-teal-500/20 blur-md opacity-70"
              />
              <div className="relative rounded-3xl p-2 bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-white/10 shadow-2xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-800">
                  {!photoLoaded && (
                    <div className="absolute inset-0 skeleton-shimmer" aria-hidden="true" />
                  )}
                  <picture>
                    <source srcSet={PROFILE.photoWebp} type="image/webp" />
                    <img
                      src={PROFILE.photo}
                      alt={`${PROFILE.name}, ${PROFILE.role} in ${PROFILE.location}`}
                      width="480"
                      height="600"
                      loading="eager"
                      fetchPriority="high"
                      onLoad={() => setPhotoLoaded(true)}
                      className={`w-full h-full object-cover object-top transition-all duration-700 ${
                        photoLoaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-md scale-105'
                      }`}
                    />
                  </picture>
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950/85 via-zinc-950/35 to-transparent"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-zinc-950/75 backdrop-blur-md border border-white/10 text-white">
                    <div>
                      <p className="text-xs font-semibold leading-tight">{PROFILE.name}</p>
                      <p className="text-[11px] font-mono text-zinc-300">{PROFILE.location}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-mono">
                      MERN
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Gentle bobbing scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-14 hidden sm:flex justify-center"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
