"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import pendantLamp from "../../../public/images/case-file/pendant-lamp.webp";
import lighthouseArtwork from "../../../public/images/case-file/lighthouse-evidence.webp";
import styles from "./CaseFileSection.module.css";

const ignitionDuration = 1120;
const dragThreshold = 10;

export function CaseFileSection() {
  const [phase, setPhase] = useState<"off" | "starting" | "on">("off");
  const [pullOffset, setPullOffset] = useState(0);
  const drag = useRef<{ pointerId: number; startY: number } | null>(null);

  useEffect(() => {
    if (phase !== "starting") return;
    const timer = window.setTimeout(() => setPhase("on"), ignitionDuration);
    return () => window.clearTimeout(timer);
  }, [phase]);

  function switchOn() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPhase((current) => current === "off" ? (reduceMotion ? "on" : "starting") : current);
  }

  function beginPull(event: PointerEvent<HTMLButtonElement>) {
    if (phase !== "off" || !event.isPrimary || event.button !== 0) return;
    drag.current = { pointerId: event.pointerId, startY: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function movePull(event: PointerEvent<HTMLButtonElement>) {
    const activeDrag = drag.current;
    if (activeDrag?.pointerId !== event.pointerId) return;
    setPullOffset(Math.max(0, Math.min(18, event.clientY - activeDrag.startY)));
  }

  function endPull(event: PointerEvent<HTMLButtonElement>) {
    const activeDrag = drag.current;
    if (activeDrag?.pointerId !== event.pointerId) return;
    const pulled = event.type === "pointerup" && event.clientY - activeDrag.startY >= dragThreshold;
    drag.current = null;
    setPullOffset(0);
    if (pulled) switchOn();
  }

  return (
    <section
      className={styles.section}
      data-light={phase}
      style={{ "--ignition-duration": `${ignitionDuration}ms` } as CSSProperties}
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
        aria-label={phase === "on" ? "Luz da investigação acesa" : "Acender luz da investigação"}
        aria-controls="case-file-investigation"
        aria-disabled={phase !== "off"}
        onClick={switchOn}
        onPointerDown={beginPull}
        onPointerMove={movePull}
        onPointerUp={endPull}
        onPointerCancel={endPull}
        onLostPointerCapture={endPull}
      >
        <span className={styles.pullMotion} style={{ transform: `translateY(${pullOffset}px)` }}>
          <span className={styles.cord} aria-hidden="true" />
          <span className={styles.pullHint} aria-hidden="true">
            {phase === "on" ? "Luz acesa" : "Puxe para revelar"}
          </span>
        </span>
      </button>

      <div className={styles.layout} id="case-file-investigation">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Case File <span>001</span></p>
          <h2 id="case-file-title" className={styles.title}>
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

        <button className={styles.action} type="button" disabled>
          Abrir investigação <span className="sr-only">(em breve)</span>
        </button>
      </div>
    </section>
  );
}
