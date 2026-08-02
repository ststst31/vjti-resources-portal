import vjtiLogo from '../assets/vjti-logo.png';

export default function TopBar() {
  return (
    <div className="sticky top-0 z-50 flex items-center justify-center flex-wrap gap-3.5 py-4 px-6 -mx-6 bg-cream/82 backdrop-blur-[12px] border-b border-navy-soft text-center">
      <div className="w-[46px] h-[46px] rounded-[10px] overflow-hidden border border-navy-soft shrink-0">
        <img src={vjtiLogo} alt="VJTI logo" className="w-full h-full object-cover" />
      </div>
      <span className="text-[15px] font-medium tracking-wide text-navy">
        Veermata Jijabai Technological Institute
      </span>
      <a
        href="https://vjti.ac.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[12.5px] font-medium tracking-wide text-navy-mid no-underline border border-navy-soft rounded-full py-1.5 px-3 transition-colors duration-200 hover:text-navy hover:border-navy-mid"
      >
        VJTI Official Site →
      </a>
    </div>
  );
}
