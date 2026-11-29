import styles from "./CaseFileSection.module.css";

export function CaseFileSection() {
  return (
    <section className={styles.section} aria-labelledby="case-file-title">
      <div className={styles.light} aria-hidden="true" />
      <div className={styles.lamp} aria-hidden="true" />

      <div className={styles.layout}>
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
          <div className={styles.map} aria-hidden="true">
            <span>Leonida</span>
          </div>
          <figure className={styles.photograph}>
            <div
              className={styles.scene}
              role="img"
              aria-label="Ilustração provisória de um farol na costa ao anoitecer"
            >
              <span className={styles.lighthouse} />
            </div>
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
