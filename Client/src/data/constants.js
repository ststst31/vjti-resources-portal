// ─── Branch and year data ───
export const BRANCHES = [
  { code: 'CS', name: 'Computer Engineering' },
  { code: 'IT', name: 'Information Technology' },
  { code: 'EC', name: 'Electronics Engineering' },
  { code: 'EE', name: 'Electrical Engineering' },
  { code: 'EXTC', name: 'Electronics & Telecommunication Engg.' },
  { code: 'MECH', name: 'Mechanical Engineering' },
  { code: 'CIVIL', name: 'Civil Engineering' },
  { code: 'PROD', name: 'Production Engineering' },
  { code: 'TEXT', name: 'Textile Engineering' },
];

export const YEARS = [
  { id: 1, label: 'First Year' },
  { id: 2, label: 'Second Year' },
  { id: 3, label: 'Third Year' },
  { id: 4, label: 'Fourth Year' },
];

// ─── Notes links per year > branch code ───
export const NOTES = {
  1: {},
  2: {
    CS: [
      { label: 'SY CS Notes', link: 'https://drive.google.com/drive/folders/1jcaFihuUBcE0U8w4_e-e8jahABKaGmKj' },
    ],
    IT: [
      { label: 'SY IT Notes', link: 'https://drive.google.com/drive/folders/1yuyhDMoSsTO4bEhE-adSSGmg7aZhD1yR' },
    ],
    EE: [
      { label: 'SY EE Notes', link: 'https://drive.google.com/drive/folders/1KSCqptsSPjh8yzpO_Qe2LaQfN_B-l367' },
    ],
    EC: [
      { label: 'SY EC Notes', link: 'https://drive.google.com/drive/folders/1yDx8zshr0lOLtcJ8P4scB1VRNm7XfYeP' },
    ],
    EXTC: [
      { label: 'SY EXTC Notes', link: 'https://drive.google.com/drive/folders/19WGMcTLnPPikWUFHtdVRiWGtWEc-jpDb' },
    ],
    TEXT: [
      { label: 'SY TEXTILE Notes', link: 'https://drive.google.com/drive/folders/1UpaVkrRyHO3K4LPPsj5F7ZBSQWDQilqT?usp=drive_link' },
    ],
    MECH: [
      { label: 'SY MECH Notes', link: 'https://drive.google.com/drive/folders/1qx3XZhqJVUTwgfnOU_XYrC_K5CC1sczb?usp=drive_link' },
    ],
  },
  3: {},
  4: {},
};

// ─── Internship prep resources ───
export const INTERNSHIP_PREP_LINK =
  'https://docs.google.com/document/d/13GAHXEc_JFMsh4weVrSA-WRCGm8dCO0RMPDC6mHurpc/edit?usp=sharing';
