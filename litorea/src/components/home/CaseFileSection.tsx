"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import pendantLamp from "../../../public/images/case-file/pendant-lamp.webp";
import lighthouseArtwork from "../../../public/images/case-file/lighthouse-evidence.webp";
import styles from "./CaseFileSection.module.css";

export function CaseFileSection() {
  const [light, setLight] = useState(true);

  return (
    <section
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
        onClick={() => setLight(!light)}
      >
        <span className={styles.pullContent}>
          <span className={styles.cord} aria-hidden="true" />
          <span className={styles.pullHint}>Luz da mesa</span>
        </span>
      </button>

      <div className={styles.layout} id="case-file-investigation">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Dossiês <span>editoriais</span></p>
          <h2 id="case-file-title" className={`editorial-title ${styles.title}`}>
            Histórias<br /> sob <span>investigação</span>
          </h2>
          <p className={styles.description}>
            Descobertas de Leonida acompanhadas com fontes e grau de confirmação.
          </p>
        </div>

        <Link className={styles.evidence} href="/descobertas/misterios" aria-label="Explorar dossiês de descobertas">
          <div className={styles.paper} aria-hidden="true" />
          <div className={styles.map} aria-hidden="true">
            <span>Leonida</span>
          </div>
          <figure className={styles.photograph}>
            <div className={styles.scene}>
              <Image
                src={lighthouseArtwork}
                alt="Ilustração editorial de um farol em uma costa fictícia"
                fill
                sizes="(min-width: 1440px) 630px, (min-width: 768px) 45vw, 85vw"
              />
            </div>
            <p className={styles.reference}>Ilustração editorial</p>
            <figcaption className={styles.stamp}>Em investigação</figcaption>
          </figure>
          <div className={styles.note} aria-hidden="true">?</div>
        </Link>

        <Link className={styles.action} href="/descobertas/misterios">Explorar descobertas</Link>
      </div>
    </section>
  );
}
