import { YEARS } from '../data/constants';

export default function YearTabs({ currentYear, onYearChange }) {
  return (
    <div className="flex justify-center gap-2.5 flex-wrap mb-2">
      {YEARS.map((y) => (
        <span
          key={y.id}
          onClick={() => onYearChange(y.id)}
          className={`font-mono text-[11px] sm:text-[12.5px] tracking-wider py-2 sm:py-2.5 px-3.5 sm:px-4.5 rounded-full border cursor-pointer select-none transition-all duration-200 hover:-translate-y-px hover:border-navy-mid ${
            y.id === currentYear
              ? 'bg-navy text-cream border-navy font-semibold'
              : 'bg-light-blue-tint text-navy-mid border-navy-soft'
          }`}
        >
          {y.label}
        </span>
      ))}
    </div>
  );
}
