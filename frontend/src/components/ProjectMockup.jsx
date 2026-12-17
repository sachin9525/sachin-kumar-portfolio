import { useState } from 'react';
import { Calendar, Lock, ShoppingBag, Terminal } from 'lucide-react';

function AuthKitMockup() {
  return (
    <div className="p-4 space-y-3 text-left">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
          <Lock className="w-3 h-3" aria-hidden="true" />
          RBAC Session Active
        </span>
        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-mono">
          JWT · 200 OK
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.07]">
          <div className="text-[10px] text-zinc-400 font-mono">Verified</div>
          <div className="text-sm font-semibold text-white mt-0.5">98.4%</div>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.07]">
          <div className="text-[10px] text-zinc-400 font-mono">Roles</div>
          <div className="text-sm font-semibold text-white mt-0.5">Admin / User</div>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.07]">
          <div className="text-[10px] text-zinc-400 font-mono">Tokens</div>
          <div className="text-sm font-semibold text-emerald-400 mt-0.5">Rotated</div>
        </div>
      </div>
      <div className="space-y-1.5">
        {['sachin.admin@authkit.dev', 'ops.reviewer@authkit.dev'].map((email, idx) => (
          <div
            key={email}
            className="flex items-center justify-between px-2.5 py-1.5 rounded-md bg-white/[0.03] border border-white/[0.05] text-[11px] font-mono text-zinc-300"
          >
            <span className="truncate">{email}</span>
            <span className="text-emerald-400">{idx === 0 ? 'ADMIN' : 'VERIFIED'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StudioMockup() {
  return (
    <div className="p-4 space-y-3 text-left">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-amber-300">
          <Calendar className="w-3 h-3" aria-hidden="true" />
          Luxury Wedding &amp; Event Cinema
        </span>
        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-mono">
          Vercel + Render
        </span>
      </div>
      <div className="space-y-2">
        {[
          { slot: '12 Dec', client: 'Royal Palace Wedding Film', status: 'In Production' },
          { slot: '18 Dec', client: 'Pre-Wedding Cinema Shoot', status: 'Scheduled' },
          { slot: '24 Dec', client: 'Destination Event Coverage', status: 'Confirmed' },
        ].map((row) => (
          <div
            key={row.slot}
            className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-white/[0.04] border border-white/[0.07] text-[11px]"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-zinc-400">{row.slot}</span>
              <span className="text-zinc-200 font-medium">{row.client}</span>
            </div>
            <span className="text-emerald-400 font-mono text-[10px]">{row.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DevTinderMockup() {
  return (
    <div className="p-4 space-y-2.5 text-left font-mono text-[11px]">
      <div className="flex items-center justify-between text-zinc-400">
        <span className="inline-flex items-center gap-1.5 text-amber-300">
          <Terminal className="w-3 h-3" aria-hidden="true" />
          POST /request/send/interested/:id
        </span>
        <span className="text-emerald-400">201 Created</span>
      </div>
      <pre className="p-2.5 rounded-lg bg-black/50 border border-white/[0.07] text-zinc-300 overflow-hidden leading-relaxed">
{`{
  "status": "interested",
  "fromUser": "sachin_dev",
  "connection": "pending_review",
  "feedExclusion": true
}`}
      </pre>
    </div>
  );
}

function StoreMockup() {
  return (
    <div className="p-4 space-y-3 text-left">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-violet-300">
          <ShoppingBag className="w-3 h-3" aria-hidden="true" />
          Catalog · Live Stock
        </span>
        <span className="px-2 py-0.5 rounded bg-white/10 text-zinc-200 text-[10px] font-mono">
          Cart (2)
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { name: 'Audio Pro', stock: '12 left', price: '$129' },
          { name: 'Desk Lamp', stock: '5 left', price: '$64' },
          { name: 'Keycap Set', stock: 'In stock', price: '$49' },
        ].map((item) => (
          <div
            key={item.name}
            className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.07] space-y-1.5"
          >
            <div className="h-6 rounded bg-gradient-to-br from-emerald-500/20 to-teal-500/10" />
            <div className="text-[11px] font-medium text-white truncate">{item.name}</div>
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-emerald-400">{item.price}</span>
              <span className="text-zinc-400">{item.stock}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const MOCKUP_MAP = {
  authkit: AuthKitMockup,
  studio: StudioMockup,
  devtinder: DevTinderMockup,
  store: StoreMockup,
};

export function ProjectMockup({ project, disableZoom = false }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const MockupBody = MOCKUP_MAP[project.mockupVariant] || AuthKitMockup;

  const showScreenshot = Boolean(project.screenshot) && !imgFailed;

  return (
    <div className="relative rounded-xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-zinc-950 shadow-inner">
      <div className="flex items-center gap-2 px-3 py-2 bg-zinc-900/95 border-b border-white/[0.08]">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        </span>
        <div className="flex-1 mx-2 px-2.5 py-0.5 rounded bg-zinc-950/90 border border-white/[0.06] text-[10px] font-mono text-zinc-400 truncate text-center">
          {project.mockupUrl}
        </div>
      </div>

      <div
        className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 transition-transform duration-500 ease-out ${
          disableZoom ? '' : 'group-hover:scale-[1.04]'
        }`}
      >
        {showScreenshot ? (
          <>
            {!imgLoaded && <div className="absolute inset-0 skeleton-shimmer" aria-hidden="true" />}
            <img
              src={project.screenshot}
              alt={`${project.title} application preview`}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgFailed(true)}
              className={`w-full h-full object-cover object-top transition-all duration-500 ${
                imgLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'
              }`}
            />
          </>
        ) : (
          <div className="h-full flex flex-col justify-center">
            <MockupBody />
          </div>
        )}
      </div>
    </div>
  );
}
