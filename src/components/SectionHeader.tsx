interface SectionHeaderProps {
  title: string;
  index: string;
}

export default function SectionHeader({ title, index }: SectionHeaderProps) {
  return (
    <div className="mb-6 flex items-baseline gap-4">
      <span className="font-mono text-sm text-accent" aria-hidden="true">{index}</span>
      <h2 className="font-display text-3xl md:text-4xl leading-none text-foreground">{title}</h2>
      <span className="h-px flex-1 self-center bg-line" aria-hidden="true" />
    </div>
  );
}
