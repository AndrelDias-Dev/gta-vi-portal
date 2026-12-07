import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { bugCases } from "./cases";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Bugs e glitches de GTA VI | LITORÉA",
  description: "Arquivo editorial de bugs e glitches de GTA VI, com evidências, fontes, plataformas afetadas e histórico de correções.",
};

const dateFormat = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" });

export default function BugsPage() {
  const latestCases = [...bugCases].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <div className={styles.page}>
      <Header activePage="discoveries" />
      <main>
        <section className={styles.cover} aria-labelledby="bugs-title">
          <Image src="/images/discoveries/bugs-cover.webp" alt="" fill sizes="100vw" preload className={styles.artwork} />
          <div className={`${styles.container} ${styles.intro}`}>
            <nav aria-label="Caminho da página" className={styles.breadcrumb}>
              <Link href="/">Início</Link><span aria-hidden="true">/</span><span aria-current="page">Descobertas</span>
            </nav>
            <h1 id="bugs-title" className={styles.title}>Bugs e <em>glitches</em></h1>
            <p>O que acontece quando GTA VI sai do script? Confira relatos, capturas e vídeos com a origem de cada registro.</p>
          </div>
        </section>

        <section className={`${styles.container} ${styles.archive}`} aria-labelledby="latest-title">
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
                    <details className={styles.evidence}>
                      <summary>Ver evidências de {entry.title}</summary>
                      {entry.evidence.map((item) => (
                        <figure key={item.src}>
                          {item.hasSpoilers ? (
                            <a href={item.src}>Abrir evidência com spoilers ({item.kind === "video" ? "vídeo" : "captura"})</a>
                          ) : item.kind === "video" ? (
                            <video controls preload="none" aria-label={item.description} src={item.src}>
                              <track kind="captions" src={item.captions} srcLang="pt-BR" label="Português" />
                            </video>
                          ) : (
                            <Image src={item.src} alt={item.description} width={item.width} height={item.height} sizes="(max-width: 768px) 100vw, 768px" />
                          )}
                          <figcaption>
                            {!item.hasSpoilers && item.kind === "video" && <p>{item.description}</p>}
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
      </main>
      <footer className={`${styles.container} ${styles.footer}`}>
        <Link href="/">LITORÉA</Link>
        <p>Portal editorial independente sobre GTA VI.</p>
      </footer>
    </div>
  );
}
