export interface PreviousEdition {
  id: string;
  editionNumber: string;
  title: string;
  year: string;
  location: string;
  theme: string;
  shortDescription: string;
  extendedStory: string;
  partners: string[];
  featuredSpeakers: string[];
  keyHighlights: string[];
  image?: string;
  imageAlt?: string;
}

export const previousEditions: PreviousEdition[] = [
  {
    id: 'she-power-1',
    editionNumber: 'Edition 01',
    title: 'She Power 1.0',
    year: '2020',
    location: 'National Virtual Summit & Hackathon',
    theme: 'From Dialogue to Digital Action',
    shortDescription:
      'Launched with the U.S. Department of State and World Learning, uniting a national hackathon for women-led startups with multi-day leadership dialogues.',
    extendedStory:
      'Inaugurated at a pivotal moment in 2020, She Power 1.0 bridged borders online—bringing together diplomats, cyber-law advocates, police leadership, and startup founders to champion safe digital ecosystems and resilient women-led ventures.',
    partners: ['U.S. Department of State', 'World Learning', 'U.S. Consulate General Chennai'],
    featuredSpeakers: ['Judith Ravin', 'Manoj Abraham IPS', 'Adv. N.S. Nappinai', 'Amitabh Kumar'],
    keyHighlights: [
      'National hackathon spotlighting women-founded technology solutions',
      'Dedicated legal and cyber safety tracks for women online',
      'Cross-sector mentorship linking grassroots founders with global voices',
    ],
  },
  {
    id: 'she-power-2',
    editionNumber: 'Edition 02',
    title: 'She Power 2.0',
    year: '2021',
    location: 'Kozhikode · Ernakulam · Thiruvananthapuram',
    theme: 'Digital Transformation for Regional Entrepreneurs',
    shortDescription:
      'A hybrid three-city capacity program backed by Kerala Startup Mission, guiding South India’s women founders through digital marketing and low-cost tools.',
    extendedStory:
      'Taking the movement directly across northern, central, and southern Kerala, She Power 2.0 delivered practical workshops on digital commerce, verifying online information, and building lean customer acquisition channels.',
    partners: ['Kerala Startup Mission (KSUM)', 'Channeliam Ecosystem Partners'],
    featuredSpeakers: ['Nisha Krishnan', 'Anoop Ambika', 'Regional KSUM Mentors'],
    keyHighlights: [
      'Hybrid regional format spanning Kozhikode, Ernakulam, and Thiruvananthapuram',
      'Practical clinics on low-cost digital storefronts and social marketing',
      'Direct integration with state startup mission support programs',
    ],
  },
  {
    id: 'she-power-3',
    editionNumber: 'Edition 03',
    title: 'She Power 3.0',
    year: '2022',
    location: 'Integrated Startup Complex, Kochi',
    theme: 'Evolution of Women Post-Pandemic',
    shortDescription:
      'Hosted at Kochi’s Integrated Startup Complex, spotlighting cybersecurity career pathways, resilient leadership, and post-pandemic enterprise growth.',
    extendedStory:
      'Returning to high-energy physical gatherings in Kochi, She Power 3.0 examined how women founders and professionals rebuilt after global disruption—placing cybersecurity, executive resilience, and capital confidence front and center.',
    partners: ['Kerala Startup Mission', 'Integrated Startup Complex Kochi', 'Industry & Tech Partners'],
    featuredSpeakers: ['Dr. Dhanya Menon', 'Dr. Saundarya Rajesh', 'Nisha Krishnan'],
    keyHighlights: [
      'Deep-dive cybersecurity career and enterprise protection tracks',
      'Leadership panels on second-career acceleration and executive voice',
      'Live networking between startup builders and institutional mentors',
    ],
  },
  {
    id: 'she-power-2025',
    editionNumber: 'Edition 04',
    title: 'She Power Summit 2025',
    year: '2025',
    location: 'The Renai, Kochi, Kerala',
    theme: 'Inspire. Empower. Connect.',
    shortDescription:
      'A concentrated full-day summit inaugurated by Kerala Finance Minister Shri K.N. Balagopal, combining AI clinics, finance mastery, and holistic wellbeing.',
    extendedStory:
      'Culminating years of community momentum on December 18, 2025 at The Renai Kochi, the fourth edition delivered plug-and-play workshops on money management, applied AI, cyber defense, and enterprise scaling from morning registration through closing roundtables.',
    partners: ['Channeliam', 'Government & Startup Ecosystem Leaders', 'Corporate Partners'],
    featuredSpeakers: [
      'Shri K.N. Balagopal',
      'C.K. Kumaravel',
      'Parveen Hafeez',
      'Dr. Ranjini Raghavan',
      'Vivek Krishna Govind',
    ],
    keyHighlights: [
      'Inaugural keynote championing women’s financial independence and self-reliance',
      'Body, Mind & Boundaries executive wellness session',
      'Actionable afternoon masterclasses on AI productivity and cyber safety',
    ],
    image: '/src/assets/images/summit_auditorium_movement_1796293633740.jpg',
    imageAlt: 'Women delegates gathered inside the She Power auditorium listening to a keynote speaker',
  },
];
