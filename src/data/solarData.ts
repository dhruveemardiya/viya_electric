export const SOLAR_HOME_DATA = {
  heroTitle: 'VIYA SOLAR SOLUTION',
  heroSubtitle: 'Powering a Sustainable Tomorrow',
  heroCta: 'Explore Our Projects',
  introBanner:
    'Viya Electric Private Limited is a leading player in the renewable energy sector, dedicated to harnessing the power of the sun to create sustainable energy solutions. Our mission is to make solar energy accessible and affordable for all, thereby contributing to a greener and more sustainable future.',
  aboutHeading: 'About Viya',
  aboutBody:
    'Viya electric private limited is leading the transformation to a clean energy economy. Viya work with other strategic partners to fight for policies that create jobs in every community and shape fair market rules that promote competition and the growth of reliable, low-cost solar power. Founded in 2021, Viya is the national trade association for the solar and solar + storage industries, building a comprehensive vision for the Solar+ Decade through research, education and advocacy.',
  missionHeading: 'Our Mission',
  missionBody:
    'Be a pioneering, participant friendly and competitive institution for financing and promoting self-sustaining investment in energy generation from Renewable Sources. Energy Efficiency and Environmental Technologies for Sustainable development',
  visionHeading: 'Our Vision',
  visionBody:
    'Expanding & transitioning renewable energy towards affordability, scalability & establishing sustainability in the country.',
  values: [
    {
      title: 'Trust',
      description:
        'We Cultivate transparent and rewarding partnerships with our customers, communities, employees, suppliers, and shareholders',
    },
    {
      title: 'Innovation',
      description: 'We embrace new technologies and creative bussiness solutions to shape a better future',
    },
    {
      title: 'Drive',
      description: 'We set ambitious goals and pursue them with relentless passion, persistence, and commitment',
    },
    {
      title: 'Diversity',
      description:
        'We respect the strength of different perspectives and create equtiable opportunities, rights and reward systems',
    },
    {
      title: 'Excellence',
      description: 'We take pride in what we do and strive for continuous improvement',
    },
  ],
  faqs: [
    {
      question: 'How long do solar panels really last?',
      answer:
        'Solar panels typically last between 25 to 30 years, but many can continue to produce electricity beyond that timeframe, albeit at reduced efficiency. Most manufacturers provide warranties for around 25 years, ensuring that the panels will still produce a certain percentage of their original output. Regular maintenance and proper installation can also help extend their lifespan.',
    },
    {
      question: 'How much can I expect to save when I go solar?',
      answer:
        'The amount you can save by going solar varies based on several factors, including: 1. Energy Usage: The more electricity you use, the more you can save. Larger systems generate more energy, which can offset higher utility bills. 2. Local Electricity Rates: Higher rates generally mean greater savings, as solar energy can replace a significant portion of your electricity consumption. 3. Incentives and Rebates: Federal, state, and local incentives can reduce the upfront costs, increasing your overall savings. 4. Financing Options: Whether you purchase, lease, or finance the system affects your savings. Buying typically leads to the most savings over time. 5. Net Metering: If your state has net metering, you can earn credits for excess energy your system produces, further increasing savings. On average, homeowners can save anywhere from $10,000 to $30,000 over the life of the system, depending on these factors. Getting a personalized quote from a solar provider can give you a clearer picture based on your specific situation.',
    },
    {
      question: 'Is my home good for solar?',
      answer:
        'To determine if your home is suitable for solar, consider these factors: 1. Roof Orientation: South-facing roofs typically receive the most sunlight. East and west-facing roofs can also work, but may be slightly less efficient. 2. Roof Condition: Your roof should be in good condition and ideally not need replacement soon. Solar panels can last 25+ years, so it is best if your roof can last that long as well. 3. Shade: Trees, buildings, or other obstructions that cast shadows on your roof can significantly reduce solar panel efficiency. A site assessment can help identify shading issues. 4. Local Climate: While solar panels can generate electricity in various weather conditions, areas with more sunlight will yield better results. 5. Space: You will need enough roof space to accommodate the number of panels required to meet your energy needs. 6. Local Regulations: Check for zoning laws, homeowners association rules, or permits that might affect installation. Getting a professional solar assessment can provide you with a detailed analysis tailored to your home.',
    },
    {
      question: 'How many solar panels will my home need?',
      answer:
        'The number of solar panels your home needs depends on several factors: 1. Energy Consumption: Look at your electricity bills to determine your average monthly usage in kilowatt-hours (kWh). 2. Panel Output: Solar panels typically produce between 250 to 400 watts each. 3. System Size: Divide your monthly kWh usage by the average number of sunlight hours your area receives per day (usually around 4–6 hours). 4. Efficiency Losses: Add an extra 10–20% to your system size to account for shading, inverter efficiency, and other factors. For example, if you use 800 kWh per month: Average daily use = ~27 kWh/day; System size needed = ~5.4 kW (at 5 sunlight hours); Panels needed = approximately 18 panels using 300-watt panels. Consulting with a solar provider will give you a precise estimate based on your home’s specific characteristics and energy needs.',
    },
  ],
};

export const SOLAR_LEADERSHIP_INTRO = {
  heading: 'Who are our Leaders?',
  body: "We are passionate about transforming the world's energy landscape. Founded in 1997, our journey began with a vision to create a sustainable future by harnessing the power of renewable energy. Since then, we have been dedicated to making clean and green energy accessible to individuals, businesses, and communities worldwide.",
};

export interface SolarProjectSection {
  heading: string;
  body: string;
}

export interface SolarProject {
  id: string;
  slug: string;
  title: string;
  cardExcerpt: string;
  cardImage: string;
  detailImage: string;
  introParagraph: string;
  sections: SolarProjectSection[];
  closingNote?: string;
}

export const SOLAR_PROJECTS: SolarProject[] = [
  {
    id: 'indian-residential-solar-rooftop',
    slug: 'the-indian-residential-solar-rooftop',
    title: 'The Indian Residential Solar Rooftop',
    cardExcerpt:
      'The Indian Residential Solar Rooftop Market Is Projected to Reach a Remarkable Market Cap of USD 3.5 Billion By 2025, Growing at A CAGR Of 24% From 2016 To 2023. This Impressive Growth Highlights the Immense Potential and Sustainability of This Industry.',
    cardImage: '/assets/solar/projects/indian-residential-rooftop.jpg',
    detailImage: '/assets/solar/projects/indian-residential-rooftop-detail.jpg',
    introParagraph:
      'The Indian Residential Solar Rooftop Market Is Projected to Reach a Remarkable Market Cap of USD 3.5 Billion By 2025, Growing at A CAGR Of 24% From 2016 To 2023. This Impressive Growth Highlights the Immense Potential and Sustainability of This Industry. However, The Market Faces Challenges Such as High Initial Costs, Regulatory Hurdles, And Limited Consumer Awareness. To Address These, Our Company Plans to Leverage Government Subsidies, Streamline Regulatory Processes, And Implement Targeted Marketing Campaigns. By Building a Strong Technical Support Team, We Will Provide Reliable Solutions and Superior Customer Service to Overcome These Obstacles.',
    sections: [
      {
        heading: 'Domestic Solar Rooftop Service',
        body: 'We are committed to providing top-quality solar rooftop installations under the PM Surya Ghar Yojana subsidy scheme. Our goal is to target thousands of households across India, helping them transition to clean, affordable solar power.',
      },
      {
        heading: 'Distributed Sales & Service Network',
        body: 'At the core of our business plan is a focus on on-grid solar inverters. We are building a robust, nationwide network of sales and service centers to ensure seamless support for our customers throughout their solar energy journey.',
      },
      {
        heading: 'Sales Network for Solar AC & DC Distribution Box',
        body: 'In addition to our rooftop services and inverter offerings, we are establishing a comprehensive distribution network for solar AC and DC distribution boxes. This will allow us to provide our customers with a complete solar energy solution, from generation to distribution.',
      },
    ],
    closingNote:
      'We are also moving towards private projects. Currently, the focus is on commercial and industrial projects at that state. In addition, we will provide best quality solar rooftop installation, high demand inverter system and AC & DC distribution box services targeting thousands of households in every state across India under PM Surya Ghar Subsidy Scheme of Government.',
  },
  {
    id: 'nacof-oorja',
    slug: 'associate-partners-with-nacof-oorja-private-limited',
    title: 'Associate Partners with NACOF OORJA PRIVATE LIMITED',
    cardExcerpt:
      'Our company associate partners with NACOF INDIA LTD to execute projects and we have successfully secured solar ground mount and rooftop projects worth up to 1750 crores from them in three major states of India.',
    cardImage: '/assets/solar/projects/nacof-oorja-module.webp',
    detailImage: '/assets/solar/projects/nacof-oorja-detail.jpg',
    introParagraph:
      'Our company associate partners with NACOF INDIA LTD to execute projects and we have successfully secured solar ground mount and rooftop projects worth up to 1750 crores from them in three major states of India.',
    sections: [
      {
        heading: 'Maharashtra',
        body: 'Plan of large-scale ground mount solar power installations to meet the growing energy needs.',
      },
      {
        heading: 'Odisha',
        body: 'Developing roof top solar projects to support the state’s government renewable energy goals.',
      },
      {
        heading: 'Rajasthan',
        body: 'In order to provide efficient and energy solutions, the state government has decided to set up solar power plants in different districts in which our company will have a major contribution.',
      },
    ],
  },
];

export interface SolarCareerJob {
  id: string;
  title: string;
  employmentType: string;
  industry: string;
  location: string;
  remoteNote: string;
  datePosted: string;
  description: string;
  responsibilities: string[];
  qualifications: string;
  coreSkills: string[];
  softSkills: string[];
  benefits: string[];
  experienceDetails: string[];
}

export const SOLAR_CAREER_JOBS: SolarCareerJob[] = [
  {
    id: 'site-engineer-project-engineer',
    title: 'SITE ENGINEER / PROJECT ENGINEER (Urgent Hiring)',
    employmentType: 'Full-time',
    industry: 'Solar Ground Mount',
    location: 'Maharashtra, India',
    remoteNote: 'Remote work from: Maharashtra (Hybrid/Remote)',
    datePosted: 'July 5, 2025',
    description:
      'A Site Engineer in the solar renewable energy field oversees and manages the installation of solar projects, ensuring they are completed safely, efficiently, and within scheduled timeline. They work with various teams to deliver projects to the required quality standards.',
    responsibilities: [
      'Oversee and manage on-site solar project installations, ensuring adherence to project plans, timelines, and quality standards.',
      'Coordinate with project teams, contractors, and vendors to ensure smooth project execution.',
      'Conduct site surveys, technical assessments, and feasibility studies for new solar projects.',
      'Troubleshoot technical issues and provide effective solutions related to solar PV systems.',
      'Prepare and review project documentation, technical reports, and progress updates.',
    ],
    qualifications: 'ITI, Diploma and B. Tech',
    coreSkills: [
      'Proficiency reviewing solar panel layouts and electrical schematics.',
      'Strong understanding of Solar PV Systems, including their design, installation, and maintenance.',
      'Excellent Project Management skills, including planning, scheduling, and resource allocation.',
      'Experience with Project Planning, including creating project timelines.',
      'Ability to provide Technical Support and resolve technical issues related to solar installations.',
    ],
    softSkills: [
      'Strong problem-solving and troubleshooting abilities.',
      'Excellent communication and interpersonal skills for effective collaboration.',
      'Ability to work independently at site and manage multiple projects simultaneously.',
    ],
    benefits: ['Cell phone reimbursement', 'Leave encashment', 'Life insurance', 'Paid sick time', 'Paid time off'],
    experienceDetails: [
      'Work Experience: 01–05 Years (In Solar Industry – Site Exp.)',
      'Location: Maharashtra (Hybrid/Remote)',
      'Salary: As per company standards',
      'No. of Positions: 17',
      'Perks: Includes Travel Allowance & Accommodations (as per requirement)',
    ],
  },
  {
    id: 'solar-project-engineer',
    title: 'Solar Project Engineer',
    employmentType: 'Full-time',
    industry: 'Solar EPC & Engineering',
    location: 'Ahmedabad, Gujarat',
    remoteNote: 'On-site / Regional Travel across Gujarat',
    datePosted: 'July 10, 2025',
    description:
      'Lead end-to-end engineering design, technical documentation, and execution support for commercial, industrial, and utility-scale solar PV power plants.',
    responsibilities: [
      'Prepare PVsyst generation simulations, single-line diagrams (SLDs), and string-sizing layouts for rooftop and ground-mount solar projects.',
      'Coordinate with procurement, civil, and electrical teams to ensure timely material delivery and site readiness.',
      'Conduct technical site audits, shadow analysis, and structural feasibility checks prior to installation.',
      'Supervise inverter commissioning, net-metering approvals, and quality assurance testing.',
    ],
    qualifications: 'B.E. / B.Tech in Electrical or Mechanical Engineering',
    coreSkills: [
      'Hands-on proficiency with AutoCAD, PVsyst, and solar PV system sizing.',
      'Strong knowledge of HT/LT switchgear, AC/DC distribution boxes, and earthing standards.',
      'Understanding of DISCOM net-metering and CEIG inspection guidelines.',
      'Experience in project scheduling, BOQ preparation, and vendor coordination.',
    ],
    softSkills: [
      'Analytical problem-solving and attention to engineering detail.',
      'Clear communication with clients, consultants, and site contractors.',
      'Ability to manage multiple project timelines under tight deadlines.',
    ],
    benefits: ['Health & life insurance', 'Travel allowance', 'Paid time off', 'Performance bonus'],
    experienceDetails: [
      'Work Experience: 02–05 Years (Solar EPC / Design)',
      'Department: Solar Engineering & Projects',
      'Location: Ahmedabad, Gujarat',
      'Employment Type: Full-time',
    ],
  },
  {
    id: 'solar-sales-executive',
    title: 'Solar Sales Executive',
    employmentType: 'Full-time',
    industry: 'Solar Business Development',
    location: 'Ahmedabad, Gujarat',
    remoteNote: 'Field & Office Hybrid (Gujarat Region)',
    datePosted: 'July 12, 2025',
    description:
      'Drive residential rooftop (PM Surya Ghar Yojana) and commercial solar sales by generating leads, conducting client consultations, and preparing tailored solar proposals.',
    responsibilities: [
      'Identify and convert residential, commercial, and industrial prospects for rooftop solar installations.',
      'Conduct initial electricity-bill analysis, ROI calculations, and site feasibility discussions with clients.',
      'Prepare clear commercial proposals, manage subsidy documentation, and coordinate with the engineering team.',
      'Build long-term relationships with channel partners, housing societies, and business owners.',
    ],
    qualifications: 'Graduate / MBA in Marketing or Engineering',
    coreSkills: [
      'Proven track record in solar rooftop, renewable energy, or B2B technical sales.',
      'Knowledge of PM Surya Ghar subsidy schemes, payback periods, and solar financing options.',
      'CRM pipeline management, proposal drafting, and negotiation skills.',
      'Ability to explain technical solar benefits in simple customer-friendly terms.',
    ],
    softSkills: [
      'Strong interpersonal, presentation, and persuasion skills.',
      'Self-motivated and target-oriented approach.',
      'Fluency in English, Hindi, and Gujarati.',
    ],
    benefits: [
      'Attractive sales incentives',
      'Cell phone & travel reimbursement',
      'Paid time off',
      'Life insurance',
    ],
    experienceDetails: [
      'Work Experience: 01–04 Years (Solar / B2B Sales)',
      'Department: Sales & Business Development',
      'Location: Ahmedabad, Gujarat',
      'Employment Type: Full-time',
    ],
  },
];

export const SOLAR_ABOUT_DATA = {
  eyebrow: 'About Viya Solar Solutions',
  heading: 'Viya Solar Solution',
  intro:
    'Viya Electric Private Limited is leading the transformation to a clean energy economy. Through Viya Solar Solutions, we harness solar power to deliver accessible, scalable, and affordable clean energy solutions for a greener, more sustainable tomorrow.',
  heroImage: '/assets/hero_viya_solar_1797317907720-BLjCwzUC.jpg',
  visionImage: '/assets/vision_clean_horizon_1797317909278-XxCW3K39.jpg',
  missionImage: '/assets/mission_solar_precision_1797317907707-BYRjBrCI.jpg',
  coreValuesHeading: 'Our Core Values',
  coreValuesTitle: 'Eight Values That Unite Our Team',
  coreValuesIntro:
    'These eight foundational principles guide our culture, engineering discipline, and commitment to sustainable communities across every solar project.',
  coreValuesDetailed: [
    { id: 'safety', title: 'Safety' },
    { id: 'quality', title: 'Quality' },
    { id: 'respect', title: 'Respect' },
    { id: 'entrepreneurship', title: 'Entrepreneurship' },
    { id: 'innovation', title: 'Innovation' },
    { id: 'sustainability', title: 'Sustainability' },
    { id: 'working-together', title: 'Working Together' },
    { id: 'integrity', title: 'Integrity' },
  ],
  visionHeading: 'Our Vision',
  visionBody:
    'To be a leading global player in the renewable energy sector—expanding and transitioning renewable energy toward affordability, scalability, and long-term sustainability while empowering sustainable living and reducing carbon footprints through innovative solar energy solutions and EV technologies.',
  missionHeading: 'Our Mission',
  missionBody:
    'At Viya, our mission is to make solar energy accessible and affordable while delivering superior-quality products and services built on a strong foundation of trust and ethics. We strive to be a pioneering, participant-friendly, and competitive institution promoting self-sustaining investments in renewable energy generation, energy efficiency, and environmental technologies.',
  capabilitiesEyebrow: 'Operational Excellence',
  capabilitiesHeading: 'Project Delivery & Engineering Capabilities',
  capabilities: [
    {
      id: 'project-management',
      title: 'Project Management',
      description:
        'Proficient in developing and implementing project plans, schedules, and budgets to meet client requirements and organizational goals.',
      image: '/assets/cap_project_management_1797319384835-B8gCTeOu.jpg',
      imageAlt: 'Solar EPC project blueprints, schedules, and safety helmet overlooking commercial solar arrays',
    },
    {
      id: 'communication',
      title: 'Communication',
      description:
        'Effective communicator with stakeholders at all levels, adept at conveying complex technical information in a clear and concise manner.',
      image: '/assets/cap_communication_1797319381425-orFNleWL.jpg',
      imageAlt: 'Solar engineer reviewing technical plans and installation drawings with a commercial facility stakeholder',
    },
    {
      id: 'problem-solving',
      title: 'Problem Solving',
      description:
        'Strong analytical skills and a proactive approach to identifying and resolving challenges throughout the construction process.',
      image: '/assets/cap_problem_solving_1797319389785-DUoAlsVC.jpg',
      imageAlt: 'Solar electrical engineer performing precision diagnostics on a DC string combiner cabinet',
    },
    {
      id: 'construction-knowledge',
      title: 'Construction Knowledge',
      description:
        'In-depth understanding of construction techniques, materials, and regulations, ensuring compliance with industry standards and safety protocols.',
      image: '/assets/cap_construction_knowledge_1797319382273-DEBjyO78.jpg',
      imageAlt: 'Galvanized steel solar mounting rails, structural clamps, and monocrystalline PV module framing',
    },
    {
      id: 'team-leadership',
      title: 'Team Leadership',
      description:
        'Skilled in leading multidisciplinary teams, fostering collaboration, and empowering staff to achieve project objectives efficiently.',
      image: '/assets/cap_team_leadership_1797319382348-BdKoxxU6.jpg',
      imageAlt: 'Multidisciplinary solar engineering team collaborating beside commercial rooftop photovoltaic panels',
    },
    {
      id: 'client-relations',
      title: 'Client Relations',
      description:
        'Dedicated to building and maintaining positive relationships with clients, addressing concerns, and delivering results that exceed expectations.',
      image: '/assets/cap_client_relations_1797319383807-DHcQvBqs.jpg',
      imageAlt: 'Solar advisor and client shaking hands beside a newly commissioned rooftop solar installation',
    },
  ],
};
