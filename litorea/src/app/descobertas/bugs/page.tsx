import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EditorialIndex, type IndexFilters } from "@/components/editorial/EditorialIndex";
import { EditorialPage } from "@/components/layout/EditorialPage";
import { bugCases } from "./cases";
import styles from "./page.module.css";

type BugPageProps = { searchParams: Promise<IndexFilters & { evidencia?: string | string[] }> };

export async function generateMetadata({ searchParams }: BugPageProps): Promise<Metadata> {
  return {
    title: "Bugs e glitches de GTA VI | LITORÉA",
    description: "Arquivo editorial de bugs e glitches de GTA VI, com evidências, fontes, plataformas afetadas e histórico de correções.",
    robots: (await searchParams).evidencia ? { index: false, follow: true } : undefined,
  };
}

const dateFormat = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" });

export default async function BugsPage({ searchParams }: BugPageProps) {
  const latestCases = [...bugCases].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const revealed = (await searchParams).evidencia;

  return (
    <EditorialPage
      title="Bugs e correções"
      intro="Consulte ocorrências e correções com o contexto e a fonte de cada registro."
      section="descobertas"
      parent={{ title: "Descobertas", href: "/descobertas" }}
    >
        <EditorialIndex area="descobertas/bugs" filters={await searchParams} />
        <section aria-labelledby="latest-title">
          <h2 id="latest-title">Últimos registros</h2>
          {latestCases.length === 0 ? (
            <p className={styles.empty}>Ainda não há casos publicados. Os primeiros registros aparecerão aqui com capturas ou vídeos e suas fontes.</p>
          ) : (
            <ol className={styles.cases}>
              {latestCases.map((entry) => (
                <li key={entry.slug} id={entry.slug}>
                  <article className={styles.entry}>
                    <p className={styles.entryMeta}>
                      <span>{entry.kind}</span>
                      <time dateTime={entry.publishedAt}>{dateFormat.format(new Date(entry.publishedAt))}</time>
                      <span className={styles.verification} data-verification={entry.verification}>{entry.verification}</span>
                    </p>
                    <h3>{entry.title}</h3>
                    <p>{entry.summary}</p>
                    <dl className={styles.facts}>
                      <div><dt>Plataforma</dt><dd>{entry.platform}</dd></div>
                      <div><dt>Versão afetada</dt><dd>{entry.affectedVersion}</dd></div>
                      <div><dt>Correção</dt><dd>{entry.fixedIn ?? "Sem correção registrada"}</dd></div>
                    </dl>
                    <details className={styles.evidence} open={revealed === entry.slug || undefined}>
                      <summary>Ver evidências de {entry.title}</summary>
                      {entry.evidence.map((item, index) => (
                        item.kind === "patch-note" ? (
                          <div key={item.sourceUrl}><p>{item.description}</p><a href={item.sourceUrl}>{item.sourceName}</a></div>
                        ) : item.hasSpoilers && revealed !== entry.slug ? (
                          <form key={`spoiler-${index}`} action={`/descobertas/bugs#${entry.slug}`} method="get">
                            <button className="editorial-button" name="evidencia" value={entry.slug}>Revelar evidência com spoilers</button>
                          </form>
                        ) : <figure key={item.src}>
                          {item.kind === "video" ? (
                            <video controls preload="none" aria-label={item.description} src={item.src}>
                              <track kind="captions" src={item.captions} srcLang="pt-BR" label="Português" />
                            </video>
                          ) : (
                            <Image src={item.src} alt={item.description} width={item.width} height={item.height} sizes="(max-width: 768px) 100vw, 768px" />
                          )}
                          <figcaption>
                            {item.kind === "video" && <p>{item.description}</p>}
                            <a href={item.sourceUrl}>Fonte: {item.sourceName}</a>
                          </figcaption>
                        </figure>
                      ))}
                    </details>
                  </article>
                </li>
              ))}
            </ol>
          )}
        </section>
        <Link href="/patches/lancamento">Consultar atualização de lançamento</Link>
    </EditorialPage>
  );
}
