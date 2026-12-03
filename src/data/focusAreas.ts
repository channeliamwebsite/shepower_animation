export interface FocusArea {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  editorialQuote: string;
  outcomes: string[];
  image?: string;
  imageAlt?: string;
  videoUrl?: string;
  plateTone: 'mist' | 'steel' | 'deep';
}

export const focusAreas: FocusArea[] = [
  {
    id: 'women-entrepreneurs',
    number: '01',
    title: 'Women Entrepreneurs',
    subtitle: 'Scale, Governance & Market Access',
    description:
      'Equipping established business owners with enterprise scaling frameworks, vendor ecosystem access, and strategic brand positioning.',
    editorialQuote: 'Transitioning founder-led intuition into enduring multi-market institutions.',
    outcomes: [
      'Structuring founder-led operations into scalable organizations',
      'Expanding regional brands into national and export supply chains',
      'Peer roundtables with multi-city enterprise builders',
    ],
    image: '/src/assets/images/focus_entrepreneurs_office_1796294262276.jpg',
    imageAlt: 'Indian woman entrepreneur reviewing architectural blueprints beside sunlit floor-to-ceiling windows',
    plateTone: 'mist',
  },
  {
    id: 'women-in-technology',
    number: '02',
    title: 'Women in Technology',
    subtitle: 'AI, Product Architecture & Cyber Resilience',
    description:
      'Hands-on fluency in artificial intelligence workflows, product engineering leadership, and safeguarding digital enterprises against modern cyber threats.',
    editorialQuote: 'Building technical mastery and digital defense without gatekeeping.',
    outcomes: [
      'Practical AI adoption for leadership and operational efficiency',
      'Cyber hygiene, digital footprint defense, and enterprise security',
      'Pathways for women engineers moving into executive technical roles',
    ],
    image: '/src/assets/images/focus_tech_founder_1796293632270.jpg',
    imageAlt: 'Indian woman technology founder seated at an oak desk in a sunlit glass studio',
    plateTone: 'steel',
  },
  {
    id: 'women-in-government',
    number: '03',
    title: 'Women in Government',
    subtitle: 'Public Policy, Civic Leadership & Institutional Bridges',
    description:
      'Connecting citizens and founders with policy architects, public administrators, and state-backed enterprise missions shaping inclusive economic growth.',
    editorialQuote: 'Where civic leadership meets grassroots entrepreneurial opportunity.',
    outcomes: [
      'Understanding state industrial policy, grants, and MSME incentives',
      'Public-private collaboration models for women-led infrastructure',
      'Direct dialogues with senior administrative and civic decision-makers',
    ],
    image: '/src/assets/images/focus_government_civic_1796294261455.jpg',
    imageAlt: 'Indian woman senior policy leader walking across a sunlit modernist limestone civic hall',
    plateTone: 'deep',
  },
  {
    id: 'women-startups',
    number: '04',
    title: 'Women Startups',
    subtitle: 'Venture Readiness, Pitch Craft & Seed Ecosystems',
    description:
      'Bridging early-stage founders with incubators, angel syndicates, and startup missions to accelerate product-market fit and capital access.',
    editorialQuote: 'From early conviction to institutional capital readiness.',
    outcomes: [
      'Unit economics, valuation clarity, and investor diligence preparation',
      'Leveraging startup mission grants and incubation infrastructure',
      'Live venture feedback from ecosystem directors and investors',
    ],
    image: '/src/assets/images/focus_startups_founders_1796294262663.jpg',
    imageAlt: 'Two Indian women startup founders collaborating over sketches and a laptop in a sunlit architectural studio',
    plateTone: 'mist',
  },
  {
    id: 'homemakers-to-business',
    number: '05',
    title: 'Homemakers to Business',
    subtitle: 'From Household Mastery to Independent Enterprise',
    description:
      'A dedicated launchpad enabling women stepping into commerce to transform craft, advisory skills, and digital storefronts into sustainable income.',
    editorialQuote: 'Every household discipline carries the blueprint of an independent enterprise.',
    outcomes: [
      'Zero-jargon digital storefront setup and direct commerce workflows',
      'Pricing handmade and specialized services for sustainable margins',
      'Separating household budgets from formal business banking and credit',
    ],
    plateTone: 'mist',
  },
  {
    id: 'food-restaurant-businesses',
    number: '06',
    title: 'Food and Restaurant Businesses',
    subtitle: 'Culinary Brands, Hospitality & Cloud Kitchens',
    description:
      'Celebrating culinary entrepreneurs turning regional heritage and modern hospitality concepts into disciplined, profitable food enterprises.',
    editorialQuote: 'Turning culinary heritage into disciplined, scalable hospitality brands.',
    outcomes: [
      'FSSAI compliance, central kitchen economics, and packaging scale',
      'D2C food distribution and hospitality customer retention',
      'Unit expansion strategies for cafés, bakeries, and artisan brands',
    ],
    image: '/src/assets/images/focus_culinary_maker_1796293633626.jpg',
    imageAlt: 'Indian woman culinary founder standing in a sunlit artisanal kitchen studio',
    plateTone: 'steel',
  },
  {
    id: 'women-writers',
    number: '07',
    title: 'Women Writers',
    subtitle: 'Editorial Voice, Publishing & Narrative Influence',
    description:
      'Honoring authors, journalists, and digital storytellers shaping public discourse, business journalism, and contemporary literature.',
    editorialQuote: 'Independent narrative authority changes what a society believes is possible.',
    outcomes: [
      'Building sustainable independent media and publishing careers',
      'Intellectual property, rights management, and editorial pitching',
      'Using authentic storytelling to lead cultural and civic conversations',
    ],
    plateTone: 'deep',
  },
  {
    id: 'financial-empowerment',
    number: '08',
    title: 'Financial Empowerment',
    subtitle: 'Wealth Stewardship, Credit & Long-Term Independence',
    description:
      'Demystifying capital allocation, tax architecture, emergency reserves, and long-term wealth creation so every woman commands her financial trajectory.',
    editorialQuote: 'True freedom begins when women hold complete command over capital and credit.',
    outcomes: [
      'Cash-flow mastery, disciplined investing, and retirement planning',
      'Navigating business credit lines and collateral-free enterprise schemes',
      'Building personal financial autonomy at every career stage',
    ],
    plateTone: 'steel',
  },
];
