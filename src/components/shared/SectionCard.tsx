type SectionCardProps = {
  title: string;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
};

export default function SectionCard({
  title,
  subtitle,
  children,
}: SectionCardProps) {
  return (
    <section
  className="
    group
    rounded-3xl
    border
    border-zinc-800
    bg-gradient-to-b
    from-zinc-900/90
    to-zinc-900
    backdrop-blur-md
    p-8
    shadow-lg
    shadow-black/20
    transition-all
    duration-300
    hover:-translate-y-1
    hover:shadow-xl
    hover:border-orange-500/60
    hover:shadow-orange-500/20
  "
>
      <header className="mb-6">
        <h2 className="text-xl font-bold text-sky-400">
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