"use client";

import { useState } from "react";
import type { CheatCommand } from "@/data/editorial/cheats";
import styles from "./CheatDetail.module.css";

const glyph: Record<string,string> = { Cima: "↑", Direita: "→", Baixo: "↓", Esquerda: "←" };

export function CommandConsole({ commands }: { commands: readonly CheatCommand[] }) {
  const [platform, setPlatform] = useState(commands[0]?.plataforma ?? "PlayStation");
  const [feedback, setFeedback] = useState("");
  const current = commands.find((command) => command.plataforma === platform);
  if (!commands.length) return <div className={styles.noCommand}><div className={styles.emptyScreen} aria-hidden="true"><span>— — —</span><small>NENHUMA SEQUÊNCIA CADASTRADA</small></div><p>Este registro reúne condições de uso. Não há comando individual, plataforma específica ou sequência disponível na base.</p></div>;
  return <div className={styles.console}>
    <div className={styles.platforms} role="group" aria-label="Escolher plataforma">{commands.map((command) => <button type="button" key={command.plataforma} aria-pressed={platform === command.plataforma} onClick={() => { setPlatform(command.plataforma); setFeedback(""); }}>{command.plataforma}</button>)}</div>
    <div className={styles.consoleScreen}><div className={styles.consoleMeta}><span>SEQUÊNCIA DIRECIONAL / {platform.toUpperCase()}</span><span>DOCUMENTADA · SEM TESTE LOCAL</span></div>{current ? <ol className={styles.buttons} aria-label={`Sequência para ${platform}`}>{current.botoes.map((button, index) => <li key={`${index}-${button}`}><span aria-hidden="true">{glyph[button] ?? button}</span><small>{button}</small></li>)}</ol> : <p>Sequência indisponível para esta plataforma.</p>}</div>
    <div className={styles.copyRow}><p>As direções são uma transcrição textual do anexo. A base não identifica os botões de ombro exatos nem confirma o funcionamento.</p>{current?.textoCopiavel && <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(current.textoCopiavel!); setFeedback("Transcrição copiada."); } catch { setFeedback("Não foi possível copiar. Selecione a sequência manualmente."); } }}>Copiar transcrição</button>}</div><p className={styles.feedback} role="status" aria-live="polite">{feedback}</p>
  </div>;
}
