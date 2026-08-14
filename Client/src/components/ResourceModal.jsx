import { YEARS } from '../data/constants';

export default function ResourceModal({ branch, resources, currentYear, onClose }) {
  if (!branch) return null;

  const yearLabel = YEARS.find((y) => y.id === currentYear)?.label || '';

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="modal-backdrop fixed inset-0 bg-navy/35 backdrop-blur-[6px] flex items-center justify-center z-200 p-4 sm:p-6"
      onClick={handleOverlayClick}
    >
      <div className="modal-slide-up max-w-[calc(100vw-2rem)] sm:max-w-105 w-full max-h-[80vh] sm:max-h-[70vh] overflow-y-auto p-5 sm:p-6.5 rounded-[14px] border border-navy-soft bg-cream shadow-[0_24px_50px_rgba(15,42,71,0.2)]">
        <div className="font-serif font-semibold text-[1.25rem] mb-1 text-navy">
          {branch.name}
        </div>

        <p className="text-[12.5px] text-navy-mid mb-5">
          {yearLabel} · notes &amp; resources
        </p>

        <div>
          {resources.map((r, i) => (
            <a
              key={i}
              href={r.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-3.25 px-4 mb-2 rounded-[10px] border border-navy-soft bg-light-blue-tint text-navy no-underline text-sm transition-colors duration-200 hover:bg-light-blue-tint-strong hover:border-navy-mid"
            >
              <span>{r.label}</span>
              <span>→</span>
            </a>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full py-2.5 rounded-[10px] border border-navy-soft bg-transparent text-navy-mid text-[13px] cursor-pointer hover:text-navy hover:border-navy-mid transition-colors duration-200"
        >
          Close
        </button>
      </div>
    </div>
  );
}
