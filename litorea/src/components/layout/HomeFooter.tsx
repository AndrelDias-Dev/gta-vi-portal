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
            <li><Link href="/personagens">Personagens</Link></li>
            <li><Link href="/locais">Locais</Link></li>
            <li><Link href="/historias">Missões e Histórias</Link></li>
            <li><Link href="/descobertas">Descobertas</Link></li>
          </ul>
        </nav>
        <nav aria-label="Portal" className={styles.navigation}>
          <h2>Portal</h2>
          <ul>
            <li><Link href="/atualizacoes">Novidades</Link></li>
            <li><Link href="/gameplay">Gameplay</Link></li>
            <li><Link href="/guias">Guias</Link></li>
            <li><Link href="/midia">Mídia</Link></li>
            <li><Link href="/buscar">Busca</Link></li>
          </ul>
        </nav>
        <nav aria-label="Institucional" className={styles.navigation}>
          <h2>Institucional</h2>
          <ul>
            <li><Link href="/sobre">Sobre o LITORÉA</Link></li>
            <li><Link href="/privacidade">Privacidade</Link></li>
            <li><Link href="/termos">Termos de uso</Link></li>
            <li><Link href="/direitos-autorais">Direitos autorais</Link></li>
            <li><Link href="/contato">Contato</Link></li>
          </ul>
        </nav>
        <p className={styles.legal} id="sobre-o-litorea">
          LITORÉA é um projeto de fã independente, sem afiliação ou endosso da Rockstar Games ou da Take-Two Interactive. Grand Theft Auto e suas marcas pertencem aos respectivos detentores.
        </p>
      </div>
    </footer>
  );
}
