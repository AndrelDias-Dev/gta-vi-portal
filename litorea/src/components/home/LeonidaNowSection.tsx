import Image from "next/image";
import Link from "next/link";
import { getEntry } from "@/data/portal";
import coastArtwork from "../../../public/images/leonida-now-coast.webp";
import cityPanel from "../../../public/images/editorial-panel-0.webp";
import wetlandsPanel from "../../../public/images/editorial-panel-1.webp";
import styles from "./LeonidaNowSection.module.css";
import motion from "../motion/AmbientMotion.module.css";

export function LeonidaNowSection() {
  const featuredStory = getEntry("/atualizacoes/notas-de-lancamento");
  const coast = getEntry("/locais/vice-city");
  const wetlands = getEntry("/locais/grassrivers");
  const supportingStories = [
    { story: coast, tone: "coast", artwork: cityPanel, imageDescription: "Ilustração de um cais e da cidade ao pôr do sol." },
    { story: wetlands, tone: "wetlands", artwork: wetlandsPanel, imageDescription: "Ilustração de uma embarcação atravessando os pântanos de Leonida." },
  ] as const;

  return (
    <section className={styles.section} aria-labelledby="leonida-now-title">
      <div className={styles.container}>
        <header className={styles.heading} data-home-reveal="editorial">
          <div>
            <h2 id="leonida-now-title" className={`editorial-title ${styles.title}`}>
              Agora em <span className={styles.accent}>Leonida</span>
            </h2>
            <p className={styles.intro}>
              As principais novidades, descobertas e movimentações do universo de GTA VI.
            </p>
          </div>
          <Link className={styles.allNews} href="/atualizacoes">Ver todas as novidades</Link>
        </header>

        <div className={styles.stories} data-home-reveal="editorial">
          {featuredStory && <article className={`${styles.story} ${styles.featured} ${motion.scene}`} data-ambient-scene>
            <Image className={`${styles.visual} ${motion.artwork}`} src={coastArtwork} alt="Ilustração editorial de uma avenida costeira de Leonida ao pôr do sol." fill sizes="(min-width: 768px) 60vw, 100vw" />
            <p className={styles.category}>{featuredStory.status}</p>
            <div className={styles.copy}>
              <h3>{featuredStory.title}</h3>
              <p>{featuredStory.summary}</p>
              <Link className={styles.read} href={featuredStory.path}>Ler matéria</Link>
            </div>
          </article>}

          {supportingStories.map(({ story, tone, artwork, imageDescription }) => story && (
            <article key={story.path} className={`${styles.story} ${styles[tone]}`}>
              <Image className={styles.visual} src={artwork} alt={imageDescription} fill sizes="(min-width: 768px) 35vw, 100vw" />
              <p className={styles.category}>Local</p>
              <div className={styles.copy}>
                <h3><Link href={story.path}>{story.title}</Link></h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
