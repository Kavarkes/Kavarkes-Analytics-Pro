type AppLayoutProps = {
  children: React.ReactNode;
};

const menu = [
  "🏠 Inicio",
  "🏃 Actividades",
  "🏆 Carreras",
  "📈 Analytics",
  "🧠 Engine",
  "🌍 Explorer",
  "⚙ Ajustes",
];

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex">
      <aside className="w-72 border-r border-neutral-800 bg-neutral-900/60">
        <div className="border-b border-neutral-800 p-8">
          <p className="text-orange-500 text-sm uppercase tracking-[0.3em]">
            Genesis
          </p>

          <h1 className="mt-2 text-2xl font-black">
            Kavarkes
          </h1>

          <p className="text-neutral-400">
            Analytics Pro
          </p>
        </div>

        <nav className="p-4 space-y-2">
          {menu.map((item) => (
            <button
              key={item}
              className="w-full rounded-xl px-4 py-3 text-left hover:bg-neutral-800 transition"
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-10">
        {children}
      </main>
    </div>
  );
}
