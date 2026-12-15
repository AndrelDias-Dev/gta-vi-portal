"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import pendantLamp from "../../../public/images/case-file/pendant-lamp.webp";
import lighthouseArtwork from "../../../public/images/case-file/lighthouse-evidence.webp";
import styles from "./CaseFileSection.module.css";

export function CaseFileSection() {
  const [light, setLight] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLight(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      data-light={light ? "on" : "off"}
      aria-labelledby="case-file-title"
    >
      <div className={styles.light} aria-hidden="true" />
      <div className={styles.lamp} aria-hidden="true">
        <Image src={pendantLamp} alt="" sizes="(min-width: 768px) 304px, 48vw" />
      </div>
      <div className={styles.emitter} aria-hidden="true" />

      <button
        type="button"
        className={styles.pull}
        aria-pressed={light}
        aria-label={light ? "Apagar a luminária" : "Acender a luminária"}
        onClick={() => setLight(!light)}
      >
        <span className={styles.pullContent}>
          <span className={styles.cord} aria-hidden="true" />
          <span className={styles.pullHint}>Luz da mesa</span>
        </span>
      </button>

      <div className={styles.layout} id="case-file-investigation">
        <div className={styles.copy} data-home-reveal="atmospheric">
          <p className={styles.eyebrow}>Case File <span>001</span></p>
          <h2 id="case-file-title" className={`editorial-title ${styles.title}`}>
            O mistério<br /> do <span>farol</span>
          </h2>
          <p className={styles.description}>
            Sinais, teorias e um local que pode esconder mais do que parece em Leonida.
          </p>
        </div>

        <div className={styles.evidence}>
          <div className={styles.paper} aria-hidden="true" />
          <div className={styles.map} aria-hidden="true">
            <span>Leonida</span>
          </div>
          <figure className={styles.photograph}>
            <div className={styles.scene}>
              <Image
                src={lighthouseArtwork}
                alt="Arte provisória de um farol na costa de Leonida, sob um céu rosa e violeta"
                fill
                sizes="(min-width: 1440px) 630px, (min-width: 768px) 45vw, 85vw"
              />
            </div>
            <p className={styles.reference}>Registro visual provisório</p>
            <figcaption className={styles.stamp}>Em investigação</figcaption>
          </figure>
          <div className={styles.note} aria-hidden="true">?</div>
        </div>

        <Link className={styles.action} href="/descobertas/o-misterio-do-farol">Abrir investigação</Link>
      </div>
    </section>
  );
}
