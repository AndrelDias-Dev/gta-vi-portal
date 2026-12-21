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
