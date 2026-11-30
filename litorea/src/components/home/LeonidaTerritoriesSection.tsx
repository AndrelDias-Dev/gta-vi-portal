import styles from "./LeonidaTerritoriesSection.module.css";

const territories = [
  { id: "wetlands", name: "Pântanos" },
  { id: "ports", name: "Portos & Estradas" },
  { id: "viceCity", name: "Vice City" },
  { id: "keys", name: "Costa & Keys" },
] as const;

export function LeonidaTerritoriesSection() {
  return (
    <section className={styles.section} aria-labelledby="leonida-territories-title">
      <div className={styles.container}>
        <header className={styles.heading}>
          <h2 id="leonida-territories-title">
            Territórios de <span>Leonida</span>
          </h2>
          <p>Praias, pântanos, estradas e cidades que moldam o universo de GTA VI.</p>
        </header>

        <figure className={styles.map}>
          <div className={styles.camera}>
            <svg className={styles.artwork} viewBox="0 0 640 560" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="territories-land" x1="120" y1="74" x2="453" y2="503" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#5e2850" />
                  <stop offset=".5" stopColor="#392a48" />
                  <stop offset="1" stopColor="#813c57" />
                </linearGradient>
                <linearGradient id="territories-coast" x1="148" y1="107" x2="491" y2="504" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#ab4e85" />
                  <stop offset=".65" stopColor="#ea678e" />
                  <stop offset="1" stopColor="#f99472" />
                </linearGradient>
                <linearGradient id="territories-route" x1="228" y1="220" x2="490" y2="477" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#dd7496" />
                  <stop offset="1" stopColor="#ffb568" />
                </linearGradient>
              </defs>

              <g className={styles.water} stroke="#4f78905c">
                <path d="M43 141C150 53 215 62 263 39s153-26 223 26 78 131 46 200-2 116 55 169" />
                <path d="M24 188C92 105 147 92 233 63s181-42 251 7 85 120 58 198-13 134 48 187" />
                <path d="M19 236c49-76 88-113 162-142s198-76 288-32 111 124 85 211-14 130 43 201" />
                <path d="M50 359c29 55 102 92 163 105s113 33 131 65m-280-151c36 51 98 79 150 91s108 33 120 63" />
                <path d="M551 327c18 39 14 61 39 90m-23-117c11 26 8 66 28 86m-8-131c-8 42 4 90 21 115" />
                <path d="M342 535c79-21 151 11 223-9m-194 19c83-9 142 10 218-23" />
              </g>

              <g className={styles.land} fill="url(#territories-land)" stroke="url(#territories-coast)" strokeWidth="2">
                <path d="M148 123l21-12 15-23 26-9 10-24 38 7 23-9 41 14 31-9 33 10 17 18 31 8 20 24-6 24 26 31-6 28 15 26-9 27-20 4-7 24-26 19-9 32-24 25-3 28-17 10-7 23-28 12-13-19-31-12-24 1-19-22-29-12-2-24-26-13-9-25-23-8-8-30-28-9-10-29 17-21-16-22 14-27-2-25z" />
                <path d="M390 410l20-7 15 11-7 17-20 4-13-10zM425 436l29-4 12 13-12 16-25-3-9-13zM463 465l26-5 18 12-9 15-24 1-14-13zM507 492l23-8 17 11-6 13-23 5zM552 517l16-5 10 10-12 9-12-3z" />
              </g>

              <g className={styles.relief} stroke="#de91a477">
                <path d="M164 170c34-44 56-46 91-40s66 1 92-15 60-8 86 10m-276 62c36-35 65-49 102-42s73-2 101-16 49-10 70 1m-287 77c39-34 71-51 116-46s73-2 106-17 55-8 76 7" />
                <path d="M169 237c35-29 57-37 89-32s70 3 101-18 54-15 83-6m-266 71c31-22 60-30 85-24s64 2 100-19 56-14 81-12m-248 72c29-14 49-23 80-17s59-3 86-22 58-22 90-16" />
                <path d="M225 314c18-10 35-6 64-2s55-3 81-28m-135 46c20-4 44 2 65 0s46-10 65-29m-98 43c26 11 51 1 89-24m-74 40c25 12 50 6 76-14m-62 34c24 7 41 4 60-12" />
              </g>

              <g className={styles.route} stroke="url(#territories-route)" strokeLinecap="round">
                <path d="M231 224c38 16 89 12 111 43s-51 51-48 85 35 42 74 36 60-28 58-53-12-61 14-85m-72 138c11 30 31 48 61 54s34 17 57 31" strokeWidth="3" />
                <path d="M65 204h65l101 20m-180 155h120l123-27m146-102 72-91h57m-83 314 38-65h65" strokeWidth="1.5" strokeDasharray="3 6" opacity=".8" />
              </g>

              <g className={styles.points} fill="#fc9d89" stroke="#fff0e6" strokeWidth="2">
                <circle cx="231" cy="224" r="6" />
                <circle cx="294" cy="352" r="6" />
                <circle cx="440" cy="250" r="6" />
                <circle cx="486" cy="473" r="6" />
              </g>
            </svg>
            <ul className={styles.labels} aria-label="Regiões de Leonida" role="list">
              {territories.map((territory) => (
                <li className={`${styles.label} ${styles[territory.id]}`} key={territory.id}>
                  {territory.name}
                </li>
              ))}
            </ul>
          </div>
          <figcaption className={styles.caption}>Mapa ilustrativo de Leonida</figcaption>
        </figure>

        <div className={styles.actions}>
          <button className={styles.cta} type="button" disabled>
            Explorar territórios <span className="sr-only">(em breve)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
