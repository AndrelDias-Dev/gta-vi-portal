import Link from "next/link";
import Image from "next/image";
import territoryMap from "../../../public/images/territories/territories-map-artwork.png";
import { areas, editorial, entries, getEntry, publicVideos, publicVisuals, type Entry } from "@/data/portal";
import { recordById, type EditorialRecord } from "@/data/editorial/catalog";
import { prioritySet } from "@/data/editorial/priority";
import { safeSummary, safeTitle } from "./EditorialIndex";
import styles from "./EditorialArticle.module.css";

const typeNames: Record<string,string> = { personagem: "Perfil", regiao: "Território", missao: "Missão", narrativa: "História", mecanica: "Sistema", atividade: "Atividade", veiculo: "Veículo", equipamento: "Equipamento", bug: "Ocorrência", descoberta: "Investigação", colecionavel: "Coleção", guia: "Guia", noticia: "Atualização", cheat: "Código" };
const stateNames: Record<string,string> = { oficial: "Apresentação oficial", documentado: "Documentado em fonte consultada", "corrigido-segundo-rockstar": "Correção comunicada pela Rockstar", "relato-comunitario": "Relato comunitário" };
const descriptions: Record<string,string> = { personagem: "Biografia e relações", regiao: "Geografia e contexto", missao: "Contexto e acontecimentos", narrativa: "Panorama da história", mecanica: "Funcionamento documentado", atividade: "Como a atividade aparece", veiculo: "Identificação e contexto", equipamento: "Uso e disponibilidade", bug: "Sintoma e situação", descoberta: "Evidência e limites", colecionavel: "Coleção e progresso", guia: "Objetivo e referências", noticia: "Registro datado", cheat: "Código e condições" };
const notes: Record<string,string> = { personagem: "Os vínculos abaixo seguem as relações registradas nesta base.", regiao: "Os pontos associados dependem das fontes citadas em cada ficha.", missao: "Objetivos e desfechos aparecem somente quando documentados.", narrativa: "A narrativa é apresentada conforme o material consultado.", mecanica: "Condições de uso podem depender da versão do jogo.", atividade: "Consulte a fonte para condições de acesso e localização.", veiculo: "Detalhes de modelo e disponibilidade dependem da fonte.", equipamento: "Requisitos de obtenção só aparecem quando documentados.", bug: "A correção comunicada não equivale a reprodução independente.", descoberta: "Relatos comunitários exigem verificação antes de serem tratados como fato.", colecionavel: "O catálogo distingue requisitos conhecidos da coleção completa.", guia: "Use a versão e a data da fonte para conferir instruções.", noticia: "Este é um registro datado, sujeito a atualizações posteriores.", cheat: "Uma fonte independente não confirma o funcionamento em todas as versões." };
const paragraphs = (record: EditorialRecord) => record.corpo.split(/\n\s*\n/).filter(Boolean);
function RichParagraph({ value }: { value: string }) {
  const match = value.match(/^\*\*(.+?)\*\*\s*([\s\S]*)$/);
  return <p>{match ? <><strong>{match[1]}</strong> {match[2]}</> : value}</p>;
}
function SourcePanel({ record }: { record: EditorialRecord }) {
  return <section className={styles.sources} id="fontes" aria-labelledby="sources-heading"><span className={styles.eyebrow}>REFERÊNCIAS</span><h2 id="sources-heading">Fontes consultadas</h2><p>As afirmações desta ficha seguem as fontes abaixo. Consulte a publicação de origem para detalhes e atualizações.</p><ol>{record.fontes.map((id) => { const source = editorial.fontes[id]; return <li key={id}><span>{id} / {source.tipo}</span><a href={source.url}>{source.titulo}</a></li>; })}</ol><p className={styles.date}>Consulta registrada em {record.consultado_em}{record.versao ? ` · Versão ${record.versao}` : ""}.</p></section>;
}
function MediaPanel({ record }: { record: EditorialRecord }) {
  const media = record.midias.flatMap((id) => {
    const visual = publicVisuals.find((item) => item.id === id);
    const video = publicVideos.find((item) => item.id === id && item.spoiler <= record.spoiler);
    return visual ? [{ id, title: visual.titulo, url: visual.url_pagina, detail: `${visual.credito} · Reprodução ${visual.licenca_reutilizacao}. Consulte na origem.` }] : video ? [{ id, title: video.titulo, url: video.url, detail: `Canal ${video.canal} · ${video.estado} · Spoiler ${video.spoiler}. ${video.direitos} Assista na origem.` }] : [];
  });
  return <section className={styles.media} id="midia"><span className={styles.eyebrow}>IMAGEM E VÍDEO</span><h2>Referências visuais</h2>{media.length ? <ul>{media.map((item) => <li key={item.id}><a href={item.url}>{item.title}</a><p>{item.detail}</p></li>)}</ul> : <p>Esta ficha não possui mídia com uso verificado. O conteúdo permanece disponível em texto.</p>}</section>;
}
function Relations({ entry }: { entry: Entry }) {
  const related = entry.related?.flatMap((path) => { const target = getEntry(path); return target ? [target] : []; }) ?? [];
  return <section className={styles.relations} id="relacoes"><span className={styles.eyebrow}>CONTINUE EXPLORANDO</span><h2>Conexões documentadas</h2>{related.length ? <ul>{related.map((target) => <li key={target.path}><Link href={target.path}><small>{target.area.replaceAll("/", " / ")}</small><strong>{safeTitle(target)}</strong><span>{safeSummary(target)}</span></Link></li>)}</ul> : <p>Não há relações verificadas nesta base para esta ficha.</p>}</section>;
}
const relationHeadings: Record<string,string> = { personagem: "Pessoas e caminhos", regiao: "No entorno deste território", missao: "Elenco e cenário", narrativa: "Tramas e personagens" };
function ContextMap({ entry, category }: { entry: Entry; category: string }) {
  const related = entry.related?.flatMap((path) => { const target = getEntry(path); return target ? [target] : []; }) ?? [];
  if (!related.length) return null;
  const grouped = Object.groupBy(related, (target) => target.area);
  return <section className={styles.contextMap} aria-label="Conexões por assunto"><span className={styles.eyebrow}>MAPA DE RELAÇÕES</span><h2>{relationHeadings[category]}</h2><div>{Object.entries(grouped).map(([area, targets]) => <div key={area}><h3>{areas[area]?.title ?? area}</h3><ul>{targets?.map((target) => <li key={target.path}><Link href={target.path}>{safeTitle(target)}</Link></li>)}</ul></div>)}</div></section>;
}
function SectionText({ record, title }: { record: EditorialRecord; title: string }) {
  return <section className={styles.text} id="texto"><span className={styles.eyebrow}>LEITURA / {typeNames[record.tipo]?.toUpperCase()}</span><h2>{title}</h2>{paragraphs(record).map((item, index) => <div className={`${styles.paragraph} ${index === 0 ? styles.lead : ""}`} key={index}><span>{String(index+1).padStart(2,"0")}</span><RichParagraph value={item} /></div>)}</section>;
}
function SpoilerGate({ record, revealed, children }: { record: EditorialRecord; revealed: boolean; children: React.ReactNode }) {
  if (record.spoiler === 0 || revealed) return <>{children}</>;
  return <section className={styles.gate} id="revelar"><span className={styles.eyebrow}>SPOILER SHIELD / NÍVEL {record.spoiler}</span><h2>O conteúdo desta ficha está protegido</h2><p>Nome, descrição, relações e referências específicas ficam ocultos até você decidir continuar.</p><form method="get" action="#texto"><button name="revelar" value="1">Revelar conteúdo</button></form></section>;
}
function BugDetails({ record }: { record: EditorialRecord }) {
  const bug = record.bug;
  return <section className={styles.bug} aria-labelledby="bug-heading"><span className={styles.eyebrow}>FICHA DE OCORRÊNCIA</span><h2 id="bug-heading">Situação da correção</h2><dl><div><dt>Plataformas</dt><dd>{bug?.plataformas?.join(", ") || "Não especificadas"}</dd></div><div><dt>Versão afetada</dt><dd>{bug?.versao_afetada ?? "Não especificada"}</dd></div><div><dt>Versão corretiva</dt><dd>{bug?.versao_corretiva ?? "Não especificada"}</dd></div><div><dt>Reprodução independente</dt><dd>{bug?.reproducao_independente ? "Registrada" : "Não registrada nesta base"}</dd></div></dl>{bug?.data_nota && <p>Nota datada de <time dateTime={bug.data_nota}>{bug.data_nota}</time>.</p>}{bug?.solucao_temporaria_confirmada && <p>Alternativa documentada: {bug.solucao_temporaria_confirmada}</p>}</section>;
}
function RegionArt() { return <figure className={styles.regionArt}><Image src={territoryMap} alt="" sizes="(max-width: 700px) 100vw, 50vw" /><figcaption>Mapa ilustrativo de Leonida. Representação editorial, sem posição exata desta região.</figcaption></figure>; }

export function EditorialArticle({ entry, revealed }: { entry: Entry; revealed: boolean }) {
  const record = entry.editorialId && recordById.get(entry.editorialId);
  if (!record) return null;
  const priority = prioritySet.has(record.id);
  const category = record.tipo;
  const canShow = record.spoiler === 0 || revealed;
  const title = category === "personagem" ? "Biografia e contexto" : category === "regiao" ? "O território nas fontes" : category === "guia" ? "Objetivo, requisitos e observações" : category === "bug" ? "Sintoma, impacto e verificação" : category === "cheat" ? "Descrição, efeito e restrições" : descriptions[category] ?? "O que a base documenta";
  const siblings = entries.filter((item) => item.area === entry.area && item.path !== entry.path);
  const next = siblings.find((item) => !item.spoiler) ?? siblings[0];
  return <article className={styles.article} data-kind={category} data-priority={priority}>
    <div className={styles.masthead}><div><span className={styles.eyebrow}>{typeNames[category] ?? category} / LITORÉA</span><p className={styles.summary}>{canShow ? record.resumo : `Informação com spoiler de nível ${record.spoiler}.`}</p></div><div className={styles.classification}><span>{priority ? "Ficha essencial" : record.estado === "relato-comunitario" ? "Em investigação" : "Em expansão"}</span><strong>{stateNames[record.estado]}</strong><small>{record.spoiler ? `Spoiler ${record.spoiler}` : "Sem spoiler"}</small></div></div>
    {category === "personagem" && <div className={styles.profileIntro}><div className={styles.portraitEmpty} aria-label="Retrato individual indisponível"><span>{canShow ? record.titulo.slice(0,1) : "?"}</span><small>Retrato individual sem autorização de uso verificada</small></div><div><span className={styles.eyebrow}>PERFIL BIOGRÁFICO</span><h2>{canShow ? record.titulo : "Identidade protegida"}</h2><p>{canShow ? record.resumo : "Revele esta ficha para conhecer a biografia."}</p></div></div>}
    {category === "regiao" && <RegionArt />}
    <nav className={styles.jump} aria-label="Nesta ficha"><span>ÍNDICE DA FICHA</span><a href={canShow ? "#texto" : "#revelar"}>Leitura</a>{canShow && category === "bug" && <a href="#situacao">Situação</a>}{canShow && <><a href="#midia">Mídia</a><a href="#relacoes">Relações</a></>}{canShow && <a href="#fontes">Fontes</a>}</nav>
    <SpoilerGate record={record} revealed={revealed}>
      <div className={styles.body}>
        <div className={styles.mainColumn}>
          {category === "bug" && <div id="situacao"><BugDetails record={record} /></div>}
          {relationHeadings[category] && <ContextMap entry={entry} category={category} />}
          {category === "noticia" && <section className={styles.newsDate}><span className={styles.eyebrow}>REGISTRO DATADO</span><p>{record.publicado_em ? <>Publicado em <time dateTime={record.publicado_em}>{new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(record.publicado_em))}</time>.</> : "Data de publicação não catalogada nesta base."} Revisão editorial: {record.consultado_em}.</p></section>}
          {category === "guia" && <section className={styles.guideNote}><span className={styles.eyebrow}>ANTES DE COMEÇAR</span><h2>Escopo deste guia</h2><p>Esta ficha reúne apenas os requisitos e objetivos presentes nas fontes consultadas. A base não contém uma sequência numerada de passos verificados para este tópico.</p><p>Revisado em {record.consultado_em}{record.versao ? ` · Versão ${record.versao}` : " · Versão não informada"}.</p></section>}
          <SectionText record={record} title={title} />
          {category === "personagem" && <section className={styles.confirmed}><span className={styles.eyebrow}>GRAU DE CONFIRMAÇÃO</span><h2>O que está confirmado</h2><p>{stateNames[record.estado]}. As informações acima estão atribuídas às fontes consultadas. As interpretações editoriais permanecem identificadas no texto.</p></section>}
          {category === "missao" || category === "narrativa" ? <p className={styles.note}>O resumo e os acontecimentos acima seguem o nível de spoiler escolhido nesta ficha.</p> : null}
          {category === "guia" && <p className={styles.note}>Requisitos ou passos que não aparecem nas fontes permanecem sem indicação nesta ficha.</p>}
        </div>
        <aside className={styles.sideColumn}><span className={styles.eyebrow}>SOBRE ESTA FICHA</span><dl><div><dt>Tipo</dt><dd>{typeNames[category]}</dd></div><div><dt>Estado</dt><dd>{stateNames[record.estado]}</dd></div><div><dt>Revisão</dt><dd>{record.consultado_em}</dd></div><div><dt>Versão</dt><dd>{record.versao ?? "Não informada"}</dd></div></dl><p>{notes[category]}</p>{record.tags.length > 0 && <div className={styles.tags}>{record.tags.map((tag) => <span key={tag}>{tag.replaceAll("-", " ")}</span>)}</div>}</aside>
      </div>
      <MediaPanel record={record} />
      <Relations entry={entry} />
      <SourcePanel record={record} />
    </SpoilerGate>
    <nav className={styles.continue} aria-label="Navegação editorial"><Link href={`/${entry.area}`}>Voltar a {areas[entry.area]?.title ?? "categoria"}</Link>{next && <Link href={next.path}>Próxima ficha: {safeTitle(next)}</Link>}</nav>
  </article>;
}
