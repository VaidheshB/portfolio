const STACK_ITEMS = [
  'C#',
  'ASP.NET Core',
  'Azure Functions',
  'React',
  'TypeScript',
  'Angular',
  'SQL Server',
  'Dapper ORM',
  'Entity Framework Core',
  'Python',
  'TensorFlow',
  'Flask',
  'Node.js',
  'Docker',
  'Kubernetes',
  'Unity',
  'MySQL',
];

export function TechMarquee() {
  const repeated = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <div className="overflow-hidden border-y border-zinc-200/80 bg-white/60 py-3.5 backdrop-blur-xs dark:border-white/10 dark:bg-white/[0.02]">
      <div className="animate-marquee items-center gap-6">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-6">
            <span className="font-mono text-xs font-medium tracking-wide text-zinc-600 dark:text-zinc-400">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-amber-500/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
