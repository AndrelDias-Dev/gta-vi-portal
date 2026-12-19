type MediaEvidence = {
  src: string;
  description: string;
  sourceName: string;
  sourceUrl: string;
  hasSpoilers?: boolean;
} & (
  | { kind: "screenshot"; width: number; height: number }
  | { kind: "video"; captions: string }
);

type Evidence = MediaEvidence | { kind: "patch-note"; description: string; sourceName: string; sourceUrl: string };

export type BugCase = {
  slug: string;
  title: string;
  kind: "Bug" | "Glitch";
  publishedAt: string;
  summary: string;
  platform: string;
  affectedVersion: string;
  verification: "Relato" | "Reproduzido" | "Confirmado" | "Oficial";
  fixedIn?: string;
  evidence: readonly [Evidence, ...Evidence[]];
};

export const bugCases: readonly BugCase[] = [
  {
    slug: "salvamento-automatico",
    title: "Falha no salvamento automático",
    kind: "Bug",
    publishedAt: "2026-11-23",
    summary: "A nota de lançamento inclui uma correção para problemas de salvamento automático.",
    platform: "PS5 e Xbox Series X|S (cobertura da nota)",
    affectedVersion: "Sem número catalogado",
    verification: "Oficial",
    fixedIn: "Atualizações de lançamento",
    evidence: [{
      kind: "patch-note",
      description: "Nota de lançamento registrada na pesquisa editorial do projeto.",
      sourceName: "Rockstar Support",
      sourceUrl: "https://support.rockstargames.com/articles/sN5pEdFYZdlvijKXd6xpJ/grand-theft-auto-vi-launch-updates-ps5-xbox-series-x-or-s",
    }],
  },
];
