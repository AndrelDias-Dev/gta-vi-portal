import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "./Header";
import styles from "./HomeFooter.module.css";

export function HomeFooter() {
  return (
    <footer className={styles.footer}>
      <Image src="/images/missions/footer-coast.webp" alt="" fill sizes="100vw" className={styles.backdrop} />
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Wordmark href="#inicio" />
          <p>Explore Leonida além da superfície.</p>
        </div>
        <nav aria-label="Explorar" className={styles.navigation}>
          <h2>Explorar</h2>
          <ul>
            <li><a href="#featured-characters-title">Personagens</a></li>
            <li><a href="#leonida-territories-title">Locais</a></li>
            <li><a href="#missoes-e-historias">Missões e Histórias</a></li>
            <li><Link href="/descobertas/bugs">Descobertas</Link></li>
          </ul>
        </nav>
        <nav aria-label="Portal" className={styles.navigation}>
          <h2>Portal</h2>
          <ul>
            <li><a href="#leonida-now-title">Novidades</a></li>
            <li><a href="#universe-title">Explore o Universo</a></li>
          </ul>
        </nav>
        <nav aria-label="Institucional" className={styles.navigation}>
          <h2>Institucional</h2>
          <ul><li><a href="#sobre-o-litorea">Sobre o LITORÉA</a></li></ul>
        </nav>
        <p className={styles.legal} id="sobre-o-litorea">
          LITORÉA é um projeto de fã independente, sem afiliação ou endosso da Rockstar Games ou da Take-Two Interactive. Grand Theft Auto e suas marcas pertencem aos respectivos detentores.
        </p>
      </div>
    </footer>
  );
}
