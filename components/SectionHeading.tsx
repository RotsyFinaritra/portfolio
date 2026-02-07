interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <h2 className="text-3xl md:text-4xl font-bold font-mono">
        <span className="text-accent">~/</span>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-muted text-lg max-w-2xl">{subtitle}</p>
      )}
      <div className="mt-4 h-px w-20 bg-gradient-to-r from-accent to-accent-secondary" />
    </div>
  );
}
