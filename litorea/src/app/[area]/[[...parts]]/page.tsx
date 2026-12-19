import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Archive, CharacterIndex, ContextLinks, EditorialList, EntryContent, LeonidaMap } from "@/components/editorial/PortalContent";
import { EditorialPage } from "@/components/layout/EditorialPage";
import { areaValues, entries, getArea, getEntry, listEntries, sources } from "@/data/portal";

type RouteProps = {
  params: Promise<{ area: string; parts?: string[] }>;
  searchParams: Promise<{ revelar?: string | string[] }>;
};

function getKey({ area, parts }: Awaited<RouteProps["params"]>) {
  return [area, ...(parts ?? [])].join("/");
}

export function generateStaticParams() {
  return [...areaValues, ...entries]
    .filter(({ path }) => path !== "/descobertas/bugs")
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
    title: `${record.title} | LITORÉA`,
    description: record.summary,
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

  return (
    <EditorialPage title={record.title} intro={record.summary} section={key.split("/")[0]} parent={parent && parentKey ? { title: parent.title, href: `/${parentKey}` } : undefined}>
      {entry && <EntryContent entry={entry} revealed={Boolean(entry.spoiler) && (await searchParams).revelar === "1"} />}
      {area && <>
        {area.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {area.empty && <p>{area.empty}</p>}
        {key === "mapa" && <LeonidaMap />}
        {key === "personagens" && <CharacterIndex />}
        {key === "arquivo" && <Archive />}
        {key === "missoes" && <>
          <section id="principais"><h2>Missões principais</h2><p>As primeiras fichas aguardam revisão editorial.</p></section>
          <section id="secundarias"><h2>Missões secundárias</h2><p>O catálogo ainda aguarda registros verificados.</p></section>
        </>}
        {items.length > 0 && key !== "personagens" && <EditorialList items={items} />}
        {area.links && <ContextLinks paths={area.links} />}
        {area.source && <a href={sources[area.source].href}>{sources[area.source].name}</a>}
        {key === "contato" && <a href="https://github.com/AndrelDias-Dev/gta-vi-portal">Projeto no GitHub</a>}
      </>}
    </EditorialPage>
  );
}
