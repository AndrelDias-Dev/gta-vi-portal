export const sources = {
  game: { name: "Rockstar Games · Grand Theft Auto VI", href: "https://www.rockstargames.com/VI" },
  leonida: { name: "Rockstar Games · Only in Leonida", href: "https://www.rockstargames.com/VI/only-in-leonida" },
  media: { name: "Rockstar Games · Mídia oficial", href: "https://www.rockstargames.com/VI/media" },
  trailer: { name: "Rockstar Games · Trailer de lançamento", href: "https://www.rockstargames.com/VI/launch-trailer" },
  support: { name: "Rockstar Support · GTA VI", href: "https://support.rockstargames.com/VI" },
  patch: { name: "Rockstar Support · Atualizações de lançamento", href: "https://support.rockstargames.com/articles/sN5pEdFYZdlvijKXd6xpJ/grand-theft-auto-vi-launch-updates-ps5-xbox-series-x-or-s" },
} as const;

type Copy = { title: string; summary: string };

type Area = Copy & {
  links?: readonly string[];
  empty?: string;
  paragraphs?: readonly string[];
  source?: keyof typeof sources;
};

export const areas: Record<string, Area> = {
  personagens: { title: "Personagens", summary: "Conheça quem atravessa as histórias de Leonida." },
  locais: { title: "Locais de Leonida", summary: "Seis territórios apresentados pela Rockstar, reunidos num guia geográfico." , links: ["/mapa"] },
  mapa: { title: "Mapa de Leonida", summary: "Explore a geografia do portal pelo mapa ilustrativo ou pela lista de territórios.", links: ["/locais"] },
  historias: { title: "Histórias", summary: "O ponto de partida da narrativa e suas conexões com Leonida.", links: ["/missoes", "/personagens"] },
  missoes: { title: "Missões", summary: "Índice editorial de missões principais e secundárias.", links: ["/historias"] },
  descobertas: { title: "Descobertas", summary: "Investigações, referências e ocorrências acompanhadas pelo portal.", links: ["/descobertas/misterios", "/descobertas/easter-eggs", "/descobertas/bugs", "/descobertas/glitches", "/descobertas/cheats"] },
  "descobertas/misterios": { title: "Mistérios", summary: "Casos em investigação e o que pode ser conferido nas fontes." },
  "descobertas/easter-eggs": { title: "Easter eggs", summary: "Referências e segredos reunidos com contexto editorial.", empty: "Nenhum easter egg foi revisado para publicação neste acervo." },
  "descobertas/bugs": { title: "Bugs e correções", summary: "Problemas reconhecidos, notas de correção e evidências atribuídas à fonte." },
  "descobertas/glitches": { title: "Glitches", summary: "Ocorrências incomuns acompanhadas separadamente das correções oficiais.", empty: "O acervo aguarda ocorrências com evidência e versão verificáveis.", links: ["/descobertas/bugs"] },
  "descobertas/cheats": { title: "Cheats", summary: "Referência para códigos e condições de uso.", empty: "O acervo ainda não tem códigos revisados." },
  gameplay: { title: "Gameplay", summary: "Como jogar e onde aprofundar cada sistema.", links: ["/veiculos", "/armas", "/atividades", "/mecanicas", "/guias"] },
  veiculos: { title: "Veículos", summary: "Referências de mobilidade terrestre, aérea e aquática.", empty: "O catálogo por modelo aguarda fichas verificadas.", links: ["/locais/leonida-keys", "/gameplay"], source: "game" },
  armas: { title: "Equipamento", summary: "Índice editorial de equipamentos e condições de obtenção.", empty: "O catálogo de equipamentos aguarda fichas por versão." },
  atividades: { title: "Atividades", summary: "Atividades e pontos de interesse por território.", empty: "As fichas de atividades ainda estão em revisão.", links: ["/locais", "/mapa"] },
  mecanicas: { title: "Mecânicas", summary: "Sistemas de jogo e condições de uso.", links: ["/status", "/descobertas/bugs"] },
  guias: { title: "Guias", summary: "Pontos de partida para consultar conteúdo e fontes.", links: ["/mapa", "/missoes", "/colecionaveis", "/trofeus", "/status"] },
  colecionaveis: { title: "Colecionáveis", summary: "Índice de itens e territórios.", empty: "O acervo aguarda listas revisadas por versão." },
  trofeus: { title: "Troféus e conquistas", summary: "Índice por plataforma e requisitos.", empty: "Os requisitos ainda estão em revisão editorial." },
  atualizacoes: { title: "Atualizações", summary: "Mudanças documentadas no jogo, da mais recente à mais antiga.", links: ["/patches", "/status"] },
  patches: { title: "Patches", summary: "Histórico de notas oficiais acompanhadas pelo portal." },
  status: { title: "Estado do jogo", summary: "Referências de disponibilidade e suporte.", paragraphs: ["O levantamento editorial de 27 de novembro de 2026 registra o lançamento para PlayStation 5 e Xbox Series X|S. Consulte a página oficial para a disponibilidade atual.", "Esta página é um registro editorial datado. A Rockstar mantém a informação atual de suporte."], links: ["/patches"], source: "support" },
  midia: { title: "Mídia", summary: "Trailers e materiais de divulgação nas fontes de origem.", links: ["/trailers", "/videos"], source: "media" },
  trailers: { title: "Trailers", summary: "Vídeos promocionais nos canais oficiais." },
  videos: { title: "Vídeos", summary: "Consulte os materiais audiovisuais publicados pela Rockstar.", source: "media", links: ["/trailers"] },
  arquivo: { title: "Arquivo editorial", summary: "Índice das áreas e dos registros publicados." },
  sobre: { title: "Sobre o LITORÉA", summary: "Portal editorial independente sobre o universo de GTA VI.", paragraphs: ["Reunimos informações em português com indicação de fonte, contexto e grau de confirmação. As ilustrações do portal ambientam a leitura e o mapa é esquemático."], links: ["/privacidade", "/termos", "/direitos-autorais", "/contato"] },
  privacidade: { title: "Privacidade", summary: "Informações sobre o uso desta versão do portal.", paragraphs: ["A navegação editorial atual dispensa cadastro. A busca usa termos na URL da página e o filtro de spoilers funciona por decisão de leitura em cada registro. Serviços externos têm suas próprias políticas."], links: ["/contato"] },
  termos: { title: "Termos de uso", summary: "Informações sobre o caráter editorial e independente do portal.", paragraphs: ["O LITORÉA é um projeto independente de fãs. Informações podem mudar com novas versões do jogo ou revisões das fontes. Para disponibilidade e suporte, consulte a Rockstar."], links: ["/direitos-autorais", "/contato"] },
  "direitos-autorais": { title: "Direitos autorais", summary: "Créditos, fontes e uso de mídia.", paragraphs: ["Grand Theft Auto e suas marcas pertencem aos respectivos titulares. O portal associa afirmações às fontes de origem e encaminha a reprodução de trailers para os canais oficiais."], links: ["/contato"] },
  contato: { title: "Contato", summary: "Correções editoriais e questões sobre o projeto.", paragraphs: ["O canal público disponível é o repositório do projeto no GitHub. Evite publicar dados pessoais ou materiais protegidos." ] },
};

export type Entry = Copy & {
  path: string;
  area: string;
  status: "Oficial" | "Editorial" | "Em investigação";
  source?: keyof typeof sources;
  date?: string;
  paragraphs: readonly string[];
  related?: readonly string[];
  spoiler?: { level: 1 | 2 | 3; text: string };
};

const places = [
  ["vice-city", "Vice City", "O núcleo urbano de Leonida, entre praias, bairros residenciais e vida noturna."],
  ["leonida-keys", "Leonida Keys", "O arquipélago costeiro reúne ilhas e travessias por água."],
  ["grassrivers", "Grassrivers", "Uma região de pântanos no interior de Leonida."],
  ["port-gellhorn", "Port Gellhorn", "Uma região costeira com marcas da antiga atividade turística."],
  ["ambrosia", "Ambrosia", "Uma região industrial no interior do estado."],
  ["mount-kalaga", "Mount Kalaga", "Área montanhosa apresentada como destino de natureza e atividades ao ar livre."],
] as const;

export const entries: readonly Entry[] = [
  { path: "/personagens/lucia", area: "personagens", title: "Lucia Caminos", summary: "Uma das protagonistas de GTA VI, ao lado de Jason Duval.", status: "Oficial", source: "game", paragraphs: ["Lucia procura uma vida melhor. A apresentação da Rockstar coloca sua relação com Jason no centro da premissa de GTA VI."], related: ["/personagens/jason", "/historias/premissa"] },
  { path: "/personagens/jason", area: "personagens", title: "Jason Duval", summary: "Um dos protagonistas, com vínculos com as Leonida Keys.", status: "Oficial", source: "game", paragraphs: ["Na apresentação oficial, Jason tem passagem pelo Exército e acaba nas Keys. Sua relação com Lucia dá início ao arco apresentado pela Rockstar."], related: ["/personagens/lucia", "/locais/leonida-keys", "/historias/premissa"] },
  ...places.map(([slug, title, summary]): Entry => ({
    path: `/locais/${slug}`, area: "locais", title, summary, status: "Oficial", source: "leonida",
    paragraphs: ["Esta ficha acompanha a divisão territorial apresentada pela Rockstar. O mapa editorial representa relações geográficas de forma esquemática."],
    related: slug === "leonida-keys" ? ["/mapa", "/personagens/jason"] : ["/mapa", "/atualizacoes/geografia-de-leonida"],
  })),
  { path: "/historias/premissa", area: "historias", title: "A premissa de GTA VI", summary: "A apresentação oficial de Lucia, Jason e da história em Leonida.", status: "Oficial", source: "game", paragraphs: ["A apresentação pública da Rockstar reúne os dois protagonistas em Leonida. O contexto de abertura está disponível sob o aviso de spoiler."], related: ["/personagens/lucia", "/personagens/jason", "/missoes"], spoiler: { level: 1, text: "Um roubo que dá errado aproxima Lucia e Jason de uma conspiração que se espalha pelo estado. A apresentação estabelece o conflito inicial." } },
  { path: "/descobertas/o-misterio-do-farol", area: "descobertas/misterios", title: "O mistério do farol", summary: "Case File 001 do LITORÉA, uma pauta investigativa sem confirmação.", status: "Em investigação", paragraphs: ["O dossiê parte da ambientação costeira de Leonida. Ainda faltam localização verificável, registro de gameplay e versão do jogo para sustentar uma alegação.", "A imagem usada na Home é uma ilustração editorial. O arquivo distingue a hipótese das evidências verificadas."], related: ["/locais/leonida-keys", "/descobertas/bugs"] },
  { path: "/atualizacoes/geografia-de-leonida", area: "atualizacoes", title: "Seis territórios para conhecer Leonida", summary: "Guia das áreas apresentadas pela Rockstar e de como o portal as organiza.", status: "Editorial", source: "leonida", paragraphs: ["O recorte acompanha Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia e Mount Kalaga. O mapa ilustrativo da Home agrupa parte desse território em quatro temas visuais."], related: ["/mapa", "/locais/vice-city", "/locais/grassrivers"] },
  { path: "/atualizacoes/notas-de-lancamento", area: "atualizacoes", title: "Primeiras notas de lançamento", summary: "Registro editorial das primeiras correções comunicadas pela Rockstar.", status: "Oficial", source: "patch", date: "2026-11-23", paragraphs: ["As notas reunidas na pesquisa editorial registram correções de estabilidade, clima e salvamento automático. A Rockstar Support mantém a nota de origem."], related: ["/patches/lancamento", "/descobertas/bugs"] },
  { path: "/patches/lancamento", area: "patches", title: "Atualização de lançamento", summary: "Primeiro registro de correções publicado na página de suporte.", status: "Oficial", source: "patch", date: "2026-11-23", paragraphs: ["As notas de lançamento cobrem PlayStation 5 e Xbox Series X|S. O número de versão ainda não foi catalogado pelo LITORÉA."], related: ["/status", "/descobertas/bugs"] },
  { path: "/trailers/lancamento", area: "trailers", title: "Trailer de lançamento", summary: "Vídeo promocional publicado pela Rockstar Games.", status: "Oficial", source: "trailer", paragraphs: ["Assista ao trailer no canal de origem."], related: ["/midia", "/historias/premissa"] },
  { path: "/mecanicas/modo-historia", area: "mecanicas", title: "Modo história", summary: "Ponto de partida para consultar a campanha de GTA VI.", status: "Oficial", source: "game", paragraphs: ["A campanha acompanha Lucia e Jason em Leonida. Os guias por missão serão publicados conforme a revisão editorial."], related: ["/historias", "/missoes"] },
];

export function getArea(key: string): Area | undefined {
  return Object.hasOwn(areas, key) ? areas[key] : undefined;
}

export function getEntry(path: string) {
  return entries.find((entry) => entry.path === path);
}

export function listEntries(area: string) {
  return entries.filter((entry) => entry.area === area).sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export function getPublicLink(path: string) {
  return getArea(path.slice(1)) ?? getEntry(path);
}

export const areaValues = Object.entries(areas).map(([key, area]) => ({ path: `/${key}`, ...area }));

export function searchPortal(query: string, kind: string) {
  const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR");
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  const records = entries.map(({ path, title, summary, area }) => ({ path, title, summary, area }));
  const sections = areaValues.map(({ path, title, summary }) => ({ path, title, summary, area: path.slice(1) }));

  return [...records, ...sections].filter((record) =>
    (!kind || record.area === kind || record.area.startsWith(`${kind}/`)) &&
    words.every((word) => normalize(`${record.title} ${record.summary} ${record.area}`).includes(word))
  );
}
