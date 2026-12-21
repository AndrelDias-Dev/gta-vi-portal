import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";

const base = JSON.parse(await readFile(new URL("../src/data/editorial/BASE-EDITORIAL-LITOREA.json", import.meta.url)));
const origin = process.env.EDITORIAL_TEST_ORIGIN ?? "http://127.0.0.1:3000";

async function page(path) {
  const response = await fetch(new URL(path, origin));
  return { status: response.status, html: await response.text() };
}

test("base editorial contém referências íntegras", () => {
  const ids = new Set(base.registros.map((record) => record.id));
  const media = new Set([...base.referencias_visuais, ...base.videos].map((item) => item.id));
  assert.equal(ids.size, base.registros.length);
  for (const record of base.registros) {
    for (const id of record.fontes) assert.ok(base.fontes[id], `${record.id}: ${id}`);
    for (const id of record.relacionados) assert.ok(ids.has(id), `${record.id}: ${id}`);
    for (const id of record.midias) assert.ok(media.has(id), `${record.id}: ${id}`);
  }
});

test("registros entram nas páginas e na busca", async () => {
  const entry = await page("/personagens/wyman");
  assert.equal(entry.status, 200);
  assert.match(entry.html, /Ficha protegida/);
  const search = await page("/buscar?q=Wyman");
  assert.equal(search.status, 200);
  assert.doesNotMatch(search.html, /href="\/personagens\/wyman"/);
  const filtered = await page("/personagens?spoiler=2&ordem=titulo");
  assert.match(filtered.html, /resultado/);
});

test("spoiler requer revelação e quarentena permanece inacessível", async () => {
  const hidden = await page("/personagens/wyman");
  assert.match(hidden.html, /Revelar spoiler/);
  assert.doesNotMatch(hidden.html, /O perfil de Billy na GTABase menciona Wyman/);
  const revealed = await page("/personagens/wyman?revelar=1");
  assert.match(revealed.html, /O perfil de Billy na GTABase menciona Wyman/);
  const quarantined = await page("/descobertas/misterios/cao-no-jet-ski");
  assert.equal(quarantined.status, 404);
  const search = await page("/buscar?q=cao-no-jet-ski");
  assert.doesNotMatch(search.html, /href="\/descobertas\/misterios\/cao-no-jet-ski"/);
});

test("índices editoriais estão disponíveis por categoria", async () => {
  for (const category of ["personagens","locais","missoes","mecanicas","atividades","veiculos","armas","descobertas/bugs","descobertas/misterios","colecionaveis","guias","atualizacoes","descobertas/cheats"]) {
    const result = await page(`/${category}`);
    assert.equal(result.status, 200, category);
    assert.match(result.html, /Aplicar filtros/, category);
  }
});

test("filtros e estados editoriais alteram os resultados", async () => {
  const all = await page("/personagens");
  assert.match(all.html, /21<!-- --> <!-- -->registros publicados/);
  const filtered = await page("/personagens?estado=relato-comunitario&spoiler=2&ordem=titulo");
  assert.equal(filtered.status, 200);
  assert.match(filtered.html, /Aplicar filtros/);
  assert.doesNotMatch(filtered.html, /21 resultados/);
  const noSource = await page("/descobertas/o-misterio-do-farol");
  assert.equal(noSource.status, 404);
});

test("busca inclui relações públicas sem vazar identidades protegidas", async () => {
  const related = await page("/buscar?q=Brian+Heder&tipo=personagens");
  assert.match(related.html, /href="\/personagens\/jason"/);
  assert.match(related.html, /href="\/personagens\/brian-heder"/);
  const protectedResult = await page("/buscar?q=Wyman");
  assert.doesNotMatch(protectedResult.html, /href="\/personagens\/wyman"/);
});

test("Acervo e Home encaminham às fichas essenciais", async () => {
  const archive = await page("/arquivo");
  assert.equal(archive.status, 200);
  assert.match(archive.html, /Leonida, em contexto/);
  assert.match(archive.html, /Refinar consulta/);
  assert.match(archive.html, /href="\/personagens\/jason"/);
  assert.match(archive.html, /href="\/locais\/vice-city"/);
  assert.match(archive.html, /href="\/guias\/edicoes-e-plataformas"/);
  const home = await page("/");
  assert.match(home.html, /Explorar todos os percursos do acervo/);
  const group = await page("/buscar?grupo=mundo&tipo=personagens&estado=oficial&spoiler=0");
  assert.equal(group.status, 200);
  assert.match(group.html, /Pessoas e lugares/);
  assert.match(group.html, /Jason Duval/);
  assert.doesNotMatch(group.html, /href="\/locais\/vice-city"/);
});

test("fichas essenciais apresentam blocos específicos e fontes", async () => {
  for (const [path, label] of [
    ["/personagens/jason", "PERFIL BIOGRÁFICO"],
    ["/locais/vice-city", "O território nas fontes"],
    ["/descobertas/bugs/falha-de-salvamento-automatico", "FICHA DE OCORRÊNCIA"],
    ["/guias/edicoes-e-plataformas", "Objetivo, requisitos e observações"],
  ]) {
    const result = await page(path);
    assert.equal(result.status, 200, path);
    assert.match(result.html, new RegExp(label), path);
    assert.match(result.html, /Fontes consultadas/, path);
  }
});

test("relações contextuais, guia e notícia usam dados publicados", async () => {
  const character = await page("/personagens/jason");
  assert.match(character.html, /Pessoas e caminhos/);
  assert.match(character.html, /href="\/locais\/leonida-keys"/);
  const guide = await page("/guias/edicoes-e-plataformas");
  assert.match(guide.html, /Escopo deste guia/);
  const news = await page("/atualizacoes/gta-vi-chega-ao-ps5-e-xbox-series-x-s");
  assert.match(news.html, /REGISTRO DATADO/);
});

test("biblioteca de cheats separa registros e filtra sem simular confirmação", async () => {
  const hidden = await page("/descobertas/cheats");
  assert.equal(hidden.status, 200);
  assert.match(hidden.html, /Dois registros/);
  assert.match(hidden.html, /Nenhum código confirmado oficialmente/);
  assert.doesNotMatch(hidden.html, /Código de dinheiro/);
  const revealed = await page("/descobertas/cheats?revelar=1");
  assert.match(revealed.html, /Código de dinheiro/);
  assert.match(revealed.html, /Códigos e efeitos/);
  const platform = await page("/descobertas/cheats?revelar=1&plataforma=PlayStation");
  assert.match(platform.html, /registro encontrado/);
  assert.doesNotMatch(platform.html, /href="\/descobertas\/cheats\/codigos-e-efeitos"/);
  const effect = await page("/descobertas/cheats?revelar=1&efeito=progresso");
  assert.match(effect.html, /href="\/descobertas\/cheats\/codigos-e-efeitos"/);
  assert.doesNotMatch(effect.html, /href="\/descobertas\/cheats\/codigo-de-dinheiro"/);
  const search = await page("/descobertas/cheats?revelar=1&q=dinheiro");
  assert.match(search.html, /href="\/descobertas\/cheats\/codigo-de-dinheiro"/);
  assert.doesNotMatch(search.html, /href="\/descobertas\/cheats\/codigos-e-efeitos"/);
});

test("cheat com spoiler protege comando e fontes até a revelação", async () => {
  const path = "/descobertas/cheats/codigo-de-dinheiro";
  const hidden = await page(path);
  assert.equal(hidden.status, 200);
  assert.match(hidden.html, /Comando e efeito protegidos/);
  assert.doesNotMatch(hidden.html, /SEQUÊNCIA DIRECIONAL/);
  assert.doesNotMatch(hidden.html, /Copiar transcrição/);
  assert.doesNotMatch(hidden.html, /PowerPyx/);
  const revealed = await page(`${path}?revelar=1`);
  assert.match(revealed.html, /SEQUÊNCIA DIRECIONAL/);
  assert.match(revealed.html, /Copiar transcrição/);
  assert.match(revealed.html, /PlayStation/);
  assert.match(revealed.html, /Xbox/);
  assert.match(revealed.html, /Fontes, verificação e histórico/);
  assert.match(revealed.html, /Sem mídia verificável/);
});

test("panorama sem comando mostra ausência e não oferece cópia", async () => {
  const result = await page("/descobertas/cheats/codigos-e-efeitos?revelar=1");
  assert.equal(result.status, 200);
  assert.match(result.html, /NENHUMA SEQUÊNCIA CADASTRADA/);
  assert.match(result.html, /Não há comando individual/);
  assert.doesNotMatch(result.html, /Copiar transcrição/);
});
