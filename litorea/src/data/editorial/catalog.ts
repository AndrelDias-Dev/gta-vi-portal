import raw from "./BASE-EDITORIAL-LITOREA.json";

export type EditorialState = "oficial" | "documentado" | "corrigido-segundo-rockstar" | "relato-comunitario" | "pendente";
export type EditorialRecord = {
  id: string; tipo: string; titulo: string; resumo: string; corpo: string;
  fontes: string[]; spoiler: 0 | 1 | 2 | 3; estado: EditorialState;
  tags: string[]; relacionados: string[]; nota_editorial: string;
  consultado_em: string; versao: string | null; midias: string[];
  publicado_em?: string;
  bug?: { plataformas: string[]; versao_afetada: string | null; versao_corretiva: string | null; data_nota: string | null; solucao_temporaria_confirmada: string | null; reproducao_independente: boolean };
};
export type EditorialSource = { id: string; titulo: string; url: string; tipo: string; consulta?: string };
export type VisualReference = { id: string; titulo: string; fonte: string; url_pagina: string; url_arquivo: string | null; credito: string; licenca_reutilizacao: string; autorizacao: string; spoiler: number; registros: string[] };
export type VideoReference = { id: string; titulo: string; canal: string; fonte: string; url: string; estado: string; spoiler: number; direitos: string };
const states = new Set<EditorialState>(["oficial", "documentado", "corrigido-segundo-rockstar", "relato-comunitario", "pendente"]);
const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const strings = (value: unknown): value is string[] => Array.isArray(value) && value.every((item) => typeof item === "string");
const webUrl = (value: string) => { try { return new URL(value).protocol === "https:"; } catch { return false; } };

export function validateEditorialBase(value: unknown) {
  if (!isObject(value) || !isObject(value.fontes) || !Array.isArray(value.registros) || !Array.isArray(value.referencias_visuais) || !Array.isArray(value.videos)) throw new Error("Estrutura editorial inválida");
  const ids = new Set<string>();
  const sources = value.fontes as Record<string, EditorialSource>;
  for (const [id, source] of Object.entries(sources)) if (!isObject(source) || source.id !== id || typeof source.url !== "string" || !webUrl(source.url)) throw new Error(`Fonte inválida: ${id}`);
  for (const record of value.registros) {
    if (!isObject(record) || typeof record.id !== "string" || !/^[a-z0-9-]+$/.test(record.id) || ids.has(record.id) || typeof record.titulo !== "string" || typeof record.resumo !== "string" || typeof record.corpo !== "string" || !states.has(record.estado as EditorialState) || ![0, 1, 2, 3].includes(record.spoiler as number) || !strings(record.fontes) || !strings(record.relacionados) || !strings(record.tags) || !strings(record.midias)) throw new Error(`Registro inválido: ${String(record.id)}`);
    ids.add(record.id);
    for (const source of record.fontes) if (!sources[source]) throw new Error(`Fonte ausente: ${source}`);
  }
  for (const record of value.registros as EditorialRecord[]) for (const id of record.relacionados) if (!ids.has(id)) throw new Error(`Relação ausente: ${id}`);
  const mediaIds = new Set<string>();
  for (const item of [...value.referencias_visuais, ...value.videos]) {
    if (!isObject(item) || typeof item.id !== "string" || mediaIds.has(item.id) || !sources[item.fonte as string]) throw new Error(`Mídia inválida: ${String(item.id)}`);
    mediaIds.add(item.id);
  }
  for (const record of value.registros as EditorialRecord[]) for (const id of record.midias) if (!mediaIds.has(id)) throw new Error(`Mídia ausente: ${id}`);
  return value as unknown as { registros: EditorialRecord[]; fontes: Record<string, EditorialSource>; referencias_visuais: VisualReference[]; videos: VideoReference[] };
}

export const editorial = validateEditorialBase(raw);
export const publishedRecords = editorial.registros.filter((record) => record.estado !== "pendente" && !record.tags.includes("quarentena") && record.fontes.length > 0);
export const recordById = new Map(publishedRecords.map((record) => [record.id, record]));
export const publicVideos = editorial.videos.filter((video) => video.estado === "referencia-oficial" || video.estado === "referencia-especializada");
export const publicVisuals = editorial.referencias_visuais.filter((visual) => visual.spoiler === 0 && webUrl(visual.url_pagina));
