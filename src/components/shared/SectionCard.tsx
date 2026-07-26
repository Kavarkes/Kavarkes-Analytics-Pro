type SectionCardProps = {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
};

export default function SectionCard({
  title,
  subtitle,
  children,
}: SectionCardProps) {
  return (
    <section className="rounded-3xl border border-neutral-800 bg-neutral-900/60 p-4 transition-all duration-300 hover:border-orange-500/40">
      <header className="mb-5">
        <h2 className="text-xl font-bold text-white">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-neutral-400">
            {subtitle}
          </p>
        )}
      </header>

      <div>
        {children}
      </div>
    </section>
  );
}