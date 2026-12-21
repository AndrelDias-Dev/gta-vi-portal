import Link from "next/link";
import { areas, entries } from "@/data/portal";
import { categories } from "@/components/editorial/EditorialIndex";
import styles from "./EditorialGateway.module.css";
export function EditorialGateway() {
  return <section className={styles.gateway} aria-labelledby="editorial-gateway-title"><div className={styles.inner}>
    <span>ACERVO EDITORIAL</span><h2 id="editorial-gateway-title">Explore Leonida por assunto</h2>
    <p>Fichas com fontes, relações e contexto. Escolha uma área para começar.</p>
    <div className={styles.grid}>{categories.map((area) => {
      const count = entries.filter((entry) => entry.area === area).length;
      return <Link href={`/${area}`} key={area}><strong>{areas[area]?.title ?? area}</strong><small>{count} {count === 1 ? "ficha" : "fichas"}</small><span aria-hidden="true">→</span></Link>;
    })}</div><Link className={styles.search} href="/buscar">Buscar em todo o acervo →</Link>
  </div></section>;
}
