// src/lib/tmdb.ts
const TMDB_KEY = import.meta.env.VITE_TMDB_KEY;

export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
}

export interface FiltersData {
  genres: string[];
  yearMin: string;
  yearMax: string;
  minRating: string;
}

/**
 * Obtiene un pool "aleatorio" de películas según filtros.
 * - needed: cuántas películas quieres en el pool final (por defecto 60).
 * - maxPagesSample: límite de páginas a consultar (evita muchas requests).
 */
export async function fetchMovies(
  filters: FiltersData,
  needed = 60,
  maxPagesSample = 10
): Promise<Movie[]> {
  const baseParams = new URLSearchParams({
    language: "es-ES",
    sort_by: "popularity.desc",
    include_adult: "false",
    include_video: "false",
    page: "1",
  });

  if (filters.genres.length > 0)
    baseParams.set("with_genres", filters.genres.join(","));
  if (filters.yearMin)
    baseParams.set("primary_release_date.gte", `${filters.yearMin}-01-01`);
  if (filters.yearMax)
    baseParams.set("primary_release_date.lte", `${filters.yearMax}-12-31`);
  if (filters.minRating) baseParams.set("vote_average.gte", filters.minRating);

  const headers = {
    Authorization: `Bearer ${TMDB_KEY}`,
    "Content-Type": "application/json",
  };

  try {
    // 1) Primera petición (page=1) para obtener total_pages y resultados iniciales
    const firstRes = await fetch(
      `https://api.themoviedb.org/3/discover/movie?${baseParams.toString()}`,
      { headers }
    );
    if (!firstRes.ok) throw new Error("Error al obtener películas (primera página)");
    const firstData = await firstRes.json();

    const results: Movie[] = Array.isArray(firstData.results) ? [...firstData.results] : [];

    if (results.length === 0) return [];

    // 2) Determinar cuántas páginas necesitamos (cada página tiene ~20 items)
    const totalPagesAvailable = Math.max(1, Math.min(firstData.total_pages || 1, 500)); // TMDB limita 500
    const neededPages = Math.ceil(needed / 20);

    // limitar cuántas páginas en total vamos a pedir (incluyendo la primera)
    const pagesToFetchCount = Math.min(neededPages, maxPagesSample, totalPagesAvailable);

    // Si solo necesitamos la primera página, devolvemos pool aleatorio de esa página
    if (pagesToFetchCount <= 1) {
      return shuffleAndSlice(results, needed);
    }

    // 3) Generar páginas aleatorias (excluyendo la 1 ya obtenida)
    const pagesSet = new Set<number>();
    pagesSet.add(1); // ya obtenido

    // posibles páginas entre 1 y totalPagesAvailable
    while (pagesSet.size < pagesToFetchCount) {
      const p = Math.floor(Math.random() * totalPagesAvailable) + 1;
      pagesSet.add(p);
    }

    const pagesToFetch = Array.from(pagesSet).filter((p) => p !== 1); // ya tenemos 1

    // 4) Hacer peticiones en paralelo para las páginas seleccionadas
    const pageFetches = pagesToFetch.map(async (pageNum) => {
      const params = new URLSearchParams(baseParams.toString());
      params.set("page", String(pageNum));
      const r = await fetch(`https://api.themoviedb.org/3/discover/movie?${params}`, {
        headers,
      });
      if (!r.ok) return null;
      const d = await r.json();
      return Array.isArray(d.results) ? d.results : [];
    });

    const pagesResults = await Promise.all(pageFetches);
    for (const pr of pagesResults) {
      if (pr && pr.length) {
        for (const mv of pr) {
          // evitar duplicados por id
          if (!results.find((x) => x.id === mv.id)) results.push(mv);
          if (results.length >= needed) break;
        }
      }
      if (results.length >= needed) break;
    }

    // 5) Mezclar y recortar al tamaño 'needed'
    return shuffleAndSlice(results, needed);
  } catch (err: any) {
    console.error("fetchMovies error:", err);
    return [];
  }
}

/** Helpers */
function shuffleAndSlice<T>(arr: T[], limit: number): T[] {
  // Fisher-Yates shuffle
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, Math.min(limit, a.length));
}
