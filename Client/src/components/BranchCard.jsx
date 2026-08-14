export default function BranchCard({ branch, resources, onActivate }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onActivate();
    }
  };

  return (
    <div
      tabIndex={0}
      role="button"
      onClick={onActivate}
      onKeyDown={handleKeyDown}
      className="relative flex flex-col justify-between gap-5 sm:gap-7 p-[18px_16px] sm:p-[22px_20px] min-h-32 sm:min-h-37.5 rounded-[10px] border border-navy-soft bg-light-blue-tint backdrop-blur-[14px] cursor-pointer text-inherit no-underline transition-all duration-250 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-1 hover:border-navy-mid hover:bg-light-blue-tint-strong hover:shadow-[0_16px_32px_rgba(15,42,71,0.12)] focus-visible:outline-2 focus-visible:outline-navy focus-visible:outline-offset-[3px] group"
    >
      <span className="font-mono text-[11.5px] tracking-widest text-navy-mid">
        {branch.code}
      </span>

      <span className="font-serif font-semibold text-[1.1rem] leading-tight text-navy">
        {branch.name}
      </span>

      <span className="flex items-center justify-between text-[12.5px] text-navy-mid">
        <span>Open notes</span>
        <svg
          className="w-4 h-4 transition-transform duration-250 ease group-hover:translate-x-0.75 group-hover:-translate-y-0.75"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 17L17 7M17 7H9M17 7V15"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>
  );
}
