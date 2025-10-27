import { useEffect, useState } from "react";
import Filters, { type FiltersData } from "./components/Filters";
import MovieSwiper from "./components/MovieSwiper";
import { fetchMovies, type Movie } from "./lib/tmdb";

export default function App() {
  const [filters, setFilters] = useState<FiltersData>({
    genres: [],
    yearMin: "1900",
    yearMax: String(new Date().getFullYear()),
    minRating: "",
  });

  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [endReached, setEndReached] = useState(false);

  const loadMovies = async () => {
    setLoading(true);
    setEndReached(false);
    try {
      console.log("loadMovies");
      const pool = await fetchMovies(filters, 100, 12);
      setMovies(pool);
    } catch (error) {
      console.error(error);
      setMovies([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (movies.length === 0) return; 
    const handler = setTimeout(() => {
      loadMovies();
    }, 700);
    return () => clearTimeout(handler);
  }, [filters]);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8">
      {movies.length === 0 && !loading && (
        <div className="flex flex-col items-center justify-center min-h-screen">
          <button
            onClick={loadMovies}
            className="btn btn-primary mt-4 mb-4 rounded-xl"
          >
            Obtener películas 🎬
          </button>
        </div>
      )}

      {loading && <p className="text-gray-500 min-h-screen">Cargando películas...</p>}

      {movies.length > 0 && !loading && (
        <MovieSwiper movies={movies} onEnd={() => setEndReached(true)}/>
      )}

      {endReached && (
        <p className="mt-6 text-gray-500">
          No hay más películas. Cambia los filtros para buscar nuevas 🎬
        </p>
      )}

      <h1 className="text-2xl font-bold text-white mb-4 mt-8">
        Filtros de búsqueda
      </h1>
      <Filters filters={filters} onChange={setFilters} />
    </main>
  );
}
