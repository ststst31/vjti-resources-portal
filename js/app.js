  // ---------------------------------------------------------------
  // EDIT HERE: internship prep resources drive link. Clicking the
  // "Internship prep resources" tab opens this in a new tab.
  // ---------------------------------------------------------------
  const INTERNSHIP_PREP_LINK = "https://docs.google.com/document/d/13GAHXEc_JFMsh4weVrSA-WRCGm8dCO0RMPDC6mHurpc/edit?usp=sharing";

  // ---------------------------------------------------------------
  // BRANCHES: the same 9 boxes are shown for every year.
  // ---------------------------------------------------------------
  const BRANCHES = [
    { code: "COMP",  name: "Computer Engineering" },
    { code: "IT",    name: "Information Technology" },
    { code: "ELEC",  name: "Electrical Engineering" },
    { code: "ETRX",  name: "Electronics Engineering" },
    { code: "EXTC",  name: "Electronics & Telecommunication Engg." },
    { code: "MECH",  name: "Mechanical Engineering" },
    { code: "CIVIL", name: "Civil Engineering" },
    { code: "PROD",  name: "Production Engineering" },
    { code: "TEXT",  name: "Textile Engineering" },
  ];

  const YEARS = [
    { id: 1, label: "First Year" },
    { id: 2, label: "Second Year" },
    { id: 3, label: "Third Year" },
    { id: 4, label: "Fourth Year" },
  ];

  // ---------------------------------------------------------------
  // EDIT HERE: add drive links per year > branch code.
  // Each branch can hold one or more labelled resource links
  // (e.g. subject-wise or semester-wise folders).
  // Leave a branch's array empty ([]) if notes aren't uploaded yet.
  // ---------------------------------------------------------------
  const NOTES = {
    1: {},
    2: {
      COMP: [
        { label: "SY COMP Notes", link: "https://drive.google.com/drive/folders/1jcaFihuUBcE0U8w4_e-e8jahABKaGmKj" },
      ],
      IT: [
        { label: "SY IT Notes", link: "https://drive.google.com/drive/folders/1yuyhDMoSsTO4bEhE-adSSGmg7aZhD1yR" },
      ],
      ELEC: [
        { label: "SY ELEC Notes", link: "https://drive.google.com/drive/folders/1KSCqptsSPjh8yzpO_Qe2LaQfN_B-l367" },
      ],
      ETRX: [
        { label: "SY ETRX Notes", link: "https://drive.google.com/drive/folders/1yDx8zshr0lOLtcJ8P4scB1VRNm7XfYeP" },
      ],
      EXTC: [
        { label: "SY EXTC Notes", link: "https://drive.google.com/drive/folders/19WGMcTLnPPikWUFHtdVRiWGtWEc-jpDb" },
      ],
    },
    3: {},
    4: {},
  };

  let currentYear = 2;

  const yearRow = document.getElementById('yearRow');
  const sectionLabel = document.getElementById('sectionLabel');
  const grid = document.getElementById('branchGrid');
  const toast = document.getElementById('toast');
  const overlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalSub = document.getElementById('modalSub');
  const modalLinks = document.getElementById('modalLinks');
  const modalClose = document.getElementById('modalClose');
  const notesTab = document.getElementById('notesTab');
  const internshipTab = document.getElementById('internshipTab');
  let toastTimer = null;

  function showToast(msg){
    clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function openModal(branch, resources){
    modalTitle.textContent = branch.name;
    modalSub.textContent = `${YEARS.find(y => y.id === currentYear).label} · notes & resources`;
    modalLinks.innerHTML = '';
    resources.forEach(r => {
      const a = document.createElement('a');
      a.className = 'resource-link';
      a.href = r.link;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.innerHTML = `<span>${r.label}</span><span>&#8594;</span>`;
      modalLinks.appendChild(a);
    });
    overlay.classList.add('show');
  }
  modalClose.addEventListener('click', () => overlay.classList.remove('show'));
  overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.classList.remove('show'); });

  function renderYearTabs(){
    yearRow.innerHTML = '';
    YEARS.forEach(y => {
      const pill = document.createElement('span');
      pill.className = 'year-pill' + (y.id === currentYear ? ' active' : '');
      pill.textContent = y.label;
      pill.addEventListener('click', () => {
        currentYear = y.id;
        renderYearTabs();
        renderBranchGrid();
      });
      yearRow.appendChild(pill);
    });
    sectionLabel.textContent = `${YEARS.find(y => y.id === currentYear).label} · choose your branch`;
  }

  function renderBranchGrid(){
    grid.innerHTML = '';
    BRANCHES.forEach(branch => {
      const resources = (NOTES[currentYear] && NOTES[currentYear][branch.code]) || [];

      const card = document.createElement('div');
      card.className = 'branch-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');

      card.innerHTML = `
        <span class="branch-code">${branch.code}</span>
        <span class="branch-name">${branch.name}</span>
        <span class="branch-foot">
          <span>Open notes</span>
          <svg class="arrow" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
      `;

      const activate = () => {
        if (resources.length === 0){
          showToast(`${branch.name} notes are being added, check back soon.`);
        } else if (resources.length === 1){
          window.open(resources[0].link, '_blank', 'noopener,noreferrer');
        } else {
          openModal(branch, resources);
        }
      };

      card.addEventListener('click', activate);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });

      grid.appendChild(card);
    });
  }

  // ---------------------------------------------------------------
  // Section tabs: Notes shows the year/branch picker in place.
  // Internship prep resources is an outbound action — it opens the
  // shared drive folder in a new tab rather than switching views.
  // ---------------------------------------------------------------
  notesTab.addEventListener('click', () => {
    notesTab.classList.add('active');
    internshipTab.classList.remove('active');
  });

  internshipTab.addEventListener('click', () => {
    if (!INTERNSHIP_PREP_LINK || INTERNSHIP_PREP_LINK.indexOf('YOUR_INTERNSHIP_FOLDER_ID') !== -1){
      showToast('Internship prep resources link is being added, check back soon.');
      return;
    }
    window.open(INTERNSHIP_PREP_LINK, '_blank', 'noopener,noreferrer');
  });

  // ---------------------------------------------------------------
  // Scroll reveal: fades sections in as they enter the viewport.
  // Runs once per element, then stops observing it.
  // ---------------------------------------------------------------
  function initReveal(){
    const targets = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)){
      targets.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    targets.forEach(el => io.observe(el));
  }

  renderYearTabs();
  renderBranchGrid();
