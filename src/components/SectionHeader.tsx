interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-6 text-center">
      <h2 className="text-3xl md:text-4xl font-semibold text-white mb-3">
        {title}
      </h2>
      <div className="mx-auto mt-3 h-px w-16 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400" aria-hidden="true" />
      {subtitle && (
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}
