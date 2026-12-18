import heroCleanMobilityImg from '../assets/images/viya_hero_clean_mobility_1797235954899.webp';
import heroCleanMobilitySmImg from '../assets/images/viya_hero_clean_mobility_1797235954899-sm.webp';
import heroEvChargingImg from '../assets/images/viya_hero_ev_charging_1797235955986.webp';
import heroEvChargingSmImg from '../assets/images/viya_hero_ev_charging_1797235955986-sm.webp';
import heroSolarFarmImg from '../assets/images/viya_hero_solar_farm_1797235957634.webp';
import heroSolarFarmSmImg from '../assets/images/viya_hero_solar_farm_1797235957634-sm.webp';

export type DivisionType = 'portal' | 'ev' | 'solar';

export interface NavItem {
  label: string;
  to: string;
  exact?: boolean;
}

export const COMPANY_INFO = {
  legalName: 'Viya Electric Private Limited',
  tagline: 'DEVOTED TO RENEWABLE ENERGY',
  website: 'www.viyaelectric.com',
  email: 'info@viyaelectric.com',
  evPhone: '+91 98200 93395',
  solarOfficePhone: '+91 79 4603 8222',
  solarMobilePhone: '+91 9898605222',
  openHours: 'Monday-Saturday: 11:00 AM – 1900 PM',
  addressLines: [
    'Viya Electric Private Limited,',
    '9th Floor, Shivoham Salister,',
    'Rajpath Rangoli Road, Bodakdev,',
    'Ahmedabad – 380054',
    'Gujarat – India',
  ],
  addressSingleLine:
    'Viya Electric Private Limited, 9th Floor, Shivoham Salister, Rajpath Rangoli Road, Bodakdev, Ahmedabad – 380054, Gujarat – India',
};

export const EV_NAV_ITEMS: NavItem[] = [
  { label: 'EV Home', to: '/ev/', exact: true },
  { label: 'About Us', to: '/ev/about-us/' },
  { label: 'Leadership', to: '/ev/leadership/' },
  { label: 'Products', to: '/ev/products/' },
  { label: 'Career', to: '/ev/career/' },
  { label: 'Contact Us', to: '/ev/contact-us/' },
];

export const SOLAR_NAV_ITEMS: NavItem[] = [
  { label: 'Solar Home', to: '/solar/', exact: true },
  { label: 'About Us', to: '/solar/about-us/' },
  { label: 'Leadership', to: '/solar/leadership/' },
  { label: 'Projects', to: '/solar/projects/' },
  { label: 'Career', to: '/solar/career/' },
  { label: 'Contact Us', to: '/solar/contact-us/' },
];

export interface HeroSlide {
  id: string;
  slideNumber: string;
  badge: string;
  badgeIcon: 'sparkles' | 'zap' | 'sun';
  accent: 'dual' | 'ev' | 'solar';
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  summary: string;
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
  imageSrc: string;
  imageSrcSet?: string;
  imageAlt: string;
}

export const PORTAL_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'clean-mobility-hub',
    slideNumber: '01',
    badge: 'Viya Group · Integrated Clean Energy',
    badgeIcon: 'sparkles',
    accent: 'dual',
    titlePrefix: 'Welcome to',
    titleHighlight: 'Viya Electric',
    titleSuffix: 'Private Limited',
    summary:
      'A proud member of the Viya Group, devoted to renewable solar energy and sustainable EV mobility across India.',
    primaryCta: { label: 'Explore Divisions', to: '#divisions' },
    secondaryCta: { label: 'Make an Enquiry', to: '#enquiry' },
    imageSrc: heroCleanMobilityImg,
    imageSrcSet: `${heroCleanMobilitySmImg} 768w, ${heroCleanMobilityImg} 1376w`,
    imageAlt:
      'Integrated renewable energy hub with solar panel canopies over modern electric vehicle fast-charging bays',
  },
  {
    id: 'ev-charging-network',
    slideNumber: '02',
    badge: 'Viya EV Solutions · Electric Mobility',
    badgeIcon: 'zap',
    accent: 'ev',
    titlePrefix: 'Revolutionising',
    titleHighlight: 'EV Charging Experience',
    titleSuffix: 'Nationwide',
    summary:
      'Smart AC, DC, and fast-charging EV solutions engineered for Indian roads.',
    primaryCta: { label: 'Explore EV Solutions', to: '/ev/' },
    secondaryCta: { label: 'View EV Products', to: '/ev/products/' },
    imageSrc: heroEvChargingImg,
    imageSrcSet: `${heroEvChargingSmImg} 768w, ${heroEvChargingImg} 1376w`,
    imageAlt:
      'Modern electric SUV fast charging at an architectural electric blue DC charging plaza at dusk',
  },
  {
    id: 'solar-power-plants',
    slideNumber: '03',
    badge: 'Viya Solar Solutions · Renewable Power',
    badgeIcon: 'sun',
    accent: 'solar',
    titlePrefix: 'Harnessing',
    titleHighlight: 'Solar Energy',
    titleSuffix: 'for a Sustainable Tomorrow',
    summary:
      'Reliable ground-mount and rooftop solar power plants engineered at scale.',
    primaryCta: { label: 'Explore Solar Solutions', to: '/solar/' },
    secondaryCta: { label: 'View Solar Projects', to: '/solar/projects/' },
    imageSrc: heroSolarFarmImg,
    imageSrcSet: `${heroSolarFarmSmImg} 768w, ${heroSolarFarmImg} 1376w`,
    imageAlt:
      'Aerial view of utility-scale ground-mount photovoltaic solar power plant at golden hour',
  },
];

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  evPhoto: string;
  solarPhoto: string;
  aboutParagraphs: string[];
  careerParagraph?: string;
  careerItems: string[];
}

export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    id: 'hitesh-nathalal-raviya',
    name: 'Mr. Hitesh Nathalal Raviya',
    role: 'Managing Director',
    evPhoto: '/assets/leadership/hitesh-nathalal-raviya.webp',
    solarPhoto: '/assets/leadership/hitesh-nathalal-raviya.webp',
    aboutParagraphs: [
      'At the aged 52 years, is Commerce Graduate. He is an enthusiastic and energetic person, having experience of more than 20 years in field of Construction. He is also Director of Viya Infratech Private Limited.',
      'He is looking after the day-to-day affairs of the group and is the key person responsible for chartering the growth strategy for the group. Under him the group is set to achieve new heights with a plethora of clients mushrooming across the India. He has a deep knowledge of constructions and possesses the ability to forecast. A Perfectionist, he demands the same discipline from the staff. Engaged in all the matter related to Finance, Marketing Construction etc.',
      'He is a seasoned professional with 20 years of experience in the construction industry. As the Director of Construction Company, he play a pivotal role in overseeing all aspects of construction projects, ensuring quality, safety, and timely completion.',
    ],
    careerParagraph:
      'Mr. Hitesh Raviya brings a wealth of experience in managing construction projects of varying scales and complexities. He has successfully overseen the execution of numerous projects. His expertise encompasses project planning, budget management, resource allocation, and team coordination.',
    careerItems: [
      'Managing Director at Viya Electric Private Limited',
      'Director at Viya Infratech Private Limited',
      '20+ years of experience overseeing construction projects of varying scales and complexities',
      'Expertise in project planning, budget management, resource allocation, Finance, Marketing, and team coordination',
    ],
  },
  {
    id: 'h-n-shah',
    name: 'Mr. H N Shah',
    role: 'Executive Director',
    evPhoto: '/assets/leadership/h-n-shah.webp',
    solarPhoto: '/assets/leadership/h-n-shah.webp',
    aboutParagraphs: [
      'Qualified professional with nearly 50 years of experience in Project Management, Construction, compiling MIS/Costing data, tender costing, annual operation plans including net contributions etc. and management of transmission and distribution sector projects anywhere in India & Overseas.',
      'Comprehensive experience in construction activities from ‘concept to execution and operation’. Expertise in planning, executing construction of projects involving Contract Administration, Resource Planning in compliance to Quality and Environmental standards.',
      'Visited Indonesia, Bhutan, Algeria, Ethiopia, Nigeria, Ghana, Egypt, Morrocco, Tunisia, Zambia, Doha, Sanna, Zimbabwe, Oman, Afghanistan for site survey and reconnaissance trips to develop optimum cost estimates. Successfully accomplished walk over survey/site costing for turnkey projects in Algeria, Zambia, Ethiopia, Qatar, etc, establishing company as a global player as well.',
    ],
    careerItems: [
      'As a Planning Project Manager at Testeels Ltd., Vatva, Ahmedabad (Design unit at Dehgam)',
      'As a Vice President at Kalpataru Power Transmission Ltd., Gandhinagar',
      'As a Senior President at Ketan Construction Private Limited., Ahmedabad',
      'As a Consultant & Advisor at M/S JSR Infratech Enterprise & M/S Jyoti Power Corporation Pvt. Ltd.',
      'As a Consultant and Advisor at work from home for Transmission Related',
      'As a Executive Director current position at VIYA ELECTRIC PVT. LTD.',
    ],
  },
];
