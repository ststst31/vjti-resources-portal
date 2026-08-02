import { useEffect, useRef } from 'react';
import vjtiLogo from '../assets/vjti-logo.png';

export default function Masthead() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <header ref={ref} className="reveal text-center pt-12 pb-5">
      {/* Crest */}
      <div className="w-[104px] h-[104px] mx-auto mb-5 rounded-2xl overflow-hidden border border-navy-soft shadow-[0_14px_30px_rgba(15,42,71,0.12)]">
        <img src={vjtiLogo} alt="VJTI logo" className="w-full h-full object-cover" />
      </div>

      <div className="font-sans text-[13px] tracking-[0.14em] uppercase text-navy-mid mb-3.5">
        Veermata Jijabai Technological Institute
      </div>

      <h1 className="font-serif font-bold text-[clamp(2.6rem,7vw,4rem)] tracking-tight uppercase text-navy whitespace-nowrap mb-3">
        Resource portal
      </h1>

      <p className="text-[13.5px] tracking-[0.12em] uppercase text-navy-mid">
        An initiative by Academics Vertical
      </p>
    </header>
  );
}
