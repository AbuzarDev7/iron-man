type Props = { children: React.ReactNode; className?: string };

export function EyebrowBadge({ children, className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-400 backdrop-blur-sm ${className}`}
    >
      <span className="inline-block h-1 w-1 rounded-full bg-accent/70" />
      {children}
    </span>
  );
}
