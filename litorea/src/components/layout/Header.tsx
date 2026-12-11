import Link from "next/link";
import styles from "./Header.module.css";

const sections = [
  ["personagens", "Personagens"],
  ["locais", "Locais"],
  ["historias", "Histórias"],
  ["descobertas", "Descobertas"],
] as const;

function NavigationItems({ activePage }: { activePage: string }) {
  const isHome = activePage === "home";

  return (
    <>
      <li><Link href={isHome ? "#inicio" : "/"} aria-current={isHome ? "page" : undefined} className={isHome ? styles.current : undefined}>Início</Link></li>
      {sections.map(([path, label]) => (
        <li key={path}><Link href={`/${path}`} className={activePage === path ? styles.current : undefined}>{label}</Link></li>
      ))}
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

export function Header({ activePage = "home" }: { activePage?: string }) {
  return (
    <header className={styles.header}>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className={styles.inner}>
        <div className={styles.identity}>
          <Wordmark href={activePage === "home" ? "#inicio" : "/"} />
          <p className={styles.tagline}>O universo de GTA VI<br />em profundidade</p>
        </div>
        <nav className={styles.desktopNav} aria-label="Navegação principal">
          <ul><NavigationItems activePage={activePage} /></ul>
        </nav>
        <div className={styles.controls}>
          <Link href="/buscar" aria-label="Busca" className={styles.search}>
            <span aria-hidden="true" />
          </Link>
          <Link href="/atualizacoes" className={styles.news}>Novidades</Link>
        </div>
        <details className={styles.menu}>
          <summary>Menu</summary>
          <nav aria-label="Navegação principal">
            <ul>
              <NavigationItems activePage={activePage} />
              <li><Link href="/buscar">Busca</Link></li>
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
