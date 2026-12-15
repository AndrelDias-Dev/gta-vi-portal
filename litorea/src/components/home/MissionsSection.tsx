import Image from "next/image";
import Link from "next/link";
import styles from "./MissionsSection.module.css";
import motion from "../motion/AmbientMotion.module.css";

const panels = [
  { title: "Missões principais", description: "A linha central da história.", href: "/missoes#principais", art: "main" },
  { title: "Missões secundárias", description: "Atividades, favores e negócios paralelos.", href: "/missoes#secundarias", art: "side" },
  { title: "Eventos da história", description: "Acontecimentos, conexões e consequências.", href: "/historias", art: "events" },
];

export function MissionsSection() {
  return (
    <section id="missoes-e-historias" className={`${styles.scene} ${motion.scene}`} data-ambient-scene aria-labelledby="missions-heading">
      <Image src="/images/missions/scene.webp" className={`cinematic-media ${styles.backdrop} ${motion.artwork}`} alt="" fill sizes="100vw" quality={80} />
      <div className={styles.inner}>
        <h2 id="missions-heading" className={`editorial-title ${styles.title}`} data-home-reveal="atmospheric">Missões e <span>histórias</span></h2>
        <p className={styles.intro}>Acompanhe as missões principais, secundárias e os acontecimentos que movem Leonida.</p>
        <ul className={styles.panels} role="list">
          {panels.map((panel) => (
            <li key={panel.art}>
              <Link href={panel.href} className={styles.panel}>
                <Image src={`/images/missions/${panel.art}.webp`} alt="" fill sizes="(min-width: 64rem) 32vw, (min-width: 48rem) 33vw, 94vw" />
                <div className={styles.panelCopy}>
                  <h3>{panel.title}</h3>
                  <p>{panel.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/missoes" className={styles.cta}>Explorar missões</Link>
      </div>
    </section>
  );
}
