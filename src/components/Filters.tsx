
import YearRange from "./YearRange";
import GenresFilter from "./GenresFilter";
import RatingFilter from "./RatingFilter";

export interface FiltersData {
  genres: string[];
  yearMin: string;
  yearMax: string;
  minRating: string;
}

interface FiltersProps {
  filters: FiltersData;
  onChange: (filters: FiltersData) => void;
}

export default function Filters({ filters, onChange }: FiltersProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-full mb-6 justify-items-center">
      {/* Géneros */}
      <GenresFilter
        selected={filters.genres}
        onChange={(newGenres) => onChange({ ...filters, genres: newGenres })}
      />

      {/* Año (rango doble) */}
      <YearRange
        values={[
          Number(filters.yearMin || 2000),
          Number(filters.yearMax || new Date().getFullYear()),
        ]}
        onChange={([min, max]) =>
          onChange({
            ...filters,
            yearMin: String(min),
            yearMax: String(max),
          })
        }
      />

      {/* Rating mínimo */}
      <RatingFilter
        value={filters.minRating}
        onChange={(rating) => onChange({ ...filters, minRating: rating })}
      />
    </div>
  );
}
