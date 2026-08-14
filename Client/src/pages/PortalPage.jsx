import { useState } from 'react';
import AmbientBackground from '../components/AmbientBackground';
import TopBar from '../components/TopBar';
import Masthead from '../components/Masthead';
import SectionNav from '../components/SectionNav';
import YearTabs from '../components/YearTabs';
import BranchGrid from '../components/BranchGrid';
import ResourceModal from '../components/ResourceModal';
import Toast, { useToast } from '../components/Toast';
import { YEARS } from '../data/constants';

export default function PortalPage() {
  const [currentYear, setCurrentYear] = useState(2);
  const [modal, setModal] = useState(null); // { branch, resources }
  const { message, visible, showToast } = useToast();

  const yearLabel = YEARS.find((y) => y.id === currentYear)?.label || '';

  const openModal = (branch, resources) => {
    setModal({ branch, resources });
  };

  const closeModal = () => setModal(null);

  return (
    <>
      <AmbientBackground />

      <div className="relative z-10 max-w-270 mx-auto px-4 sm:px-6 pb-20">
        <TopBar />
        <Masthead />
        <SectionNav showToast={showToast} />

        {/* Notes Section */}
        <main>
          <YearTabs currentYear={currentYear} onYearChange={setCurrentYear} />

          <p className="text-center text-[12px] sm:text-[13px] text-navy-mid tracking-[0.06em] uppercase my-5 sm:my-7">
            {yearLabel} · choose your branch
          </p>

          <BranchGrid
            currentYear={currentYear}
            showToast={showToast}
            onOpenModal={openModal}
          />
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 sm:mt-16 text-[11.5px] sm:text-[12.5px] text-navy-mid tracking-tight px-2">
          Maintained by the VJTI Academics Vertical · links open your branch's notes in Google Drive
        </footer>
      </div>

      {/* Modal */}
      {modal && (
        <ResourceModal
          branch={modal.branch}
          resources={modal.resources}
          currentYear={currentYear}
          onClose={closeModal}
        />
      )}

      {/* Toast */}
      <Toast message={message} visible={visible} />
    </>
  );
}
