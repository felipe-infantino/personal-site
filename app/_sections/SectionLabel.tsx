export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
      {children}
    </p>
  );
}
