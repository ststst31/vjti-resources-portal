import vjtiLogo from '../assets/vjti-logo.png';

export default function TopBar() {
  return (
    <div className="sticky top-0 z-50 flex items-center justify-center flex-wrap gap-2 sm:gap-3.5 py-3 sm:py-4 px-4 sm:px-6 -mx-4 sm:-mx-6 bg-cream/82 backdrop-blur-md border-b border-navy-soft text-center">
      <div className="w-9 h-9 sm:w-11.5 sm:h-11.5 rounded-[10px] overflow-hidden border border-navy-soft shrink-0">
        <img src={vjtiLogo} alt="VJTI logo" className="w-full h-full object-cover" />
      </div>
      <span className="text-[13px] sm:text-[15px] font-medium tracking-wide text-navy">
        <span className="hidden sm:inline">Veermata Jijabai Technological Institute</span>
        <span className="sm:hidden">VJTI</span>
      </span>
      <a
        href="https://vjti.ac.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[11.5px] sm:text-[12.5px] font-medium tracking-wide text-navy-mid no-underline border border-navy-soft rounded-full py-1 sm:py-1.5 px-2.5 sm:px-3 transition-colors duration-200 hover:text-navy hover:border-navy-mid"
      >
        VJTI Official Site →
      </a>
    </div>
  );
}
