export type AgendaTrack = 'All' | 'Ceremony' | 'Keynote' | 'Panel' | 'Workshop' | 'Networking';

export interface AgendaItem {
  id: string;
  time: string;
  duration: string;
  title: string;
  track: Exclude<AgendaTrack, 'All'>;
  summary: string;
  focusOutcome: string;
  location: string;
}

export const agendaTracks: AgendaTrack[] = [
  'All',
  'Ceremony',
  'Keynote',
  'Panel',
  'Workshop',
  'Networking',
];

export const agendaItems: AgendaItem[] = [
  {
    id: 'registration',
    time: '08:00 AM – 09:15 AM',
    duration: '75 MIN',
    title: 'Registration, Welcome Kit & Morning Coffee',
    track: 'Networking',
    summary:
      'Delegate check-in, curated She Power handbook distribution, and informal introductions among founders, corporate executives, and creators.',
    focusOutcome: 'Early peer connections and curated delegate directory pairing.',
    location: 'Main Atrium',
  },
  {
    id: 'opening-inauguration',
    time: '09:25 AM – 10:45 AM',
    duration: '80 MIN',
    title: 'Opening Remarks, Ceremonial Lamp Lighting & Inaugural Address',
    track: 'Ceremony',
    summary:
      'Welcome address by Channeliam leadership, agenda briefing, ceremonial lamp lighting, and the inaugural policy address on women’s financial self-reliance.',
    focusOutcome: 'Setting the 2027 mandate: moving from ambition to economic agency.',
    location: 'Grand Auditorium',
  },
  {
    id: 'keynote-scaling',
    time: '10:45 AM – 11:30 AM',
    duration: '45 MIN',
    title: 'Keynote Session: Scaling Dreams & Building Women-Led Enterprises',
    track: 'Keynote',
    summary:
      'Blueprint session examining brand architecture, franchise models, unit economics, and navigating male-dominated markets with quiet authority.',
    focusOutcome: 'Actionable expansion checklists for emerging and growth-stage founders.',
    location: 'Grand Auditorium',
  },
  {
    id: 'panel-digital-economy',
    time: '11:30 AM – 12:30 PM',
    duration: '60 MIN',
    title: 'Panel Discussion: Women in Governance, Tech & The Digital Economy',
    track: 'Panel',
    summary:
      'Cross-sector dialogue with startup mission leaders, financial partners, and policy voices on public-private grants, digital retail, and boardroom representation.',
    focusOutcome: 'Direct roadmap to institutional startup schemes and capital channels.',
    location: 'Grand Auditorium',
  },
  {
    id: 'wellbeing-boundaries',
    time: '12:30 PM – 01:15 PM',
    duration: '45 MIN',
    title: 'Executive Address: Body, Mind & Boundaries for High-Powered Women',
    track: 'Keynote',
    summary:
      'Clinical and leadership perspectives on preventive wellness, sustainable stamina, boundary-setting, and protecting mental clarity under pressure.',
    focusOutcome: 'Practical personal sustainability rituals for leaders and caregivers.',
    location: 'Grand Auditorium',
  },
  {
    id: 'workshops-afternoon',
    time: '02:15 PM – 04:00 PM',
    duration: '105 MIN',
    title: 'Parallel Masterclasses: AI Tools, Cyber Safety & Financial Mastery',
    track: 'Workshop',
    summary:
      'Hands-on clinics covering plug-and-play AI workflows for small businesses, 2FA and scam defense, personal wealth structuring, and culinary/homemaker venture launchpads.',
    focusOutcome: 'Next-day execution toolkits built live with domain practitioners.',
    location: 'Studio Halls A, B & C',
  },
  {
    id: 'networking-circles',
    time: '04:00 PM – 05:00 PM',
    duration: '60 MIN',
    title: 'Curated Mentorship Tables & Founder Networking',
    track: 'Networking',
    summary:
      'Structured small-group roundtables pairing women entrepreneurs, writers, and homemakers-turned-founders with sector mentors and investors.',
    focusOutcome: 'Direct 1-on-1 feedback on business models, publishing, and growth.',
    location: 'Gallery Lounge',
  },
  {
    id: 'closing-session',
    time: '05:00 PM – 05:45 PM',
    duration: '45 MIN',
    title: 'Closing Keynote, Commitments & Movement Forward',
    track: 'Ceremony',
    summary:
      'Synthesis of day-long takeaways, community pledges for 2027, and closing reflections from the She Power editorial committee.',
    focusOutcome: 'Shared roadmap for post-summit regional cohorts and peer chapters.',
    location: 'Grand Auditorium',
  },
];
