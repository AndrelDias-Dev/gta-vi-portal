import styles from "./Header.module.css";

const sections = ["Personagens", "Lugares", "Descobertas", "Análises"];

function NavigationItems() {
  return (
    <>
      <li><a href="#inicio" aria-current="page" className={styles.current}>Início</a></li>
      {sections.map((section) => <li key={section}><span>{section}</span></li>)}
    </>
  );
}

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.identity}>
          <a href="#inicio" aria-label="LITORÉA, início" className={styles.wordmark}>
            <span aria-hidden="true">LIT<span className={styles.sun} />RÉA</span>
          </a>
          <p className={styles.tagline}>O universo de GTA VI<br />em profundidade</p>
        </div>
        <nav className={styles.desktopNav} aria-label="Navegação principal">
          <ul><NavigationItems /></ul>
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
              <NavigationItems />
              <li><span>Busca</span></li>
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
