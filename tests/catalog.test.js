import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

import { GENEROS, PLATAFORMAS, MODELOS_NEGOCIO } from "../src/utils/enums.js";
import { filterGames, getTopRatedGames } from "../src/utils/catalogFilters.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const db = JSON.parse(
  readFileSync(resolve(__dirname, "../src/assets/data.json"), "utf-8")
);

describe("IGDb Catalog Data Integrity", () => {
  it("contains populated games, developers, users, and reviews datasets", () => {
    assert.ok(Array.isArray(db.jogos) && db.jogos.length >= 100);
    assert.ok(Array.isArray(db.desenvolvedoras) && db.desenvolvedoras.length > 0);
    assert.ok(Array.isArray(db.usuarios) && db.usuarios.length > 0);
    assert.ok(Array.isArray(db.avaliacoes) && db.avaliacoes.length > 0);
  });

  it("ensures every game has unique ID, title, valid developer reference, and rating in [0, 10]", () => {
    const devIds = new Set(db.desenvolvedoras.map((d) => d.id));
    const seenIds = new Set();

    for (const game of db.jogos) {
      assert.ok(game.id, "Game missing id");
      assert.ok(!seenIds.has(game.id), `Duplicate game id: ${game.id}`);
      seenIds.add(game.id);

      assert.ok(typeof game.titulo === "string" && game.titulo.trim().length > 0);
      assert.ok(devIds.has(game.desenvolvedoraId), `Unknown developer ${game.desenvolvedoraId} on ${game.id}`);
      assert.ok(Array.isArray(game.generos) && game.generos.length > 0);
      assert.ok(Array.isArray(game.plataformas) && game.plataformas.length > 0);
      assert.ok(game.notaMedia >= 0 && game.notaMedia <= 10, `Invalid rating on ${game.id}`);
    }
  });

  it("exports valid genre, platform, and business model enums", () => {
    assert.ok(GENEROS.includes("RPG"));
    assert.ok(PLATAFORMAS.includes("PC"));
    assert.deepEqual(
      MODELOS_NEGOCIO.map((m) => m.value),
      ["todos", "gratuito", "pago"]
    );
  });
});

describe("Catalog Multi-Criteria Filtering & Ranking", () => {
  it("filters games by title query case-insensitively", () => {
    const results = filterGames(db.jogos, { query: "last of us" });
    assert.ok(results.length >= 1);
    assert.ok(results.some((g) => g.titulo.includes("The Last of Us")));
  });

  it("filters games by genre, platform, and minimum rating", () => {
    const results = filterGames(db.jogos, {
      genres: ["RPG"],
      platforms: ["PC"],
      minRating: 9.0,
    });
    assert.ok(results.length > 0);
    for (const g of results) {
      assert.ok(g.generos.includes("RPG"));
      assert.ok(g.plataformas.includes("PC"));
      assert.ok(g.notaMedia >= 9.0);
    }
  });

  it("filters games by business model", () => {
    const freeGames = filterGames(db.jogos, { businessModel: "gratuito" });
    for (const g of freeGames) {
      assert.equal(g.modeloNegocio, "gratuito");
    }
  });

  it("returns top rated games in descending order", () => {
    const top10 = getTopRatedGames(db.jogos, 10);
    assert.equal(top10.length, 10);
    for (let i = 1; i < top10.length; i++) {
      assert.ok(top10[i - 1].notaMedia >= top10[i].notaMedia);
    }
  });
});
