import Image from "next/image";
import Link from "next/link";
import territoriesArtwork from "../../../public/images/territories/territories-map-artwork.png";
import styles from "./LeonidaTerritoriesSection.module.css";

const territories = [
  { id: "wetlands", name: "Pântanos", href: "/locais/grassrivers" },
  { id: "ports", name: "Portos & Estradas", href: "/locais/port-gellhorn" },
  { id: "viceCity", name: "Vice City", href: "/locais/vice-city" },
  { id: "keys", name: "Costa & Keys", href: "/locais/leonida-keys" },
] as const;

export function LeonidaTerritoriesSection() {
  return (
    <section className={styles.section} aria-labelledby="leonida-territories-title">
      <div className={styles.container}>
        <header className={styles.heading}>
          <h2 id="leonida-territories-title" className="editorial-title">
            Territórios de <span>Leonida</span>
          </h2>
          <p>Praias, pântanos, estradas e cidades que moldam o universo de GTA VI.</p>
        </header>

        <div className={styles.map}>
          <div className={styles.camera}>
            <Image
              src={territoriesArtwork}
              alt="Mapa ilustrativo de Leonida, com litoral, ilhas e quatro pontos destacados."
              fill
              sizes="(min-width: 1760px) 1760px, (min-width: 768px) 100vw, 134vw"
            />
          </div>

          <ul className={styles.labels} aria-label="Regiões de Leonida" role="list">
            {territories.map((territory) => (
              <li className={`${styles.label} ${styles[territory.id]}`} key={territory.id}>
                <Link href={territory.href}>{territory.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.actions}>
          <Link className={styles.cta} href="/mapa">Explorar territórios</Link>
        </div>
      </div>
    </section>
  );
}
