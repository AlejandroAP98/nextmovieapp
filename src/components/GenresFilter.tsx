
import { useEffect, useState } from "react";

const TMDB_KEY = import.meta.env.VITE_TMDB_KEY;

interface GenresFilterProps {
  selected: string[];
  onChange: (newGenres: string[]) => void;
}

export default function GenresFilter({ selected, onChange }: GenresFilterProps) {
  const [genres, setGenres] = useState<{ id: number; name: string }[]>([]);

  useEffect(() => {
    try {
      async function fetchGenres() {
        const res = await fetch(
          `https://api.themoviedb.org/3/genre/movie/list?language=es-ES`,
          {
            headers: {
              Authorization: `Bearer ${TMDB_KEY}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!res.ok) throw new Error("Error al obtener géneros");

        const data = await res.json();
        setGenres(data.genres);
      }

      fetchGenres();
    } catch (error) {
      console.error(error);
    }
  }, []);

  return (
    <div className="flex flex-col gap-2">
      <label className="block text-sm font-medium">Géneros</label>

      <div className="flex flex-wrap gap-1">
        {genres.map((g) => (
          <input
            key={g.id}
            type="checkbox"
            name="genres"
            aria-label={g.name}
            className={`btn btn-xs ${
              selected.includes(String(g.id)) ? "btn-primary" : "btn-outline"
            }`}
            onChange={() => {
              const newGenres = selected.includes(String(g.id))
                ? selected.filter((id) => id !== String(g.id))
                : [...selected, String(g.id)];
              onChange(newGenres);
            }}
          />
        ))}
      </div>
    </div>
  );
}
