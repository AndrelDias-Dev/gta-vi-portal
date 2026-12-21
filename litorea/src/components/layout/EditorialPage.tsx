import type { ReactNode } from "react";
import Link from "next/link";
import { Header } from "./Header";
import { HomeFooter } from "./HomeFooter";
import styles from "./EditorialPage.module.css";

export function EditorialPage({ title, intro, children, section, parent }: {
  title: string;
  intro: string;
  children: ReactNode;
  section?: string;
  parent?: { title: string; href: string };
}) {
  return (
    <div className={styles.page}>
      <Header activePage={section ?? "editorial"} />
      <main id="conteudo" tabIndex={-1} className={styles.inner}>
        <header className={styles.intro}>
          <nav className={styles.breadcrumbs} aria-label="Caminho da página">
            <Link href="/">Início</Link>
            {parent && <><span aria-hidden="true">/</span><Link href={parent.href}>{parent.title}</Link></>}
            <span aria-hidden="true">/</span><span aria-current="page">{title}</span>
          </nav>
          <h1 className="editorial-title">{title}</h1>
          <p>{intro}</p>
        </header>
        <div className={styles.content}>{children}</div>
      </main>
      <HomeFooter />
    </div>
  );
}
