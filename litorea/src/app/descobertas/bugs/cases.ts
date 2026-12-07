type Evidence = {
  src: string;
  description: string;
  sourceName: string;
  sourceUrl: string;
  hasSpoilers?: boolean;
} & (
  | { kind: "screenshot"; width: number; height: number }
  | { kind: "video"; captions: string }
);

export type BugCase = {
  slug: string;
  title: string;
  kind: "Bug" | "Glitch";
  publishedAt: string;
  summary: string;
  platform: string;
  affectedVersion: string;
  verification: "Relato" | "Reproduzido" | "Confirmado";
  fixedIn?: string;
  evidence: readonly [Evidence, ...Evidence[]];
};

export const bugCases: readonly BugCase[] = [];
