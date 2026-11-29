export function Header() {
  return (
    <header className="absolute left-0 top-0 z-50 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="text-2xl font-bold tracking-wide">
          LITORÉA
        </div>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          <a href="#inicio" className="transition-opacity hover:opacity-70">
            Início
          </a>

          <a href="#personagens" className="transition-opacity hover:opacity-70">
            Personagens
          </a>

          <a href="#locais" className="transition-opacity hover:opacity-70">
            Locais
          </a>

          <a href="#descobertas" className="transition-opacity hover:opacity-70">
            Descobertas
          </a>
        </nav>

        <button className="rounded-full border border-white/30 px-5 py-2 text-sm transition-colors hover:bg-white hover:text-black">
          Novidades
        </button>
      </div>
    </header>
  );
}

