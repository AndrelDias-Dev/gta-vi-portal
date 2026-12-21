import Link from "next/link";
import { cheatPath, cheats, type Cheat } from "@/data/editorial/cheats";
import styles from "./CheatLibrary.module.css";

export type CheatFilters = { revelar?: string; q?: string; plataforma?: string; efeito?: string; estado?: string };
const fold = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const buckets = [
  { key: "confirmados", title: "Confirmados oficialmente", note: "Nenhum comando nesta base tem confirmação oficial." },
  { key: "documentados", title: "Documentados por guia", note: "Sequência transcrita de fonte independente, sem teste local." },
  { key: "nao-verificados", title: "Não verificados", note: "Não há outro relato de comando individual nesta seleção." },
  { key: "indisponiveis", title: "Sem comando disponível", note: "Contexto de uso e consequências, sem sequência individual." },
] as const;
type Bucket = (typeof buckets)[number]["key"];
const bucketOf = (cheat: Cheat): Bucket => !cheat.comandosPorPlataforma.length ? "indisponiveis" : cheat.estadoDeConfirmacao === "oficial" ? "confirmados" : cheat.estadoDeConfirmacao === "documentado" ? "documentados" : "nao-verificados";

export function CheatLibrary({ filters }: { filters: CheatFilters }) {
  const revealed = filters.revelar === "1";
  const revealParams = new URLSearchParams({ revelar: "1" });
  for (const key of ["plataforma", "efeito", "estado"] as const) if (filters[key]) revealParams.set(key, filters[key]);
  const selected = cheats.filter((cheat) =>
    (!filters.plataforma || cheat.plataformas.some((platform) => platform === filters.plataforma)) &&
    (!filters.efeito || cheat.categoriaDeEfeito === filters.efeito) &&
    (!filters.estado || bucketOf(cheat) === filters.estado) &&
    (!filters.q || !revealed || fold(`${cheat.nome} ${cheat.efeito ?? ""}`).includes(fold(filters.q)))
  );
  return <div className={styles.library}>
    <section className={styles.alert} aria-label="Situação da biblioteca"><div><span className={styles.eyebrow}>SITUAÇÃO ATUAL / 19.12.2026</span><h2>Dois registros. Nenhum código confirmado oficialmente.</h2><p>Um registro contém uma sequência publicada por guia independente; o outro explica condições de uso. A base não inclui teste local nem lista oficial de comandos.</p></div><div className={styles.monitor}><strong>01</strong><span>sequência documentada<br />sem teste local</span></div></section>
    {!revealed ? <div className={styles.shield}><div><span className={styles.eyebrow}>SPOILER SHIELD / NÍVEL 1</span><h2>Nomes e efeitos estão protegidos</h2><p>Revele os registros para buscar por nome ou efeito e ler os comandos. A consulta às categorias e aos estados continua disponível.</p></div><Link href={`?${revealParams.toString()}#biblioteca`}>Revelar biblioteca</Link></div> : <p className={styles.revealed}>Spoilers de nível 1 visíveis. <Link href="/descobertas/cheats">Ocultar novamente</Link></p>}
    <form action="/descobertas/cheats" className={styles.filters} role="search" id="biblioteca"><input type="hidden" name="revelar" value={revealed ? "1" : "0"} /><label>Nome ou efeito<input type="search" name="q" defaultValue={revealed ? filters.q ?? "" : ""} placeholder={revealed ? "Ex.: dinheiro" : "Revele para buscar"} disabled={!revealed} maxLength={80} /></label><label>Plataforma<select name="plataforma" defaultValue={filters.plataforma ?? ""}><option value="">Todas</option><option value="PlayStation">PlayStation</option><option value="Xbox">Xbox</option></select></label><label>Categoria de efeito<select name="efeito" defaultValue={filters.efeito ?? ""}><option value="">Todas</option><option value="dinheiro">Dinheiro</option><option value="progresso">Progresso e condições</option></select></label><label>Estado<select name="estado" defaultValue={filters.estado ?? ""}><option value="">Todos</option>{buckets.map((item) => <option value={item.key} key={item.key}>{item.title}</option>)}</select></label><button type="submit">Aplicar filtros</button></form>
    <p className={styles.count} aria-live="polite">{selected.length} {selected.length === 1 ? "registro encontrado" : "registros encontrados"}</p>
    <div className={styles.sections}>{buckets.map((bucket) => { const items = selected.filter((cheat) => bucketOf(cheat) === bucket.key); return <section className={styles.bucket} key={bucket.key}><header><span>{String(items.length).padStart(2,"0")}</span><div><h2 className={styles.sectionTitle}>{bucket.title}</h2><p>{bucket.note}</p></div></header>{items.length > 0 && <div className={styles.rows}>{items.map((cheat) => <Link className={styles.row} href={cheatPath(cheat.id)} key={cheat.id}><span className={styles.rowType}>{cheat.comandosPorPlataforma.length ? "SEQUÊNCIA" : "PANORAMA"}</span><span className={styles.rowMain}><strong>{revealed ? cheat.nome : "Ficha protegida · nível 1"}</strong><small>{revealed ? cheat.efeito ?? cheat.descricao : "Revele a ficha para consultar o efeito."}</small></span><span className={styles.rowMeta}>{revealed ? cheat.plataformas.join(" · ") || "Plataforma não informada" : "Conteúdo protegido"}<br /><b>{cheat.estadoDeConfirmacao === "documentado" ? "Documentado, sem teste local" : cheat.estadoDeConfirmacao}</b></span><span className={styles.open} aria-hidden="true">Abrir</span></Link>)}</div>}</section>; })}</div>
    {!selected.length && <p className={styles.empty}>Nenhum registro corresponde aos filtros. Tente outra combinação.</p>}
    <p className={styles.bottomNote}>A sequência exibida no portal é uma transcrição do anexo editorial, não uma confirmação de funcionamento. Consulte os requisitos e as consequências antes de usar qualquer código.</p>
  </div>;
}
