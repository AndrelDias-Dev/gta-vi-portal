import Link from "next/link";
import styles from "./ExploreUniverseSection.module.css";

const universeAreas = [
  {
    key: "characters",
    href: "/personagens",
    category: "Personagens",
    title: "Jason, Lucia e outros nomes da história",
    description: "Conheça os protagonistas, aliados e figuras que movimentam Leonida.",
  },
  {
    key: "places",
    href: "/locais",
    category: "Locais",
    title: "De Vice City às novas regiões de Leonida",
    description: "Cidades, praias e pântanos para explorar.",
  },
  {
    key: "missions",
    href: "/missoes",
    category: "Missões",
    title: "O que esperar das missões de GTA VI",
    description: "História, atividades e os possíveis desafios do jogo.",
  },
  {
    key: "discoveries",
    href: "/descobertas",
    category: "Descobertas",
    title: "Easter eggs, mistérios e segredos de Leonida",
    description: "Teorias, referências e detalhes que convidam a investigar.",
  },
  {
    key: "vehicles",
    href: "/veiculos",
    category: "Veículos",
    title: "Carros, motos e outras formas de explorar",
    description: "Conheça os tipos de transporte que aparecem no universo do jogo.",
  },
] as const;

export function ExploreUniverseSection() {
  return (
    <section className={styles.section} aria-labelledby="universe-title">
      <div className={styles.container}>
        <header className={styles.heading}>
          <h2 id="universe-title" className={`editorial-title ${styles.title}`} tabIndex={-1}>
            Explore o <span>universo</span>
          </h2>
          <p>
            Personagens, locais, missões, segredos e tudo que envolve o mundo de GTA VI.
          </p>
        </header>

        <ul className={styles.areas} role="list">
          {universeAreas.map((area) => (
            <li className={`${styles.area} ${styles[area.key]}`} key={area.key}>
              <h3 className={styles.category}><Link href={area.href}>{area.category}</Link></h3>
              <p className={styles.headline}>{area.title}</p>
              <p className={styles.context}>{area.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
