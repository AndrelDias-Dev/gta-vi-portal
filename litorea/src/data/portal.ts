import { editorial, publishedRecords, recordById, publicVisuals, publicVideos } from "./editorial/catalog";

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
  sourceIds?: readonly string[];
  mediaIds?: readonly string[];
  editorialState?: string;
  editorialId?: string;
  tags?: readonly string[];
  date?: string;
  paragraphs: readonly string[];
  sections?: readonly { title: string; paragraphs: readonly string[] }[];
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

export let entries: readonly Entry[] = [
  { path: "/personagens/lucia", area: "personagens", title: "Lucia Caminos", summary: "Uma das protagonistas de GTA VI, determinada a encontrar uma vida melhor em Leonida.", status: "Oficial", source: "game", paragraphs: ["Lucia está no centro da história apresentada pela Rockstar ao lado de Jason Duval. Sua trajetória conhecida combina uma origem familiar marcada pela luta, a passagem pelo sistema prisional de Leonida e a busca por uma oportunidade de mudar de vida."], sections: [
    { title: "O que se sabe sobre Lucia", paragraphs: ["A apresentação oficial conta que o pai ensinou Lucia a lutar desde criança. Mais tarde, ela foi presa na Leonida Penitentiary após um conflito relacionado à família. Esses episódios ajudam a entender sua determinação, mas não definem tudo o que acontecerá com ela durante o jogo.", "A ambição de uma vida melhor também se relaciona aos sonhos de sua mãe, desde o período em Liberty City. A Rockstar apresenta essa aspiração como parte da motivação de Lucia, sem oferecer uma biografia completa de sua infância."] },
    { title: "Lucia e Jason", paragraphs: ["A relação entre os dois protagonistas é o eixo da premissa pública. A apresentação sugere que Jason pode ser uma saída para a situação de Lucia, enquanto os acontecimentos em Leonida colocam essa parceria à prova.", "O material oficial permite reconhecer a importância desse vínculo, mas não sustenta conclusões sobre o destino final dos personagens. O portal mantém essas revelações fora deste resumo."] },
  ], related: ["/personagens/jason", "/historias/premissa"] },
  { path: "/personagens/jason", area: "personagens", title: "Jason Duval", summary: "Um dos protagonistas de GTA VI, ligado às Leonida Keys e à história de Lucia.", status: "Oficial", source: "game", paragraphs: ["Jason cresceu entre pessoas envolvidas em crimes e golpes. Tentou mudar de rumo ao ingressar no Exército, mas sua trajetória o levou às Leonida Keys, onde a Rockstar o apresenta trabalhando para traficantes locais."], sections: [
    { title: "Uma tentativa de recomeço", paragraphs: ["Segundo a apresentação oficial, o Exército representou para Jason uma tentativa de deixar para trás uma adolescência problemática. A passagem militar é um ponto de sua história, e não uma explicação completa para suas escolhas posteriores.", "Nas Keys, Jason se envolve com o ambiente do contrabando. Brian Heder, figura associada à região, oferece a ele um lugar para morar em troca de serviços. Esse vínculo situa Jason no território antes dos acontecimentos centrais da trama."] },
    { title: "A relação com Lucia", paragraphs: ["A Rockstar apresenta o encontro com Lucia como uma possível mudança de direção para Jason. A parceria é parte da premissa do jogo e conecta sua vida nas Keys à história mais ampla de Leonida.", "Ainda não há motivo para atribuir a Jason intenções, decisões ou desfechos que a fonte pública não confirme. Esta ficha distingue a apresentação oficial das interpretações sobre o personagem."] },
  ], related: ["/personagens/lucia", "/locais/leonida-keys", "/historias/premissa"] },
  { path: "/personagens/cal-hampton", area: "personagens", title: "Cal Hampton", summary: "Amigo de Jason ligado ao círculo de Brian Heder nas Keys.", status: "Oficial", source: "game", paragraphs: ["Cal é apresentado como amigo de Jason e associado de Brian. A descrição oficial destaca sua atenção às comunicações da Guarda Costeira e suas teorias conspiratórias."], related: ["/personagens/jason", "/personagens/brian-heder", "/locais/leonida-keys"] },
  { path: "/personagens/brian-heder", area: "personagens", title: "Brian Heder", summary: "Contrabandista veterano das Leonida Keys, associado a Jason.", status: "Oficial", source: "game", paragraphs: ["Brian mantém suas atividades a partir de um estaleiro nas Leonida Keys, junto de sua esposa Lori. A apresentação oficial informa que Jason mora em uma propriedade sua em troca de serviços locais. O vínculo ajuda a situar Jason no cenário das Keys, sem revelar o rumo futuro da relação."], related: ["/personagens/jason", "/personagens/cal-hampton", "/locais/leonida-keys"] },
  { path: "/personagens/boobie-ike", area: "personagens", title: "Boobie Ike", summary: "Empresário de Vice City ligado à cena musical local.", status: "Oficial", source: "game", paragraphs: ["A Rockstar apresenta Boobie como uma figura conhecida em Vice City que transformou atividades de rua em negócios de imóveis, entretenimento e gravação musical. Sua ligação empresarial com Dre’Quan Priest e a Only Raw Records conecta diferentes personagens à cena musical da cidade."], related: ["/personagens/drequan-priest", "/locais/vice-city"] },
  { path: "/personagens/drequan-priest", area: "personagens", title: "Dre’Quan Priest", summary: "Empreendedor da música associado à Only Raw Records.", status: "Oficial", source: "game", paragraphs: ["Dre’Quan é apresentado como alguém que deixou o tráfico para concentrar suas ambições na indústria fonográfica. A Only Raw Records e a assinatura da dupla Real Dimez fazem parte de sua apresentação pública."], related: ["/personagens/boobie-ike", "/personagens/bae-luxe", "/personagens/roxy", "/locais/vice-city"] },
  { path: "/personagens/bae-luxe", area: "personagens", title: "Bae-Luxe", summary: "Integrante da dupla Real Dimez, ao lado de Roxy.", status: "Oficial", source: "game", paragraphs: ["Bae-Luxe e Roxy são amigas desde o ensino médio. A apresentação da Rockstar descreve a passagem da dupla por músicas e vídeos virais até a associação com a Only Raw Records. O material público trata as duas em conjunto; detalhes individuais ainda precisam de revisão antes de ampliar esta ficha."], related: ["/personagens/roxy", "/personagens/drequan-priest"] },
  { path: "/personagens/roxy", area: "personagens", title: "Roxy", summary: "Integrante da dupla Real Dimez, ao lado de Bae-Luxe.", status: "Oficial", source: "game", paragraphs: ["A história pública de Roxy está ligada à de Bae-Luxe. Amigas desde o ensino médio, as duas converteram experiências de vida em presença musical e vídeos virais. A Rockstar apresenta a entrada da dupla na Only Raw Records, mas ainda não há material suficiente nesta pesquisa para separar suas trajetórias em detalhes."], related: ["/personagens/bae-luxe", "/personagens/drequan-priest"] },
  { path: "/personagens/raul-bautista", area: "personagens", title: "Raul Bautista", summary: "Ladrão de bancos experiente que busca golpes cada vez mais arriscados.", status: "Oficial", source: "game", paragraphs: ["A apresentação oficial descreve Raul como confiante, carismático e experiente em assaltos a banco. Seu apetite por riscos maiores é um traço da descrição pública, mas esta ficha não presume missões específicas ou consequências narrativas ainda não documentadas aqui."], related: ["/historias", "/personagens/lucia"] },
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

const editorialAreas: Record<string, string> = {
  personagem: "personagens", narrativa: "historias", regiao: "locais", missao: "missoes",
  mecanica: "mecanicas", veiculo: "veiculos", equipamento: "armas", atividade: "atividades",
  bug: "descobertas/bugs", descoberta: "descobertas/misterios", cheat: "descobertas/cheats",
  colecionavel: "colecionaveis", guia: "guias", noticia: "atualizacoes",
};
const canonical = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const previous = entries.filter((entry) => Boolean(entry.source));
const editorialPaths = new Map(publishedRecords.map((record) => {
  const area = editorialAreas[record.tipo];
  const match = previous.find((entry) => entry.area === area && canonical(entry.title) === canonical(record.titulo));
  return [record.id, match?.path ?? `/${area}/${record.id}`] as const;
}));
const editorialEntries: Entry[] = publishedRecords.map((record) => ({
  path: editorialPaths.get(record.id)!, area: editorialAreas[record.tipo], title: record.titulo,
  summary: record.spoiler > 0 ? `Conteúdo com spoiler de nível ${record.spoiler}. Revele a ficha para ler.` : record.resumo,
  status: record.estado === "oficial" || record.estado === "corrigido-segundo-rockstar" ? "Oficial" : record.estado === "relato-comunitario" ? "Em investigação" : "Editorial",
  editorialState: record.estado, editorialId: record.id, tags: record.tags, date: record.publicado_em,
  paragraphs: record.spoiler > 0 ? [] : record.corpo.split(/\n\s*\n/).filter(Boolean),
  spoiler: record.spoiler > 0 ? { level: record.spoiler as 1 | 2 | 3, text: `${record.resumo}\n\n${record.corpo}` } : undefined,
  sourceIds: record.fontes, mediaIds: record.midias,
  related: [...new Set([...record.relacionados, ...record.tags.filter((tag) => recordById.has(tag))])].flatMap((id) => editorialPaths.has(id) && recordById.has(id) ? [editorialPaths.get(id)!] : []),
}));
const editorialByPath = new Map(editorialEntries.map((entry) => [entry.path, entry]));
entries = [...previous.map((entry) => editorialByPath.get(entry.path) ?? entry), ...editorialEntries.filter((entry) => !previous.some((old) => old.path === entry.path))];
export { editorial, publicVisuals, publicVideos };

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
  const records = entries.map((entry) => ({
    path: entry.path, title: entry.spoiler ? `Ficha protegida · ${areas[entry.area]?.title ?? entry.area}` : entry.title,
    summary: entry.spoiler ? `Spoiler de nível ${entry.spoiler.level}.` : entry.summary, area: entry.area,
    searchText: entry.spoiler ? "" : `${entry.paragraphs.join(" ")} ${(entry.tags ?? []).join(" ")} ${entry.editorialState ?? entry.status} ${(entry.related ?? []).flatMap((path) => { const target = getEntry(path); return target && !target.spoiler ? [target.title, areas[target.area]?.title ?? target.area] : []; }).join(" ")}`,
  }));
  const sections = areaValues.map(({ path, title, summary }) => ({ path, title, summary, area: path.slice(1), searchText: "" }));
  return [...records, ...sections].filter((record) =>
    (!kind || record.area === kind || record.area.startsWith(`${kind}/`)) &&
    words.every((word) => normalize(`${record.title} ${record.summary} ${record.area} ${record.searchText}`).includes(word))
  );
}
