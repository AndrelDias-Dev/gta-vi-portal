import { editorial, recordById } from "./catalog";

export type CheatConfirmation = "oficial" | "documentado" | "nao-verificado";
export type CheatPlatform = "PlayStation" | "Xbox";
export type CheatCommand = {
  plataforma: CheatPlatform;
  tipo: "sequencia-controle" | "texto";
  botoes: readonly string[];
  textoCopiavel: string | null;
};
export type CheatStep = { texto: string; fonteId: string };
export type Cheat = {
  id: string;
  nome: string;
  efeito: string | null;
  descricao: string;
  categoriaDeEfeito: "dinheiro" | "progresso";
  tipoDeEntrada: "sequencia-controle" | "texto" | null;
  comandosPorPlataforma: readonly CheatCommand[];
  plataformas: readonly CheatPlatform[];
  comoAtivar: readonly CheatStep[];
  localDeAtivacao: string | null;
  requisitos: readonly string[];
  duracao: string | null;
  comoDesativar: string | null;
  consequencias: readonly string[];
  afetaSalvamento: boolean | null;
  afetaConquistas: boolean | null;
  versao: string | null;
  estadoDeConfirmacao: CheatConfirmation;
  fonteIds: readonly string[];
  midiaIds: readonly string[];
  relacionados: readonly string[];
  ultimaRevisao: string;
  fonteExplica: Readonly<Record<string, string>>;
  spoiler: 0 | 1 | 2 | 3;
};

const direcoes = ["Cima", "Direita", "Baixo", "Esquerda", "Cima", "Esquerda", "Baixo", "Direita"] as const;
const textoDirecoes = direcoes.join(", ").toLowerCase();

// Transcrição editorial explícita dos dois registros do anexo. Não inferir comandos do corpo.
export const cheats: readonly Cheat[] = [
  {
    id: "codigo-de-dinheiro",
    nome: "Código de dinheiro",
    efeito: "Receber 250 mil unidades da moeda do jogo",
    descricao: "Há uma sequência publicada para esse efeito. A base registra a combinação para PlayStation e Xbox, mas não contém teste independente nem confirmação oficial do funcionamento.",
    categoriaDeEfeito: "dinheiro",
    tipoDeEntrada: "sequencia-controle",
    comandosPorPlataforma: [
      { plataforma: "PlayStation", tipo: "sequencia-controle", botoes: direcoes, textoCopiavel: textoDirecoes },
      { plataforma: "Xbox", tipo: "sequencia-controle", botoes: direcoes, textoCopiavel: textoDirecoes },
    ],
    plataformas: ["PlayStation", "Xbox"],
    comoAtivar: [
      { texto: "Conclua a história e cumpra o requisito de desbloqueio do código. O requisito individual não está detalhado na base.", fonteId: "W02" },
      { texto: "Abra o telefone do jogo.", fonteId: "W02" },
      { texto: "Use os botões de ombro correspondentes à sua plataforma e insira a sequência direcional. Os botões exatos não constam nesta base.", fonteId: "W02" },
    ],
    localDeAtivacao: "Telefone do jogo",
    requisitos: ["História concluída", "Desbloqueio individual exigido; condição específica indisponível"],
    duracao: null,
    comoDesativar: null,
    consequencias: ["O guia informa que o uso de códigos desativa o salvamento durante a sessão.", "O guia informa que troféus ou conquistas ficam desativados durante a sessão."],
    afetaSalvamento: true,
    afetaConquistas: true,
    versao: null,
    estadoDeConfirmacao: "documentado",
    fonteIds: ["W02"],
    midiaIds: [],
    relacionados: ["codigos-e-efeitos"],
    ultimaRevisao: "2026-12-19",
    fonteExplica: { W02: "Sequência, efeito alegado, plataformas, ativação, requisitos e consequências. Guia independente; sem reprodução local." },
    spoiler: 1,
  },
  {
    id: "codigos-e-efeitos",
    nome: "Códigos e efeitos",
    efeito: null,
    descricao: "Panorama dos requisitos e das consequências de usar códigos. Esta ficha não contém uma combinação individual.",
    categoriaDeEfeito: "progresso",
    tipoDeEntrada: null,
    comandosPorPlataforma: [],
    plataformas: [],
    comoAtivar: [],
    localDeAtivacao: "Lista de códigos no menu de progresso, segundo o guia",
    requisitos: ["História concluída", "Desbloqueios individuais exigidos; condições específicas indisponíveis"],
    duracao: null,
    comoDesativar: null,
    consequencias: ["O guia informa que ativar códigos desativa o salvamento durante a sessão.", "O guia informa que troféus ou conquistas ficam desativados durante a sessão."],
    afetaSalvamento: true,
    afetaConquistas: true,
    versao: null,
    estadoDeConfirmacao: "documentado",
    fonteIds: ["W02", "W03"],
    midiaIds: [],
    relacionados: ["codigo-de-dinheiro"],
    ultimaRevisao: "2026-12-19",
    fonteExplica: { W02: "Categorias, acesso à lista no menu de progresso, requisitos e consequências alegadas.", W03: "Contexto de troféus e conquistas; não sustenta uma sequência individual." },
    spoiler: 1,
  },
];

for (const cheat of cheats) {
  const record = recordById.get(cheat.id);
  if (!record || record.tipo !== "cheat" || cheat.nome !== record.titulo || cheat.spoiler !== record.spoiler || cheat.ultimaRevisao !== record.consultado_em || cheat.versao !== record.versao || cheat.estadoDeConfirmacao !== record.estado || cheat.fonteIds.join() !== record.fontes.join() || cheat.midiaIds.join() !== record.midias.join() || cheat.relacionados.join() !== record.relacionados.join()) {
    throw new Error(`Mapeamento de cheat divergente: ${cheat.id}`);
  }
  for (const sourceId of cheat.fonteIds) if (!editorial.fontes[sourceId]) throw new Error(`Fonte de cheat ausente: ${sourceId}`);
}
if (cheats.length !== editorial.registros.filter((record) => record.tipo === "cheat" && record.estado !== "pendente" && !record.tags.includes("quarentena")).length) throw new Error("Nem todos os cheats publicados foram mapeados");

export const cheatById = new Map(cheats.map((cheat) => [cheat.id, cheat]));
export const cheatPath = (id: string) => `/descobertas/cheats/${id}`;
