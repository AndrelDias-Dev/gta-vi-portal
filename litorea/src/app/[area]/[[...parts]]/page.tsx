import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContextLinks, EntryContent, LeonidaMap } from "@/components/editorial/PortalContent";
import { prioritySet } from "@/data/editorial/priority";
import { EditorialArticle } from "@/components/editorial/EditorialArticle";
import { EditorialIndex, type IndexFilters, safeTitle, safeSummary } from "@/components/editorial/EditorialIndex";
import { EditorialPage } from "@/components/layout/EditorialPage";
import { areaValues, entries, getArea, getEntry, listEntries, sources } from "@/data/portal";

type RouteProps = {
  params: Promise<{ area: string; parts?: string[] }>;
  searchParams: Promise<IndexFilters & { revelar?: string | string[] }>;
};

function getKey({ area, parts }: Awaited<RouteProps["params"]>) {
  return [area, ...(parts ?? [])].join("/");
}

export function generateStaticParams() {
  return [...areaValues, ...entries]
    .filter(({ path }) => path !== "/descobertas/bugs" && path !== "/arquivo" && !path.startsWith("/descobertas/cheats"))
    .map(({ path }) => {
      const [, area, ...parts] = path.split("/");
      return { area, parts };
    });
}

export async function generateMetadata({ params, searchParams }: RouteProps): Promise<Metadata> {
  const key = getKey(await params);
  const entry = getEntry(`/${key}`);
  const record = entry ?? getArea(key);
  if (!record) return {};
  const revealed = entry?.spoiler && (await searchParams).revelar === "1";
  return {
    title: `${entry && !revealed ? safeTitle(entry) : record.title} | LITORÉA`,
    description: entry && !revealed ? safeSummary(entry) : record.summary,
    robots: revealed || (!entry && Boolean(getArea(key)?.empty)) ? { index: false, follow: true } : undefined,
  };
}

export default async function PortalRoute({ params, searchParams }: RouteProps) {
  const key = getKey(await params);
  const entry = getEntry(`/${key}`);
  const area = getArea(key);
  const record = entry ?? area;
  if (!record) notFound();

  const parentKey = entry?.area ?? (key.includes("/") ? key.split("/")[0] : undefined);
  const parent = parentKey && getArea(parentKey);
  const items = listEntries(key);

  const paramsValue = await searchParams;
  const revealed = paramsValue.revelar === "1";
  return (
    <EditorialPage title={entry && !revealed ? safeTitle(entry) : record.title} intro={entry?.editorialId && prioritySet.has(entry.editorialId) ? "Uma leitura contextual com informações documentadas, relações e fontes para consulta." : entry && !revealed ? safeSummary(entry) : record.summary} section={key.split("/")[0]} parent={parent && parentKey ? { title: parent.title, href: `/${parentKey}` } : undefined}>
      {entry && (entry.editorialId && prioritySet.has(entry.editorialId) ? <EditorialArticle entry={entry} revealed={revealed} /> : <><p>{entry.editorialId ? "Em expansão · ficha editorial resumida" : "Registro do portal"}</p><EntryContent entry={entry} revealed={revealed} /></>)}
      {area && <>
        {area.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {area.empty && <p>{area.empty}</p>}
        {key === "mapa" && <LeonidaMap />}


        {items.length > 0 && <EditorialIndex area={key} filters={paramsValue} />}
        {area.links && <ContextLinks paths={area.links} />}
        {area.source && <a href={sources[area.source].href}>{sources[area.source].name}</a>}
        {key === "contato" && <a href="https://github.com/AndrelDias-Dev/gta-vi-portal">Projeto no GitHub</a>}
      </>}
    </EditorialPage>
  );
}
