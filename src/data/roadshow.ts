export interface RoadshowCity {
  id: string;
  stepNumber: string;
  name: string;
  regionLabel: string;
  tagline: string;
  description: string;
  dateStatus: string;
  venueStatus: string;
  registrationStatus: string;
  focusHighlights: string[];
  image?: string;
  imageAlt?: string;
  coordinates: {
    x: number;
    y: number;
  };
}

export interface RoadshowConfig {
  eyebrow: string;
  headline: string;
  supportingLine: string;
  summitDestination: {
    name: string;
    label: string;
    coordinates: { x: number; y: number };
  };
  cities: RoadshowCity[];
}

export const roadshowConfig: RoadshowConfig = {
  eyebrow: 'Three-City Roadshow',
  headline: 'THE MOVEMENT BEGINS BEFORE THE SUMMIT.',
  supportingLine: 'Three cities. Three conversations. One powerful movement.',
  summitDestination: {
    name: 'Kochi — Main Summit 2027',
    label: 'Culmination Destination',
    coordinates: { x: 186, y: 242 },
  },
  cities: [
    {
      id: 'kozhikode',
      stepNumber: '01',
      name: 'CALICUT — KOZHIKODE',
      regionLabel: 'Malabar Chapter',
      tagline: 'Enterprise heritage meets a new wave of coastal builders.',
      description:
        'Opening the 2027 pre-summit journey in Malabar—convening regional food entrepreneurs, retail founders, technologists, and first-time builders for candid dialogues ahead of Kochi.',
      dateStatus: 'Schedule Announcement Soon',
      venueStatus: 'Kozhikode Venue To Be Announced',
      registrationStatus: 'Priority Interest Open',
      focusHighlights: [
        'Food, hospitality & artisanal enterprise roundtables',
        'Digital storefront clinics for homemakers & creators',
        'Regional founder showcases connecting Malabar to state ecosystems',
      ],
      image: '/src/assets/images/roadshow_kerala_coastal_1796294262975.jpg',
      imageAlt: 'Modern Kerala architectural convention center framed by coastal palms and backwaters in morning mist-blue light',
      coordinates: { x: 118, y: 112 },
    },
    {
      id: 'thrissur',
      stepNumber: '02',
      name: 'THRISSUR',
      regionLabel: 'Central Kerala Chapter',
      tagline: 'Capital stewardship, cultural enterprise, and resilient scale.',
      description:
        'Bringing the She Power conversation to Kerala’s cultural and financial heartland—focusing on SME growth, credit access, women writers, and family-enterprise leadership.',
      dateStatus: 'Schedule Announcement Soon',
      venueStatus: 'Thrissur Venue To Be Announced',
      registrationStatus: 'Priority Interest Open',
      focusHighlights: [
        'Financial literacy, MSME credit & capital management',
        'Women writers & cultural publishing conversations',
        'Transitioning heritage businesses into modern leadership',
      ],
      coordinates: { x: 168, y: 192 },
    },
    {
      id: 'thiruvananthapuram',
      stepNumber: '03',
      name: 'THIRUVANANTHAPURAM',
      regionLabel: 'Southern Capital Chapter',
      tagline: 'Technology talent, public policy, and deep-tech startups.',
      description:
        'Closing the three-city roadshow in the state capital—uniting women technologists, startup mission founders, and public policy leaders before converging in Kochi for the 2027 Summit.',
      dateStatus: 'Schedule Announcement Soon',
      venueStatus: 'Thiruvananthapuram Venue To Be Announced',
      registrationStatus: 'Priority Interest Open',
      focusHighlights: [
        'AI adoption, cyber resilience & women in engineering leadership',
        'Public policy access & institutional startup mission dialogues',
        'Seed-stage pitch clinics leading into Kochi Summit 2027',
      ],
      coordinates: { x: 244, y: 374 },
    },
  ],
};
