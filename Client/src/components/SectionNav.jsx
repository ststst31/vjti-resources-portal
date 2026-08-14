import { useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { INTERNSHIP_PREP_LINK } from '../data/constants';

export default function SectionNav({ showToast }) {
  const { logout } = useAuth();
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

  const handleInternship = () => {
    if (!INTERNSHIP_PREP_LINK || INTERNSHIP_PREP_LINK.includes('YOUR_INTERNSHIP_FOLDER_ID')) {
      showToast('Internship prep resources link is being added, check back soon.');
      return;
    }
    window.open(INTERNSHIP_PREP_LINK, '_blank', 'noopener,noreferrer');
  };

  return (
    <nav
      ref={ref}
      className="reveal flex items-center justify-center gap-1.5 sm:gap-2 border-b border-navy-soft mb-9 relative flex-wrap pb-0 max-sm:pb-3"
    >
      <button
        id="notesTab"
        className="font-sans text-[13px] sm:text-[14.5px] font-semibold text-navy bg-transparent border-none border-b-2 border-b-navy py-3 sm:py-3.5 px-3 sm:px-4.5 cursor-pointer transition-colors duration-200"
      >
        Notes
      </button>
      <button
        id="internshipTab"
        onClick={handleInternship}
        className="font-sans text-[13px] sm:text-[14.5px] font-medium text-navy-mid bg-transparent border-none border-b-2 border-b-transparent py-3 sm:py-3.5 px-3 sm:px-4.5 cursor-pointer transition-colors duration-200 hover:text-navy"
      >
        Internship prep
        <span className="hidden sm:inline"> resources</span>
      </button>
      <button
        id="signOutBtn"
        onClick={logout}
        className="font-sans text-[11.5px] sm:text-[12.5px] text-navy-mid bg-transparent border border-navy-soft py-1.5 sm:py-2 px-3 sm:px-4 rounded-[10px] cursor-pointer transition-colors duration-200 hover:text-navy hover:border-navy-mid sm:absolute sm:right-0 max-sm:mt-1"
      >
        Sign out
      </button>
    </nav>
  );
}
