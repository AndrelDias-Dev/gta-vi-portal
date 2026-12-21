import Link from "next/link";
import Image from "next/image";
import charactersArt from "../../../public/images/characters/featured-characters-artwork.png";
import territoryArt from "../../../public/images/territories/territories-map-artwork.png";
import bugsArt from "../../../public/images/discoveries/bugs-cover.webp";
import missionsArt from "../../../public/images/missions/main.webp";
import { areas, entries, type Entry } from "@/data/portal";
import styles from "./EditorialIndex.module.css";

export type IndexFilters = { q?: string; grupo?: string; estado?: string; spoiler?: string; tipo?: string; ordem?: string };
export const categories = ["personagens", "locais", "missoes", "mecanicas", "atividades", "veiculos", "armas", "descobertas/bugs", "descobertas/misterios", "colecionaveis", "guias", "atualizacoes", "descobertas/cheats", "historias"] as const;
export const categoryGroups = [
  { value: "mundo", label: "Pessoas e lugares", areas: ["personagens", "locais", "historias"] },
  { value: "jogo", label: "Jogar e explorar", areas: ["missoes", "mecanicas", "atividades", "veiculos", "armas", "colecionaveis"] },
  { value: "pesquisa", label: "Investigar e acompanhar", areas: ["descobertas/bugs", "descobertas/misterios", "descobertas/cheats", "guias", "atualizacoes"] },
] as const;
const categoryArt = {
  personagens: { image: charactersArt, alt: "Lucia e Jason em uma composição coletiva editorial.", caption: "Composição coletiva dos protagonistas; não representa retratos individuais." },
  locais: { image: territoryArt, alt: "Mapa editorial ilustrativo de Leonida.", caption: "Mapa ilustrativo, sem posições exatas das fichas." },
  missoes: { image: missionsArt, alt: "Cena editorial da seção de missões.", caption: "Arte editorial da seção de missões; não identifica uma missão específica." },
  "descobertas/bugs": { image: bugsArt, alt: "Arte editorial da seção de bugs e glitches.", caption: "Arte da seção; consulte cada ficha para verificar evidências." },
} as const;
const fold = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
export function safeTitle(entry: Entry) { return entry.spoiler ? `Ficha protegida · ${areas[entry.area]?.title ?? entry.area}` : entry.title; }
export function safeSummary(entry: Entry) { return entry.spoiler ? `Spoiler de nível ${entry.spoiler.level}. Abra a ficha para revelar o conteúdo.` : entry.summary; }
export function searchableText(entry: Entry) {
  const related = entry.spoiler ? [] : (entry.related ?? []).flatMap((path) => {
    const target = entries.find((item) => item.path === path);
    return target && !target.spoiler ? [target.title, areas[target.area]?.title ?? target.area] : [];
  });
  return [safeTitle(entry), safeSummary(entry), areas[entry.area]?.title ?? entry.area, entry.area,
    entry.editorialState ?? entry.status, ...(entry.spoiler ? [] : entry.paragraphs),
    ...(entry.spoiler ? [] : entry.tags ?? []), ...related].join(" ");
}
export function filterEditorial(items: readonly Entry[], filters: IndexFilters) {
  const words = fold(filters.q ?? "").trim().split(/\s+/).filter(Boolean);
  const group = categoryGroups.find((item) => item.value === filters.grupo);
  const filtered = items.filter((item) => {
    const corpus = searchableText(item);
    return (!group || group.areas.some((area) => item.area === area || item.area.startsWith(`${area}/`))) &&
      (!filters.estado || item.editorialState === filters.estado || item.status === filters.estado) &&
      (!filters.spoiler || String(item.spoiler?.level ?? 0) === filters.spoiler) &&
      (!filters.tipo || item.area === filters.tipo || item.area.startsWith(`${filters.tipo}/`)) &&
      words.every((word) => fold(corpus).includes(word));
  });
  return filtered.sort((a, b) => filters.ordem === "titulo" ? safeTitle(a).localeCompare(safeTitle(b), "pt-BR") : filters.ordem === "antigos" ? (a.date ?? "").localeCompare(b.date ?? "") : (b.date ?? "").localeCompare(a.date ?? "") || safeTitle(a).localeCompare(safeTitle(b), "pt-BR"));
}

export function EditorialIndex({ area, filters = {} }: { area?: string; filters?: IndexFilters }) {
  const scope = area ? entries.filter((item) => item.area === area || item.area.startsWith(`${area}/`)) : entries;
  const selected = filterEditorial(scope, filters);
  const base = area ? `/${area}` : "/buscar";
  const art = area && Object.hasOwn(categoryArt, area) ? categoryArt[area as keyof typeof categoryArt] : undefined;
  return <section className={styles.index} data-area={area ? "category" : "all"} aria-label="Acervo editorial">
    {art && <figure className={styles.categoryArt}><Image src={art.image} alt={art.alt} sizes="(max-width: 768px) 100vw, 76rem" /><figcaption>{art.caption}</figcaption></figure>}
    <header className={styles.heading}><span className={styles.eyebrow}>ACERVO LITORÉA</span><h2>{area ? "Fichas publicadas" : "Explore o acervo"}</h2><p>{scope.length} {scope.length === 1 ? "registro publicado" : "registros publicados"} nesta seleção</p></header>
    <form action={base} className={styles.filters} role="search">
      <label>Buscar no acervo<input type="search" name="q" defaultValue={filters.q ?? ""} maxLength={128} placeholder="Título, tema ou conteúdo" /></label>
      <label>Categoria<select name="grupo" defaultValue={filters.grupo ?? ""}><option value="">Todas</option>{categoryGroups.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
      <label>Tipo de conteúdo<select name="tipo" defaultValue={filters.tipo ?? ""}><option value="">Todos</option>{categories.filter((item) => !area || item === area || item.startsWith(`${area}/`)).map((item) => <option key={item} value={item}>{areas[item]?.title ?? item}</option>)}</select></label>
      <label>Confirmação<select name="estado" defaultValue={filters.estado ?? ""}><option value="">Todos os estados</option><option value="oficial">Oficial</option><option value="documentado">Documentado</option><option value="corrigido-segundo-rockstar">Correção comunicada</option><option value="relato-comunitario">Relato comunitário</option><option value="Editorial">Editorial</option><option value="Em investigação">Em investigação</option></select></label>
      <label>Spoiler<select name="spoiler" defaultValue={filters.spoiler ?? ""}><option value="">Todos os níveis</option>{[0,1,2,3].map((level) => <option key={level} value={level}>{level === 0 ? "Sem spoiler" : `Nível ${level}`}</option>)}</select></label>
      <label>Ordenação<select name="ordem" defaultValue={filters.ordem ?? "recentes"}><option value="recentes">Mais recentes</option><option value="antigos">Mais antigos</option><option value="titulo">Título A–Z</option></select></label>
      <button type="submit">Aplicar filtros</button>
    </form>
    <p className={styles.count} aria-live="polite">{selected.length} {selected.length === 1 ? "resultado" : "resultados"}</p>
    <div className={styles.grid}>{selected.map((item) => <article className={styles.card} key={item.path}>
      <Link href={item.path} className={styles.cardLink}>
        <span className={styles.meta}>{areas[item.area]?.title ?? item.area} <span aria-hidden="true">·</span> {item.editorialState ?? item.status} {item.spoiler && <span>· Spoiler {item.spoiler.level}</span>}</span>
        <h3>{safeTitle(item)}</h3><p>{safeSummary(item)}</p><span className={styles.read}>Abrir ficha <span aria-hidden="true">→</span></span>
      </Link>
    </article>)}</div>
    {selected.length === 0 && <p>Nenhuma ficha corresponde aos filtros. Ajuste a busca ou escolha outra categoria.</p>}
    {area && <nav className={styles.categories} aria-label="Outras categorias">{categories.filter((item) => item !== area).map((item) => <Link key={item} href={`/${item}`}>{areas[item]?.title ?? item}</Link>)}</nav>}
  </section>;
}
