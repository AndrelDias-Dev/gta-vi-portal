import { Header } from "../components/layout/header";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Header />

      <section
        id="inicio"
        className="relative flex min-h-screen items-center overflow-hidden"
      >
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/60">
              Explore Leonida
            </p>

            <h1 className="text-5xl font-black uppercase leading-none md:text-7xl lg:text-8xl">
              Descubra o que a cidade esconde
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Personagens, histórias, lugares, descobertas e mistérios de um
              universo feito para ser explorado.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#explore-universo"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black"
              >
                Explorar agora
              </a>

              <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-medium">
                Assistir ao trailer
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
