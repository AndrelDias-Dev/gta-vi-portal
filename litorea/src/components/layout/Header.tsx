import Link from "next/link";
import styles from "./Header.module.css";

type ActivePage = "home" | "discoveries" | "editorial";

function NavigationItems({ activePage }: { activePage: ActivePage }) {
  const isHome = activePage === "home";

  return (
    <>
      <li><Link href={isHome ? "#inicio" : "/"} aria-current={isHome ? "page" : undefined} className={isHome ? styles.current : undefined}>Início</Link></li>
      <li><span>Personagens</span></li>
      <li><span>Lugares</span></li>
      <li><Link href="/descobertas/bugs" aria-current={activePage === "discoveries" ? "page" : undefined} className={activePage === "discoveries" ? styles.current : undefined}>Descobertas</Link></li>
      <li><span>Análises</span></li>
    </>
  );
}

export function Wordmark({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} aria-label="LITORÉA, início" className={styles.wordmark}>
      <span aria-hidden="true">LIT<span className={styles.sun} />RÉA</span>
    </Link>
  );
}

export function Header({ activePage = "home" }: { activePage?: ActivePage }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.identity}>
          <Wordmark href={activePage === "home" ? "#inicio" : "/"} />
          <p className={styles.tagline}>O universo de GTA VI<br />em profundidade</p>
        </div>
        <nav className={styles.desktopNav} aria-label="Navegação principal">
          <ul><NavigationItems activePage={activePage} /></ul>
        </nav>
        <div className={styles.controls}>
          <button type="button" disabled aria-label="Busca" className={styles.search}>
            <span aria-hidden="true" />
          </button>
          <button type="button" disabled className={styles.news}>
            <span aria-hidden="true">✉︎</span> Novidades
          </button>
        </div>
        <details className={styles.menu}>
          <summary>Menu</summary>
          <nav aria-label="Navegação principal">
            <ul>
              <NavigationItems activePage={activePage} />
              <li><span>Busca</span></li>
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
