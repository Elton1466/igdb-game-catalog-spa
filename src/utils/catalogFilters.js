/**
 * Pure multi-criteria filtering and ranking helpers for the IGDb catalog.
 */

export function filterGames(
  games,
  {
    query = "",
    genres = [],
    platforms = [],
    businessModel = "todos",
    minRating = 0,
  } = {}
) {
  const normalizedQuery = query.trim().toLowerCase();

  return games.filter((game) => {
    if (normalizedQuery) {
      const titleMatch = (game.titulo || "").toLowerCase().includes(normalizedQuery);
      const synopsisMatch = (game.sinopse || "").toLowerCase().includes(normalizedQuery);
      if (!titleMatch && !synopsisMatch) return false;
    }

    if (genres.length > 0) {
      const gameGenres = game.generos || [];
      if (!genres.every((g) => gameGenres.includes(g))) return false;
    }

    if (platforms.length > 0) {
      const gamePlatforms = game.plataformas || [];
      if (!platforms.some((p) => gamePlatforms.includes(p))) return false;
    }

    if (businessModel && businessModel !== "todos") {
      if (game.modeloNegocio !== businessModel) return false;
    }

    if (typeof minRating === "number" && minRating > 0) {
      if ((game.notaMedia ?? 0) < minRating) return false;
    }

    return true;
  });
}

export function getTopRatedGames(games, limit = 10) {
  return [...games]
    .sort((a, b) => (b.notaMedia ?? 0) - (a.notaMedia ?? 0))
    .slice(0, limit);
}
