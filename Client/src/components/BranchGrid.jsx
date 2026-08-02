import BranchCard from './BranchCard';
import { BRANCHES, NOTES } from '../data/constants';

export default function BranchGrid({ currentYear, showToast, onOpenModal }) {
  return (
    <div className="grid grid-cols-3 gap-[18px] max-[880px]:grid-cols-2 max-[480px]:grid-cols-1">
      {BRANCHES.map((branch) => {
        const resources = (NOTES[currentYear] && NOTES[currentYear][branch.code]) || [];

        const activate = () => {
          if (resources.length === 0) {
            showToast(`${branch.name} notes are being added, check back soon.`);
          } else if (resources.length === 1) {
            window.open(resources[0].link, '_blank', 'noopener,noreferrer');
          } else {
            onOpenModal(branch, resources);
          }
        };

        return (
          <BranchCard
            key={branch.code}
            branch={branch}
            resources={resources}
            onActivate={activate}
          />
        );
      })}
    </div>
  );
}
