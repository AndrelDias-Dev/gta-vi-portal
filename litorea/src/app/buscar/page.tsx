import type { Metadata } from "next";
import { EditorialList } from "@/components/editorial/PortalContent";
import { EditorialPage } from "@/components/layout/EditorialPage";
import { areaValues, searchPortal } from "@/data/portal";

export const metadata: Metadata = { title: "Busca | LITORÉA", robots: { index: false, follow: true } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; tipo?: string }> }) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 128) : "";
  const filters = areaValues.filter(({ path }) => ["/personagens", "/locais", "/historias", "/descobertas", "/atualizacoes", "/midia"].includes(path));
  const kind = filters.find(({ path }) => path.slice(1) === params.tipo)?.path.slice(1) ?? "";
  const hasSearch = Boolean(query || kind);
  const results = hasSearch ? searchPortal(query, kind) : [];

  return (
    <EditorialPage title="Busca" intro="Consulte personagens, lugares, atualizações e outros registros do portal." section="buscar">
      <form action="/buscar" className="editorial-search" role="search">
        <label>Termo de busca<input type="search" name="q" maxLength={128} defaultValue={query} placeholder="Ex.: Lucia ou Leonida" /></label>
        <label>Área<select name="tipo" defaultValue={kind}>
          <option value="">Todas</option>
          {filters.map(({ path, title }) => <option key={path} value={path.slice(1)}>{title}</option>)}
        </select></label>
        <button className="editorial-button">Buscar</button>
      </form>
      {hasSearch && <section aria-labelledby="results-title">
        <h2 id="results-title">{results.length === 1 ? "1 resultado" : `${results.length} resultados`}</h2>
        {results.length > 0 ? <EditorialList items={results} /> : <p>Tente outro termo ou selecione outra área.</p>}
      </section>}
    </EditorialPage>
  );
}
