import { useEffect } from 'react';
import { ArrowLeft, Terminal } from 'lucide-react';

export function NotFound({ onReset }) {
  const missingTarget =
    typeof window !== 'undefined'
      ? `${window.location.pathname}${window.location.hash}`
      : '/404';

  useEffect(() => {
    const prevTitle = document.title;
    const robotsMeta = document.querySelector('meta[name="robots"]');
    const prevRobots = robotsMeta?.getAttribute('content');

    document.title = '404 — Route Not Found | Sachin Kumar';
    robotsMeta?.setAttribute('content', 'noindex, nofollow');

    return () => {
      document.title = prevTitle;
      if (robotsMeta && prevRobots) {
        robotsMeta.setAttribute('content', prevRobots);
      }
    };
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern opacity-70 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-lg w-full rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/85 dark:bg-zinc-900/80 backdrop-blur-xl p-8 md:p-10 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 mb-6">
          <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>HTTP 404 · Route Not Found</span>
        </div>

        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white mb-4">
          Endpoint missing.
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
          The route{' '}
          <code className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-200 text-sm break-all">
            {missingTarget}
          </code>{' '}
          does not exist on this portfolio. Let&apos;s route you back to the main workspace.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="/"
            onClick={(e) => {
              if (onReset) {
                e.preventDefault();
                onReset();
              }
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors shadow-lg shadow-emerald-500/20"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to portfolio
          </a>
          <a
            href="mailto:sachinkumar952577@gmail.com"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-white/5 text-zinc-900 dark:text-zinc-100 font-medium text-sm transition-colors"
          >
            Contact Sachin
          </a>
        </div>
      </div>
    </main>
  );
}
