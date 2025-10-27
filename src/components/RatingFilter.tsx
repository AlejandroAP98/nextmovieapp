
interface RatingFilterProps {
  value: string;
  onChange: (rating: string) => void;
}

export default function RatingFilter({ value, onChange }: RatingFilterProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="block text-sm font-medium">Rating mínimo</label>

      <div className="rating rating-sm">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => (
          <input
            key={v}
            type="radio"
            name="rating-min"
            className="mask mask-star-2 bg-yellow-400"
            aria-label={`${v} estrellas`}
            checked={Number(value) === v}
            onChange={() => onChange(String(v))}
          />
        ))}
      </div>
    </div>
  );
}
