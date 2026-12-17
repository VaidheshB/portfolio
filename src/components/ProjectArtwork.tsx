interface ProjectArtworkProps {
  projectId: string;
}

export function ProjectArtwork({ projectId }: ProjectArtworkProps) {
  if (projectId === 'winlanka-apparel') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/80 bg-gradient-to-br from-amber-50 via-white to-stone-100 p-4 dark:border-white/10 dark:from-[#1A1814] dark:via-[#141519] dark:to-[#111216]">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500/80" />
            <span className="h-2 w-2 rounded-full bg-zinc-400/40" />
            <span className="h-2 w-2 rounded-full bg-zinc-400/40" />
          </div>
          <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:text-amber-300">
            JWT · 3 Roles
          </span>
        </div>

        {/* Mini Dashboard Bars & Modules */}
        <div className="grid grid-cols-12 items-end gap-3">
          <div className="col-span-7 flex h-20 items-end gap-1.5 rounded-xl border border-zinc-200/80 bg-white/80 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
            {[42, 74, 58, 90, 66, 82].map((h, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-amber-500 to-amber-300 transition-all duration-300 group-hover:opacity-100 dark:from-amber-500/80 dark:to-amber-300/90"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          <div className="col-span-5 space-y-1.5">
            {['EF Core ORM', 'Azure Fn #1', 'Azure Fn #2'].map((node) => (
              <div
                key={node}
                className="flex items-center justify-between rounded-lg border border-zinc-200/80 bg-white/80 px-2 py-1 font-mono text-[9px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
              >
                <span>{node}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'iot-nids') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/80 bg-gradient-to-br from-emerald-50 via-white to-zinc-100 p-4 dark:border-white/10 dark:from-[#101A17] dark:via-[#121418] dark:to-[#111216]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
            EDGE // RASPBERRY PI 4B
          </span>
          <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
            ANN Live
          </span>
        </div>

        {/* Neural Packet Flow SVG */}
        <svg viewBox="0 0 280 88" className="h-24 w-full" aria-hidden="true">
          {/* Connections */}
          <g stroke="currentColor" className="text-emerald-500/35" strokeWidth="1.2">
            <line x1="34" y1="22" x2="112" y2="18" />
            <line x1="34" y1="22" x2="112" y2="44" />
            <line x1="34" y1="66" x2="112" y2="44" />
            <line x1="34" y1="66" x2="112" y2="70" />
            <line x1="112" y1="18" x2="188" y2="44" />
            <line x1="112" y1="44" x2="188" y2="44" />
            <line x1="112" y1="70" x2="188" y2="44" />
            <line x1="188" y1="44" x2="246" y2="20" />
            <line x1="188" y1="44" x2="246" y2="44" />
            <line x1="188" y1="44" x2="246" y2="68" />
          </g>

          {/* Input Nodes */}
          <circle cx="34" cy="22" r="5" className="fill-emerald-500" />
          <circle cx="34" cy="66" r="5" className="fill-emerald-500/70" />

          {/* Hidden ANN Layer */}
          <circle cx="112" cy="18" r="5" className="fill-teal-400" />
          <circle cx="112" cy="44" r="6" className="fill-emerald-400" />
          <circle cx="112" cy="70" r="5" className="fill-teal-400" />

          {/* Classifier Core */}
          <rect
            x="170"
            y="29"
            width="36"
            height="30"
            rx="7"
            className="fill-emerald-500/15 stroke-emerald-500"
            strokeWidth="1.4"
          />
          <text
            x="188"
            y="47"
            textAnchor="middle"
            className="fill-emerald-600 font-mono text-[8px] font-bold dark:fill-emerald-300"
          >
            ANN
          </text>

          {/* Output Labels */}
          <text x="252" y="23" className="fill-zinc-500 font-mono text-[8px] dark:fill-zinc-400">
            SCAN
          </text>
          <text x="252" y="47" className="fill-amber-500 font-mono text-[8px] font-semibold">
            INJECT
          </text>
          <text x="252" y="71" className="fill-zinc-500 font-mono text-[8px] dark:fill-zinc-400">
            AUTH
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/80 bg-gradient-to-br from-rose-50 via-white to-amber-50 p-4 dark:border-white/10 dark:from-[#1B1416] dark:via-[#141418] dark:to-[#171512]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold text-rose-600 dark:text-rose-400">
          UNITY · C# CLIENT
        </span>
        <span className="rounded-md border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] text-rose-700 dark:text-rose-300">
          Azure MySQL
        </span>
      </div>

      {/* Game Loop + Cloud Sync Visual */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 rounded-xl border border-zinc-200/80 bg-white/85 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
          <p className="font-mono text-[9px] text-zinc-500 dark:text-zinc-400">GAMEPLAY</p>
          <p className="mt-1 text-xs font-bold text-zinc-900 dark:text-white">English Quests</p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-rose-500 to-amber-400" />
          </div>
        </div>

        <div className="font-mono text-xs text-rose-500">⇄</div>

        <div className="flex-1 rounded-xl border border-zinc-200/80 bg-white/85 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
          <p className="font-mono text-[9px] text-zinc-500 dark:text-zinc-400">CLOUD SYNC</p>
          <p className="mt-1 text-xs font-bold text-zinc-900 dark:text-white">Node.js + CI/CD</p>
          <p className="mt-1.5 font-mono text-[9px] text-emerald-600 dark:text-emerald-400">
            ● Progress Saved
          </p>
        </div>
      </div>
    </div>
  );
}
