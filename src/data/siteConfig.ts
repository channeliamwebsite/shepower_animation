export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  brandName: string;
  summitTitle: string;
  editionTag: string;
  locationLabel: string;
  conceptHeadlineLines: [string, string, string];
  heroSubtitle: string;
  heroIntroLine: string;
  heroLocationMeta: string;
  organizerName: string;
  founderCredit: string;
  contactEmail: string;
  contactLocation: string;
  wpApiBaseUrl: string;
  mediaAssets: {
    openingVideoUrl: string;
    openingPosterUrl: string;
    heroVideoUrl: string;
    heroPosterUrl: string;
    introImageUrl: string;
    finalCtaImageUrl: string;
  };
  navItems: NavItem[];
  introContent: {
    eyebrow: string;
    headline: string;
    leadParagraph: string;
    secondaryParagraph: string;
    missionCallout: string;
  };
  finalCta: {
    headlineLines: [string, string, string];
    supportingText: string;
    ctaLabel: string;
  };
  socialLinks: SocialLink[];
  copyright: string;
}

export const siteConfig: SiteConfig = {
  brandName: 'SHE POWER',
  summitTitle: 'SHE POWER SUMMIT 2027',
  editionTag: 'Edition 05',
  locationLabel: 'Kochi, Kerala · India',
  conceptHeadlineLines: ['HER WORLD.', 'HER WAY.', 'HER POWER.'],
  heroSubtitle: 'A gathering of ambition, leadership and possibility.',
  heroIntroLine:
    'Convening women founders, technologists, policy leaders, and builders across India for one day of decisive mastery and connection.',
  heroLocationMeta: 'An Initiative by Channeliam · Since 2019',
  organizerName: 'Channeliam',
  founderCredit: 'Conceived by Nisha Krishnan, Founder & CEO of Channeliam.com',
  contactEmail: 'connect@channeliam.com',
  contactLocation: 'Kochi, Kerala, India',
  wpApiBaseUrl: import.meta.env.VITE_WP_API_URL || 'https://shepower.in/wp-json/wp/v2',
  mediaAssets: {
    // Drop a 4K master MP4 at public/media/shepower-opening-door.mp4 and public/media/shepower-hero.mp4
    // to automatically drive the video-first opening sequence and hero loop.
    openingVideoUrl: import.meta.env.VITE_OPENING_VIDEO_URL || '/media/shepower-opening-door.mp4',
    openingPosterUrl: '/src/assets/images/opening_door_approach_1796294260604.jpg',
    heroVideoUrl: import.meta.env.VITE_HERO_VIDEO_URL || '/media/shepower-hero.mp4',
    heroPosterUrl: '/src/assets/images/hero_shepower_leader_1796293630564.jpg',
    introImageUrl: '/src/assets/images/intro_women_leadership_1796293632256.jpg',
    finalCtaImageUrl: '/src/assets/images/final_cta_editorial_1796294263542.jpg',
  },
  navItems: [
    { id: 'home', label: 'HOME', href: '#home' },
    { id: 'about', label: 'ABOUT', href: '#about' },
    { id: 'focus-areas', label: 'FOCUS AREAS', href: '#focus-areas' },
    { id: 'legacy', label: 'LEGACY', href: '#legacy' },
    { id: 'roadshow', label: 'ROADSHOW', href: '#roadshow' },
    { id: 'editions', label: 'EDITIONS', href: '#previous-editions' },
    { id: 'contact', label: 'CONTACT', href: '#contact' },
  ],
  introContent: {
    eyebrow: 'About She Power',
    headline: 'A WORLD WHERE POSSIBILITIES BECOME REALITY.',
    leadParagraph:
      'Initiated in 2019 by Channeliam founder Nisha Krishnan with support from the U.S. Department of State, She Power was created to move women from conversation to decisive execution.',
    secondaryParagraph:
      'Across four acclaimed editions—from national virtual hackathons to packed summits in Kochi, Kozhikode, and Thiruvananthapuram—the initiative brings together founders, technologists, policy leaders, and creators to share practical mastery in enterprise scaling, capital readiness, artificial intelligence, cyber safety, and holistic wellbeing.',
    missionCallout:
      'She Power Summit 2027 opens the door to an international gathering built for women shaping industries on their own terms.',
  },
  finalCta: {
    headlineLines: ['YOUR WORLD.', 'YOUR WAY.', 'YOUR POWER.'],
    supportingText:
      'Step into a community committed to women’s leadership, independent enterprise, and lasting transformation.',
    ctaLabel: 'REGISTER YOUR INTEREST',
  },
  socialLinks: [
    { label: 'Instagram', href: 'https://www.instagram.com/channeliam/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/channeliam/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@Channeliam' },
    { label: 'X', href: 'https://x.com/channeliam' },
  ],
  copyright: '© 2027 She Power Summit · Channeliam. All rights reserved.',
};
