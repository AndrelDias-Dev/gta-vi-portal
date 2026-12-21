import Image from "next/image";
import Link from "next/link";
import map from "../../../public/images/territories/territories-map-artwork.png";
import charactersArtwork from "../../../public/images/characters/featured-characters-artwork.png";
import { safeTitle, safeSummary } from "./EditorialIndex";
import { areaValues, editorial, getPublicLink, listEntries, publicVisuals, publicVideos, sources, type Entry } from "@/data/portal";
import styles from "./PortalContent.module.css";

type Listing = { path: string; title: string; summary: string };

export function EditorialList({ items }: { items: readonly Listing[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.path}>
          <Link href={item.path}>{item.title}</Link>
          <p>{item.summary}</p>
        </li>
      ))}
    </ul>
  );
}

export function CharacterIndex() {
  const characters = listEntries("personagens");
  const leads = characters.filter(({ path }) => path === "/personagens/lucia" || path === "/personagens/jason");
  return <>
    <div className={styles.characterLeads}>
      {leads.map((character) => <Link className={styles.characterLead} data-character={character.path.endsWith("lucia") ? "lucia" : "jason"} href={character.path} key={character.path}>
        <Image src={charactersArtwork} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" />
        <span><strong>{character.title}</strong><small>{character.summary}</small></span>
      </Link>)}
    </div>
    <h2>Outros personagens confirmados</h2>
    <EditorialList items={characters.filter(({ path }) => !leads.some((lead) => lead.path === path))} />
  </>;
}

export function ContextLinks({ paths }: { paths: readonly string[] }) {
  const items = paths.flatMap((path) => {
    const target = getPublicLink(path);
    return target ? [{ ...target, path, title: "spoiler" in target && target.spoiler ? safeTitle(target) : target.title, summary: "spoiler" in target && target.spoiler ? safeSummary(target) : target.summary }] : [];
  });

  return items.length > 0 && (
    <nav aria-label="Continue explorando">
      <h2>Continue explorando</h2>
      <EditorialList items={items} />
    </nav>
  );
}

const mapPoints = [
  { slug: "grassrivers", title: "Grassrivers", x: 56.3, y: 47.2 },
  { slug: "port-gellhorn", title: "Port Gellhorn", x: 53.4, y: 65 },
  { slug: "vice-city", title: "Vice City", x: 73.7, y: 38.5 },
  { slug: "leonida-keys", title: "Leonida Keys", x: 71.2, y: 80.3 },
];

export function LeonidaMap() {
  return (
    <section aria-labelledby="map-title">
      <h2 id="map-title">Territórios no mapa</h2>
      <figure className={styles.map}>
        <div className={styles.mapArt}>
          <Image src={map} alt="Ilustração de Leonida com litoral, pântanos e ilhas." sizes="(max-width: 768px) 100vw, 70rem" />
          {mapPoints.map(({ slug, title, x, y }, index) => (
            <Link key={slug} href={`/locais/${slug}`} aria-label={title} title={title} className={styles.marker} style={{ left: `${x}%`, top: `${y}%` }}>
              {index + 1}
            </Link>
          ))}
        </div>
        <figcaption>Mapa ilustrativo. Os pontos indicam referências editoriais aproximadas.</figcaption>
      </figure>
      <h2>Lista de territórios</h2>
      <EditorialList items={listEntries("locais")} />
    </section>
  );
}

export function EntryContent({ entry, revealed }: { entry: Entry; revealed: boolean }) {
  const source = entry.source && sources[entry.source];
  const canShowDetails = !entry.spoiler || revealed;
  const hasMedia = canShowDetails && Boolean(entry.mediaIds?.some((id) => publicVisuals.some((item) => item.id === id) || publicVideos.some((item) => item.id === id)));
  const stateLabels: Record<string, string> = { oficial: "Oficial", documentado: "Documentado", "corrigido-segundo-rockstar": "Correção comunicada pela Rockstar", "relato-comunitario": "Relato comunitário" };
  return (
    <>
      <p className={styles.status} data-status={entry.status}>
        {entry.status}{entry.date && <> · <time dateTime={entry.date}>{new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(entry.date))}</time></>}
      </p>
      <nav className={styles.contents} aria-label="Nesta ficha"><span>NESTA FICHA</span><a href={entry.spoiler ? "#contexto-narrativo" : "#texto"}>Texto</a>{canShowDetails && (source || entry.sourceIds) && <a href="#fontes">Fontes</a>}{canShowDetails && (entry.area === "personagens" || hasMedia) && <a href="#midia">Mídia</a>}{canShowDetails && Boolean(entry.related?.length) && <a href="#relacoes">Conexões</a>}</nav>
      <aside className={styles.facts} aria-label="Informações da ficha"><div><span>Categoria</span><strong>{entry.area}</strong></div><div><span>Confirmação</span><strong>{stateLabels[entry.editorialState ?? ""] ?? entry.status}</strong></div><div><span>Spoiler</span><strong>{entry.spoiler ? `Nível ${entry.spoiler.level}` : "Sem spoiler"}</strong></div>{entry.date && <div><span>Publicado em</span><strong>{entry.date}</strong></div>}</aside>
      {canShowDetails && entry.area === "personagens" && <div id="midia" className={styles.mediaReserve}><span>MÍDIA DO PERSONAGEM</span><p>Referências visuais creditadas aparecem abaixo. Imagens sem licença de republicação verificada permanecem no site de origem.</p></div>}
      {!entry.spoiler && <><div id="texto" className={styles.sectionHeading}><span>01 / CONTEXTO</span><h2>{entry.area === "personagens" ? "Biografia e informações confirmadas" : "O que sabemos"}</h2></div>
      <div className={styles.article}>
        {entry.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      {entry.sections?.map((section) => <section className={styles.detail} key={section.title}>
        <h2>{section.title}</h2>
        {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>)}
      </>}
      {entry.spoiler && (
        <section className={styles.spoiler} id="contexto-narrativo" aria-labelledby="spoiler-title">
          <h2 id="spoiler-title">Contexto narrativo</h2>
          {revealed ? (
            <>{entry.spoiler.text.split(/\n\s*\n/).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<a href={`${entry.path}#contexto-narrativo`}>Ocultar contexto narrativo</a></>
          ) : (
            <>
              <p>Contém spoiler de nível {entry.spoiler.level}.</p>
              <form action={`${entry.path}#contexto-narrativo`} method="get">
                <button name="revelar" value="1" className="editorial-button">Revelar spoiler</button>
              </form>
            </>
          )}
        </section>
      )}
      {canShowDetails && source && <section id="fontes"><h2>Fonte</h2><a href={source.href}>{source.name}</a></section>}
      {canShowDetails && entry.sourceIds && <section id="fontes"><h2>Fontes consultadas</h2><ul>{entry.sourceIds.map((id) => <li key={id}><a href={editorial.fontes[id].url}>{editorial.fontes[id].titulo}</a> · {editorial.fontes[id].tipo}</li>)}</ul></section>}
      {(!entry.spoiler || revealed) && entry.mediaIds && entry.mediaIds.length > 0 && <section id={entry.area === "personagens" ? undefined : "midia"}><h2>Referências de mídia</h2><ul>{entry.mediaIds.flatMap((id) => {
        const visual = publicVisuals.find((item) => item.id === id);
        const video = publicVideos.find((item) => item.id === id);
        if (visual) return [<li key={id}><a href={visual.url_pagina}>{visual.titulo}</a> · {visual.credito}. Direitos de reprodução {visual.licenca_reutilizacao}.</li>];
        if (video) return [<li key={id}><a href={video.url}>{video.titulo}</a> · Assista na origem.</li>];
        return [];
      })}</ul></section>}
      {(!entry.spoiler || revealed) && entry.related && <div id="relacoes"><ContextLinks paths={entry.related} /></div>}
    </>
  );
}

export function Archive() {
  return <EditorialList items={areaValues.filter(({ path }) => path !== "/arquivo")} />;
}
