"use client";

function Month({ label, days, blanks, selectedStart, selectedEnd, disabledFrom }: {
  label: string;
  days: number;
  blanks: number;
  selectedStart?: number;
  selectedEnd?: number;
  disabledFrom?: number;
}) {
  const blankCells: (number | null)[] = Array.from({ length: blanks }, () => null);
  const dayCells: (number | null)[] = Array.from({ length: days }, (_, i) => i + 1);
  const cells: (number | null)[] = [...blankCells, ...dayCells];

  return (
    <div>
      <p className="text-sm font-medium mb-2 text-center">{label}</p>
      <div className="grid grid-cols-7 gap-y-1 text-center text-sm">
        {cells.map((d, i) => {
          if (d === null) return <span key={i} />;
          const isDisabled = disabledFrom !== undefined && d > disabledFrom;
          const isSelected = d === selectedStart || d === selectedEnd;
          const inRange =
            selectedStart !== undefined && selectedEnd !== undefined && d > selectedStart && d < selectedEnd;
          return (
            <button
              type="button"
              key={i}
              disabled={isDisabled}
              aria-label={`${label} ${d}`}
              className={`w-7 h-7 rounded-full mx-auto text-xs flex items-center justify-center transition-colors
                ${isSelected ? "bg-black text-white font-semibold" : ""}
                ${inRange ? "bg-gray-100" : ""}
                ${isDisabled ? "text-gray-300 cursor-not-allowed" : "hover:bg-gray-100"}
              `}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function DatePickerCalendar() {
  return (
    <div className="grid grid-cols-2 gap-6">
      <Month label="October 2026" days={31} blanks={3} selectedStart={18} selectedEnd={23} />
      <Month label="November 2026" days={30} blanks={6} disabledFrom={21} />
    </div>
  );
}
