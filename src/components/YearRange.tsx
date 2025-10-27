
import { useState } from "react";
import { Range, getTrackBackground } from "react-range";

interface YearRangeProps {
  min?: number;
  max?: number;
  values: number[];
  onChange: (values: number[]) => void;
}

export default function YearRange({
  min = 1900,
  max = new Date().getFullYear(),
  values,
  onChange,
}: YearRangeProps) {
  const [localValues, setLocalValues] = useState(values);

  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="font-medium text-sm">Año de lanzamiento</label>

      <div className="px-2 py-4">
        <Range
          step={1}
          min={min}
          max={max}
          values={localValues}
          onChange={(vals) => {
            setLocalValues(vals);
            onChange(vals);
          }}
          renderTrack={({ props, children }) => (
            <div
              {...props}
              className="h-2 w-full rounded-full"
              style={{
                background: getTrackBackground({
                  values: localValues,
                  colors: ["#000", "#fff", "#000"],
                  min,
                  max,
                }),
              }}
            >
              {children}
            </div>
          )}
          renderThumb={({ props, index }) => {
            const { key, ...rest } = props;
            return (
                <div
                key={key ?? index}
                {...rest}
                className="w-5 h-5 bg-primary rounded-full shadow-md cursor-pointer"
                />
            );
            }}
        />
      </div>

      <div className="flex justify-between text-sm text-white">
        <span className="font-semibold">{localValues[0]}</span>
        <span className="font-semibold">{localValues[1]}</span>
      </div>
    </div>
  );
}
