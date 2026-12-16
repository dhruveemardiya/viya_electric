export interface EvStat {
  label: string;
  value: number;
}

export const EV_STATS: EvStat[] = [
  { label: '# of Buy Products', value: 3298 },
  { label: '# of Service Products', value: 2181 },
  { label: '# of All Products', value: 9316 },
  { label: '# of Agents', value: 7191 },
];

export const COMPANY_OVERVIEW = {
  heading: 'Viya Electric: Driving Sustainable Mobility',
  paragraphs: [
    "Viya Electric, a proud member of the Viya Group, is a leading player in the electric vehicle (EV) industry, offering a comprehensive range of services aimed at accelerating the transition to sustainable mobility. Here's a brief overview of what Viya Electric has to offer:",
    'With a focus on innovation, reliability, and sustainability, Viya Electric is dedicated to shaping the future of transportation and empowering communities to embrace clean and efficient mobility solutions. Join us in driving towards a greener and brighter tomorrow with Viya Electric.',
  ],
  missionHeading: 'Our Mission',
  missionText:
    'We envisage an India where a climate-conscious public utilise electric vehicles without compromising on convenience, or sustainability. Our desire to realise this dream is driven by everything we do, from our products, to partners.',
  chargingHeading: 'Charging Sustainable Mobility',
  chargingText:
    'We envisage an India where a climate-conscious public utilize electric vehicles without compromising on convenience, or sustainability. Our desire to realize this dream is driven by everything we do, from our products, to partners.',
  aimHeading: 'A I M',
  aimText:
    'We’re supercharging the Future Of Electric Mobility In India, building a network strong & reliable enough to usher in a New Era of Sustainability.',
};

export interface EvProductSpecRow {
  category?: string;
  parameter: string;
  values: string[];
}

export interface EvProduct {
  id: string;
  slug: string;
  name: string;
  fullTitle: string;
  category: 'AC' | 'DC' | 'Combo';
  powerRange: string;
  shortDescription: string;
  safetyIntro: string;
  highlights: string[];
  detailImage: string;
  catalogImage: string;
  iconGraphic: string;
  specColumns: string[];
  specs: EvProductSpecRow[];
}

const EV_SAFETY_INTRO =
  "Our business's guiding principle is safety. Independent, third-party safety certification organisations assessed and validated our entire EV charging portfolio to the highest safety requirements.";

export const EV_PRODUCTS: EvProduct[] = [
  {
    id: 'ac-charger',
    slug: 'ac-charger',
    name: 'AC Charger',
    fullTitle: 'VIYA EV AC Charger',
    category: 'AC',
    powerRange: '3.3 kW – 10 kW',
    shortDescription:
      'AC Charger – Modern & Stylish in design, Viya AC Chargers enable SUV EV’s can maximize revenue opportunity.',
    safetyIntro: EV_SAFETY_INTRO,
    highlights: [
      'Supports BEVC-AC001 Specifications',
      'User Authentication through RFID/OTP/OCPP',
      '3 x 3.3kW output as per IEC 60309',
      '1/3 Phase',
      'Available Ratings: 3.3KW - 10KW',
    ],
    detailImage: '/assets/ev/products/ac-charger-detail.png',
    catalogImage: '/assets/ev/products/ac-charger-catalog.png',
    iconGraphic: '/assets/ev/products/ac-charger.png',
    specColumns: ['AC Charger – Single Socket', 'AC Charger – Triple Sockets'],
    specs: [
      { category: 'Input Power', parameter: 'Rated Power', values: ['3.3 kW', '10 kW'] },
      {
        parameter: 'Input voltage',
        values: ['230V AC, Single phase', '415V AC, 3 phase'],
      },
      { category: 'Output Power', parameter: 'Number of Output', values: ['1', '3'] },
      {
        parameter: 'Output current',
        values: ['0-16A per output', '0-16A per output'],
      },
      {
        parameter: 'Output Charging Outlet',
        values: ['IEC 60309', '3 x IEC 60309'],
      },
      { parameter: 'Output voltage', values: ['230V AC', '230V AC'] },
      {
        category: 'User Interface and Controls',
        parameter: 'Display',
        values: ['Optional', '4.3″ HMI LCD Display'],
      },
      { parameter: 'Push Button', values: ['Emergency Stop', 'Emergency Stop'] },
      {
        parameter: 'User Authentication',
        values: ['RFID + OCPPv1.6', 'RFID + OCPPv1.6'],
      },
      {
        category: 'Environment',
        parameter: 'Ambient Temperature',
        values: ['-20°C to 55°C', '-20°C to 55°C'],
      },
      {
        parameter: 'Storage Temperature',
        values: ['-40°C to 70°C', '-40°C to 70°C'],
      },
      { parameter: 'Altitude', values: ['<2000 Mtr', '<2000 Mtr'] },
      {
        parameter: 'Humidity',
        values: ['<95%, Non condensing', '<95%, Non condensing'],
      },
      {
        category: 'Communication',
        parameter: 'External',
        values: ['WiFi, RS485, LAN/4G + OCPPv1.6', 'WiFi, RS485, LAN/4G + OCPPv1.6'],
      },
      { parameter: 'Metering and Billing', values: ['Available', 'Available'] },
      {
        parameter: 'Charging Operation',
        values: [
          'Swipe card / Scan code / APP based authentication',
          'Swipe card / Scan code / APP based authentication',
        ],
      },
      {
        category: 'Protection',
        parameter: 'Input/ Output protection',
        values: [
          'Over/Under voltage, Overload, Short circuit, Current leakage, Grounding, Surge, Over/Under temperature',
          'Over/Under voltage, Overload, Short circuit, Current leakage, Grounding, Surge, Over/Under temperature',
        ],
      },
      { parameter: 'Mechanical Protection', values: ['IP54', 'IP54'] },
      { parameter: 'Cooling', values: ['Natural Cooling', 'Natural Cooling'] },
      {
        category: 'Compliance & Mounting',
        parameter: 'Regulation',
        values: ['As per IEC 61851-1:2017, IEC 61851-21-2', 'As per IEC 61851-1:2017, IEC 61851-21-2'],
      },
      { parameter: 'Safety', values: ['CE', 'CE'] },
      { parameter: 'Certification', values: ['ARAI', 'ARAI'] },
      { parameter: 'Mounting', values: ['Wall / Pole Mount', 'Wall / Pole Mount'] },
    ],
  },
  {
    id: 'ac-hybrid-charger',
    slug: 'ac-hybrid-charger',
    name: 'AC Hybrid Charger',
    fullTitle: 'VIYA EV AC Hybrid Charger',
    category: 'AC',
    powerRange: '14 kW Hybrid',
    shortDescription: 'Hybrid AC chargers are a solution for all types of electric vehicles.',
    safetyIntro: EV_SAFETY_INTRO,
    highlights: [
      'Any Combination of AC Type2 (IEC 62196-2) with IEC 60309 Industrial Socket (or 16 Amp Domestic Socket)',
      'Charge all types of EVs (2Ws, 3Ws and 4Ws)',
      '3 outputs for charging',
    ],
    detailImage: '/assets/ev/products/ac-hybrid-charger-detail.png',
    catalogImage: '/assets/ev/products/ac-hybrid-charger-catalog.png',
    iconGraphic: '/assets/ev/products/ac-hybrid-charger.png',
    specColumns: ['AC Charger – 14kW Hybrid'],
    specs: [
      { category: 'Input Power', parameter: 'Rated Power', values: ['14 kW'] },
      { parameter: 'Input voltage', values: ['415V AC, 3 phase'] },
      { category: 'Output Power', parameter: 'Number of Output', values: ['3'] },
      { parameter: 'Output current', values: ['0-32A + 0-16A + 0-16A'] },
      {
        parameter: 'Output Charging Outlet',
        values: ['Outlet 1: Type2 IEC 62196 · Outlet 2 and 3: IEC 60309 Socket'],
      },
      { parameter: 'Output voltage', values: ['230V AC'] },
      { category: 'User Interface and Controls', parameter: 'Display', values: ['4.3″ HMI LCD Display'] },
      { parameter: 'Push Button', values: ['Emergency Stop'] },
      { parameter: 'User Authentication', values: ['RFID + OCPPv1.6'] },
      { category: 'Environment', parameter: 'Ambient Temperature', values: ['-20°C to 55°C'] },
      { parameter: 'Storage Temperature', values: ['-40°C to 70°C'] },
      { parameter: 'Altitude', values: ['<2000 Mtr'] },
      { parameter: 'Humidity', values: ['<95%, Non condensing'] },
      { category: 'Communication', parameter: 'External', values: ['WiFi, RS485, LAN/4G + OCPPv1.6'] },
      { parameter: 'Metering and Billing', values: ['Available'] },
      { parameter: 'Charging Operation', values: ['Swipe card / Scan code / APP based authentication'] },
      {
        category: 'Protection',
        parameter: 'Input/ Output protection',
        values: [
          'Over/Under voltage protection, Overload protection, Short circuit protection, Current leakage protection, Grounding protection, Surge protection, Over/Under temperature',
        ],
      },
      { parameter: 'Mechanical Protection', values: ['IP54'] },
      { parameter: 'Cooling', values: ['Natural Cooling'] },
      {
        category: 'Compliance & Mounting',
        parameter: 'Regulation',
        values: ['As per IEC 61851-1:2017, IEC 61851-21-2'],
      },
      { parameter: 'Safety', values: ['CE'] },
      { parameter: 'Certification', values: ['Not Applicable'] },
      { parameter: 'Mounting', values: ['Wall / Pole Mount'] },
    ],
  },
  {
    id: 'ac-type-2-charger',
    slug: 'ac-type-2-charger',
    name: 'AC Type-2 Charger',
    fullTitle: 'VIYA EV AC Type2 Charger',
    category: 'AC',
    powerRange: '3.3 kW – 22 kW',
    shortDescription: 'Our Type 2 AC chargers are ARAI certified EV charging solutions that meet industry standards.',
    safetyIntro: EV_SAFETY_INTRO,
    highlights: [
      'Supports output range of 3.3kW to 22kW',
      '3.3 KW / 7.2 KW / 11 KW / 22 KW',
      'Charging sockets as per IEC 62196-2',
      '1/2 outputs for charging',
      '1/3 Phase',
    ],
    detailImage: '/assets/ev/products/ac-type2-charger-detail.png',
    catalogImage: '/assets/ev/products/ac-type2-charger-catalog.png',
    iconGraphic: '/assets/ev/products/ac-type2-charger.png',
    specColumns: ['3.3 kW', '7.4 kW (1-Ph)', '7.4 kW (3-Ph)', '11 kW', '22 kW'],
    specs: [
      { category: 'Input Power', parameter: 'Rated Power', values: ['3.3 kW', '7.4 kW', '7.4 kW', '11 kW', '22 kW'] },
      {
        parameter: 'Input voltage',
        values: [
          '230V AC, Single phase',
          '230V AC, Single phase',
          '415V AC, 3 phase',
          '415V AC, 3 phase',
          '415V AC, 3 phase',
        ],
      },
      { category: 'Output Power', parameter: 'Number of Output', values: ['1', '1', '2', '1 or 2', '1 or 2'] },
      {
        parameter: 'Output current',
        values: ['0-16A', '0-32A', '0-32A', '0-16A per phase', '0-32A per phase'],
      },
      {
        parameter: 'Output Charging Outlet',
        values: ['IEC62196 Type2', 'IEC62196 Type2', 'IEC62196 Type2', 'IEC62196 Type2', 'IEC62196 Type2'],
      },
      {
        parameter: 'Output voltage',
        values: ['230V AC', '230V AC', '230V AC', '415V AC', '415V AC'],
      },
      {
        category: 'User Interface and Controls',
        parameter: 'Display',
        values: ['Optional', '4.3″ HMI LCD Display', '4.3″ HMI LCD Display', '4.3″ HMI LCD Display', '4.3″ HMI LCD Display'],
      },
      {
        parameter: 'Push Button',
        values: ['Emergency Stop', 'Emergency Stop', 'Emergency Stop', 'Emergency Stop', 'Emergency Stop'],
      },
      {
        parameter: 'User Authentication',
        values: ['RFID + OCPPv1.6', 'RFID + OCPPv1.6', 'RFID + OCPPv1.6', 'RFID + OCPPv1.6', 'RFID + OCPPv1.6'],
      },
      {
        category: 'Environment',
        parameter: 'Ambient Temperature',
        values: ['-20°C to 55°C', '-20°C to 55°C', '-20°C to 55°C', '-20°C to 55°C', '-20°C to 55°C'],
      },
      {
        parameter: 'Storage Temperature',
        values: ['-40°C to 70°C', '-40°C to 70°C', '-40°C to 70°C', '-40°C to 70°C', '-40°C to 70°C'],
      },
      { parameter: 'Altitude', values: ['<2000 Mtr', '<2000 Mtr', '<2000 Mtr', '<2000 Mtr', '<2000 Mtr'] },
      {
        parameter: 'Humidity',
        values: [
          '<95%, Non condensing',
          '<95%, Non condensing',
          '<95%, Non condensing',
          '<95%, Non condensing',
          '<95%, Non condensing',
        ],
      },
      {
        category: 'Communication',
        parameter: 'External',
        values: [
          'WiFi, RS485, LAN/4G + OCPPv1.6',
          'WiFi, RS485, LAN/4G + OCPPv1.6',
          'WiFi, RS485, LAN/4G + OCPPv1.6',
          'WiFi, RS485, LAN/4G + OCPPv1.6',
          'WiFi, RS485, LAN/4G + OCPPv1.6',
        ],
      },
      {
        parameter: 'Metering and Billing',
        values: ['Available', 'Available', 'Available', 'Available', 'Available'],
      },
      {
        category: 'Protection & Compliance',
        parameter: 'Mechanical Protection',
        values: ['IP54', 'IP54', 'IP54', 'IP54', 'IP54'],
      },
      {
        parameter: 'Cooling',
        values: ['Natural Cooling', 'Natural Cooling', 'Natural Cooling', 'Natural Cooling', 'Natural Cooling'],
      },
      {
        parameter: 'Regulation',
        values: [
          'IEC 61851-1:2017, IEC 61851-21-2',
          'IEC 61851-1:2017, IEC 61851-21-2',
          'IEC 61851-1:2017, IEC 61851-21-2',
          'IEC 61851-1:2017, IEC 61851-21-2',
          'IEC 61851-1:2017, IEC 61851-21-2',
        ],
      },
      {
        parameter: 'Safety & Certification',
        values: ['CE / ARAI', 'CE / ARAI', 'CE / ARAI', 'CE / ARAI', 'CE / ARAI'],
      },
      {
        parameter: 'Mounting',
        values: ['Wall / Pole Mount', 'Wall / Pole Mount', 'Wall / Pole Mount', 'Wall / Pole Mount', 'Wall / Pole Mount'],
      },
    ],
  },
  {
    id: 'dc-charger',
    slug: 'dc-charger',
    name: 'DC Charger',
    fullTitle: 'VIYA EV DC Charger',
    category: 'DC',
    powerRange: '15 kW – 30 kW',
    shortDescription: 'Our DC chargers are suitable for quick charging of Log9 batteries.',
    safetyIntro: EV_SAFETY_INTRO,
    highlights: [
      'Supports BEVC-DC001 Specifications',
      '15 KW / 30 KW',
      'Charging gun as per GB/T 20234.3 compliance',
      '1-2 outputs for charging',
      '3 Phase',
    ],
    detailImage: '/assets/ev/products/dc-charger-detail.png',
    catalogImage: '/assets/ev/products/dc-charger-catalog.jpg',
    iconGraphic: '/assets/ev/products/dc-charger.png',
    specColumns: ['DC001 – 15 kW (GB/T)', 'DC001 – 30 kW (GB/T)'],
    specs: [
      { category: 'Power', parameter: 'Rated Power', values: ['15 kW', '30 kW'] },
      { parameter: 'Number of output', values: ['1', '2'] },
      { parameter: 'Output current (per gun)', values: ['200A max', '200A max'] },
      {
        parameter: 'Input voltage',
        values: ['415 Vac (±15%), 50 Hz Three phase', '415 Vac (±15%), 50 Hz Three phase'],
      },
      { parameter: 'Output Charging Outlet', values: ['GB/T 20234.3', 'GB/T 20234.3'] },
      { parameter: 'Output voltage', values: ['40-100V DC', '40-100V DC'] },
      { parameter: 'Power Factor', values: ['≥0.98', '≥0.98'] },
      { parameter: 'Efficiency', values: ['≥95%', '≥95%'] },
      { category: 'User Interface', parameter: 'Display', values: ['7” TFT LCD with touch', '7” TFT LCD with touch'] },
      { parameter: 'Push Button', values: ['Emergency Stop', 'Emergency Stop'] },
      { parameter: 'User Authorization', values: ['RFID + OCPP v1.6', 'RFID + OCPP v1.6'] },
      { category: 'Environment', parameter: 'Ambient Temperature', values: ['-20°C to 55°C', '-20°C to 55°C'] },
      { parameter: 'Storage Temperature', values: ['-40°C to 70°C', '-40°C to 70°C'] },
      { parameter: 'Altitude', values: ['<2500 m', '<2500 m'] },
      { parameter: 'Humidity', values: ['<95%, Non condensing', '<95%, Non condensing'] },
      {
        category: 'Communication',
        parameter: 'External',
        values: ['WiFi, RS485, LAN/4G + OCPPv1.6', 'WiFi, RS485, LAN/4G + OCPPv1.6'],
      },
      { parameter: 'Metering and Billing', values: ['Available', 'Available'] },
      {
        parameter: 'Charging Operation',
        values: ['RFID Card / Scan QR Code / Mobile App', 'RFID Card / Scan QR Code / Mobile App'],
      },
      {
        category: 'Protection',
        parameter: 'Input/Output protection',
        values: [
          'Over/Under voltage, Overload, Short circuit, Current leakage, Grounding, Surge, Over/Under temperature',
          'Over/Under voltage, Overload, Short circuit, Current leakage, Grounding, Surge, Over/Under temperature',
        ],
      },
      { parameter: 'Protection level', values: ['IP54', 'IP54'] },
      { parameter: 'Cooling', values: ['Forced Air Cooling', 'Forced Air Cooling'] },
      {
        category: 'Compliance & Mounting',
        parameter: 'Regulation',
        values: ['As per IEC 61851-1:2017, IEC 61851-21-2', 'As per IEC 61851-1:2017, IEC 61851-21-2'],
      },
      { parameter: 'Safety & Certification', values: ['CE / ARAI', 'CE / ARAI'] },
      { parameter: 'Mounting', values: ['Floor Mount', 'Floor Mount'] },
    ],
  },
  {
    id: 'dc-ccs2-charger',
    slug: 'dc-ccs2-charger',
    name: 'DC CCS2 Charger',
    fullTitle: 'VIYA EV DC CCS2 Charger',
    category: 'DC',
    powerRange: '15 kW – 240 kW',
    shortDescription:
      'Our DC fast chargers CCS2 are suitable for fast charging of electric cars and are available in wall/floor models.',
    safetyIntro: EV_SAFETY_INTRO,
    highlights: [
      'Single Gun: 30kW · Dual Gun: 60kW, 120kW, 180kW, 240kW',
      'Supports output range from 30 kW to 240kW',
      'Charging guns: CCS2',
      '1-2 outputs for charging',
      '3 Phase',
    ],
    detailImage: '/assets/ev/products/dc-ccs2-charger-detail.png',
    catalogImage: '/assets/ev/products/dc-ccs2-charger-catalog.jpg',
    iconGraphic: '/assets/ev/products/dc-ccs2-charger.png',
    specColumns: ['15 kW', '30 kW', '60 kW', '120 kW', '240 kW'],
    specs: [
      { category: 'Power', parameter: 'Rated Power', values: ['15 kW', '30 kW', '60 kW', '120 kW', '240 kW'] },
      {
        parameter: 'Number of output',
        values: ['Single Gun', 'Single or Dual Gun', 'Single or Dual Gun', 'Single or Dual Gun', 'Dual Gun'],
      },
      {
        parameter: 'Output current (per gun)',
        values: ['40A max', '80A max', '150A max', '200A Max', '200A Max'],
      },
      {
        parameter: 'Input voltage',
        values: [
          '415 Vac (±10%), 50 Hz 3-Ph',
          '415 Vac (±10%), 50 Hz 3-Ph',
          '415 Vac (±10%), 50 Hz 3-Ph',
          '415 Vac (±10%), 50 Hz 3-Ph',
          '415 Vac (±10%), 50 Hz 3-Ph',
        ],
      },
      { parameter: 'Output Charging Outlet', values: ['CCS2', 'CCS2', 'CCS2', 'CCS2', 'CCS2'] },
      {
        parameter: 'Output voltage',
        values: ['150-1000V DC', '150-1000V DC', '150-1000V DC', '150-1000V DC', '150-1000V DC'],
      },
      { parameter: 'Power Factor', values: ['≥0.98', '≥0.98', '≥0.98', '≥0.98', '≥0.98'] },
      { parameter: 'Efficiency', values: ['≥95%', '≥95%', '≥95%', '≥95%', '≥95%'] },
      {
        category: 'User Interface',
        parameter: 'Display',
        values: [
          '7” TFT LCD with touch',
          '7” TFT LCD with touch',
          '7” TFT LCD with touch',
          '7” TFT LCD with touch',
          '7” TFT LCD with touch',
        ],
      },
      {
        parameter: 'Push Button',
        values: ['Emergency Stop', 'Emergency Stop', 'Emergency Stop', 'Emergency Stop', 'Emergency Stop'],
      },
      {
        parameter: 'User Authorization',
        values: [
          'RFID + OCPP v1.6',
          'RFID + OCPP v1.6',
          'RFID + OCPP v1.6',
          'RFID + OCPP v1.6',
          'RFID + OCPP v1.6',
        ],
      },
      {
        category: 'Environment',
        parameter: 'Ambient Temperature',
        values: ['-20°C to 55°C', '-20°C to 55°C', '-20°C to 55°C', '-20°C to 55°C', '-20°C to 55°C'],
      },
      {
        parameter: 'Storage Temperature',
        values: ['-40°C to 70°C', '-40°C to 70°C', '-40°C to 70°C', '-40°C to 70°C', '-40°C to 70°C'],
      },
      { parameter: 'Altitude', values: ['<2000 m', '<2000 m', '<2000 m', '<2000 m', '<2000 m'] },
      {
        parameter: 'Humidity',
        values: [
          '<95%, Non condensing',
          '<95%, Non condensing',
          '<95%, Non condensing',
          '<95%, Non condensing',
          '<95%, Non condensing',
        ],
      },
      {
        category: 'Communication & Safety',
        parameter: 'External',
        values: [
          'WiFi, RS485, LAN/4G + OCPPv1.6',
          'WiFi, RS485, LAN/4G + OCPPv1.6',
          'WiFi, RS485, LAN/4G + OCPPv1.6',
          'WiFi, RS485, LAN/4G + OCPPv1.6',
          'WiFi, RS485, LAN/4G + OCPPv1.6',
        ],
      },
      { parameter: 'Protection level', values: ['IP54', 'IP54', 'IP54', 'IP54', 'IP54'] },
      {
        parameter: 'Cooling',
        values: [
          'Forced Air Cooling',
          'Forced Air Cooling',
          'Forced Air Cooling',
          'Forced Air Cooling',
          'Forced Air Cooling',
        ],
      },
      {
        parameter: 'Safety & Certification',
        values: ['CE / ARAI', 'CE / ARAI', 'CE / ARAI', 'CE / ARAI', 'CE / ARAI'],
      },
      {
        parameter: 'Mounting',
        values: ['Wall/ Stand Mount', 'Wall/ Stand Mount', 'Floor Mount', 'Floor Mount', 'Floor Mount'],
      },
    ],
  },
  {
    id: 'combo-charger',
    slug: 'combo-charger',
    name: 'Combo Charger',
    fullTitle: 'VIYA EV Combo Charger',
    category: 'Combo',
    powerRange: '142 kW (3 Outputs)',
    shortDescription: 'Combo Chargers are the most ideal for public charging stations for vehicles and transports.',
    safetyIntro: EV_SAFETY_INTRO,
    highlights: [
      'Charging Guns: CCS2 & AC Type 2 connector',
      'Smart Card, QR/App server based online payment',
      '3 outputs for charging',
      'Smart Charging Solution – Takes Care of Grid Load & varying charging demand',
    ],
    detailImage: '/assets/ev/products/combo-charger-detail.png',
    catalogImage: '/assets/ev/products/combo-charger-catalog.jpg',
    iconGraphic: '/assets/ev/products/combo-charger.png',
    specColumns: ['Combo Charger – 142 kW'],
    specs: [
      { category: 'Power', parameter: 'Rated Power', values: ['142 kW'] },
      { parameter: 'Number of output', values: ['3'] },
      { parameter: 'Output current (per gun)', values: ['2 * 150 A + 1 * 180 A Max'] },
      { parameter: 'Input voltage', values: ['415 Vac (±15%), 50 Hz Three phase'] },
      {
        parameter: 'Output Charging Outlet',
        values: ['60 kW CCS2 + 60 kW CCS2 / Chademo + 22 kW AC Type 2'],
      },
      { parameter: 'Output voltage', values: ['150-1000V DC / 415V AC'] },
      { parameter: 'Power Factor', values: ['≥0.98'] },
      { parameter: 'Efficiency', values: ['≥95%'] },
      { category: 'User Interface', parameter: 'Display', values: ['7” TFT LCD with touch'] },
      { parameter: 'Push Button', values: ['Emergency Stop'] },
      { parameter: 'User Authorization', values: ['RFID + OCPP v1.6'] },
      { category: 'Environment', parameter: 'Ambient Temperature', values: ['-20°C to 55°C'] },
      { parameter: 'Storage Temperature', values: ['-40°C to 70°C'] },
      { parameter: 'Altitude', values: ['<2500 m'] },
      { parameter: 'Humidity', values: ['<95%, Non condensing'] },
      { category: 'Communication', parameter: 'External', values: ['WiFi, RS485, LAN/4G + OCPPv1.6'] },
      { parameter: 'Metering and Billing', values: ['Available'] },
      { parameter: 'Charging Operation', values: ['RFID Card / Scan QR Code / Mobile App'] },
      {
        category: 'Protection',
        parameter: 'Input/Output protection',
        values: [
          'Over/Under voltage protection, Overload protection, Short circuit protection, Current leakage protection, Grounding protection, Surge protection, Over/Under temperature',
        ],
      },
      { parameter: 'Protection level', values: ['IP54'] },
      { parameter: 'Cooling', values: ['Forced Air Cooling'] },
      {
        category: 'Compliance & Mounting',
        parameter: 'Regulation',
        values: ['As per IEC 61851-1:2017, IEC 61851-21-2'],
      },
      { parameter: 'Safety', values: ['CE'] },
      { parameter: 'Certification', values: ['ARAI'] },
      { parameter: 'Mounting', values: ['Floor Mount'] },
    ],
  },
];

export const EV_HOME_SOLUTIONS_CARDS = [
  {
    title: 'Our Products',
    description: 'EV products are produced locally by VIYA EV, which also supplies and maintains them all over India.',
    image: '/assets/ev/ev-our-products.png',
    cta: 'Inquiry',
  },
  {
    title: 'EV Solutions',
    description:
      'Our product line includes charging heads, power modules, smart, and AC and DC equipment. EV Charging Facilities.',
    image: '/assets/ev/ev-solutions-card.png',
    cta: 'Inquiry',
  },
  {
    title: 'Our Distributor',
    description:
      'Wanted distributors & top dealers of Electric Vehicle, E Vehicles (EV), Hybrid Electric Vehicle (HEV), Electric SUV, Hybrid Cars.',
    image: '/assets/ev/ev-our-distributor.png',
    cta: 'Inquiry',
  },
  {
    title: 'Our EV Stations',
    description:
      'Discover nearby locations to charge your electric vehicle. Address, contact details of an EV charging station.',
    image: '/assets/ev/ev-our-stations.png',
    cta: 'Inquiry',
  },
];

export const EV_HIGHLIGHTS = [
  {
    title: 'EV Products',
    description: 'Our product line includes charging heads, power modules, smart, and AC and DC equipment.',
  },
  {
    title: 'Top Rated Products',
    description: 'We have selected these best things to sell online from top ecommerce stores in all our India.',
  },
  {
    title: 'Legit Products',
    description:
      'At Reliable Products, we pride ourselves on providing the highest quality and Certified AC Charger, DC Charger, Combo Charger.',
  },
];

export const EV_ABOUT_DATA = {
  heading: 'Viya Electric: Driving Sustainable Mobility',
  introParagraphs: [
    "Viya Electric, a proud member of the Viya Group, is a leading player in the electric vehicle (EV) industry, offering a comprehensive range of services aimed at accelerating the transition to sustainable mobility. Here's a brief overview of what Viya Electric has to offer:",
    'With a focus on innovation, reliability, and sustainability, Viya Electric is dedicated to shaping the future of transportation and empowering communities to embrace clean and efficient mobility solutions. Join us in driving towards a greener and brighter tomorrow with Viya Electric.',
  ],
  services: [
    {
      title: 'EV Charger Manufacturing',
      description:
        'Viya Electric specializes in the design, manufacturing, and distribution of high-quality EV charging solutions. From home chargers to commercial and public charging stations, our products are built to the highest standards, ensuring reliability, efficiency, and user-friendliness.',
    },
    {
      title: 'EV Advisory Services',
      description:
        'Viya Electric goes beyond hardware solutions, offering comprehensive EV advisory services to support individuals, businesses, and municipalities in their electrification journey. From site planning and infrastructure deployment to energy management and regulatory compliance, our team of experts provides tailored solutions to meet specific needs and goals.',
    },
    {
      title: 'CPO (Charge Point Operator) Services',
      description:
        'As a Charge Point Operator, Viya Electric manages and operates charging networks, providing seamless and convenient charging experiences for EV owners. Our network of charging stations is strategically located to cater to the needs of urban, suburban, and rural areas, contributing to the widespread adoption of electric vehicles.',
    },
    {
      title: 'Quality Products',
      description:
        'At Viya Electric, quality is paramount. We prioritize the use of premium materials and advanced technologies in our products, ensuring durability, performance, and longevity. Our commitment to quality extends to our services, where we strive to deliver excellence in every interaction.',
    },
  ],
  visionHeading: 'Vision',
  visionText:
    'We envisage an India where a climate-conscious public utilise electric vehicles without compromising on convenience, or sustainability. Our desire to realise this dream is driven by everything we do, from our products, to partners.',
  chargingHeading: 'Charging Sustainable Mobility',
  chargingText:
    'We envisage an India where a climate-conscious public utilize electric vehicles without compromising on convenience, or sustainability. Our desire to realize this dream is driven by everything we do, from our products, to partners.',
  aimHeading: 'A I M',
  aimText:
    'We’re supercharging the Future Of Electric Mobility In India, building a network strong & reliable enough to usher in a New Era of Sustainability.',
  strategicPillars: [
    {
      title: 'Technological Innovation',
      description:
        'Drive technological innovation by integrating cutting-edge features such as smart charging, renewable energy integration, and predictive maintenance.',
    },
    {
      title: 'Collaborative Partnerships',
      description:
        'Foster strategic partnerships with automakers, energy providers, municipalities, and other stakeholders to accelerate the adoption of electric vehicles and infrastructure.',
    },
    {
      title: 'Data-Driven Insights',
      description:
        'Utilize data analytics to optimize charging station placement, enhance operational efficiency, and personalize services for users.',
    },
    {
      title: 'Global Expansion',
      description:
        'Expand our footprint globally, contributing to the electrification of transportation and supporting the development of EV ecosystems worldwide.',
    },
    {
      title: 'Continuous Improvement',
      description:
        'Embrace a culture of continuous improvement, agility, and adaptability to stay ahead in the dynamic EV market landscape.',
    },
  ],
};

export interface EvCareerJob {
  id: string;
  title: string;
  department: string;
  organization: string;
  employmentType: string;
  experience: string;
  datePosted: string;
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const EV_CAREER_JOBS: EvCareerJob[] = [
  {
    id: '636',
    title: 'Senior JAVA Developer',
    department: 'EV Cloud & CMS Engineering',
    organization: 'EV (Viya EV Solutions)',
    employmentType: 'Full-time',
    experience: '4 – 7 Years',
    datePosted: 'October 8, 2024',
    location: 'Ahmedabad, Gujarat',
    summary:
      'Design and scale resilient backend microservices, OCPP charging network APIs, and real-time telemetry platforms powering Viya EV charging infrastructure.',
    responsibilities: [
      'Architect and maintain high-availability Java & Spring Boot microservices for EV charger management (CMS) and live session monitoring.',
      'Build and optimize OCPP 1.6J / 2.0.1 WebSocket integrations, billing workflows, RFID/mobile authentication, and tariff engines.',
      'Collaborate with embedded firmware, mobile, and QA teams to deliver reliable APIs with low latency and zero-downtime releases.',
      'Lead code reviews, database query tuning, and security hardening across production cloud environments.',
    ],
    requirements: [
      '4+ years of hands-on backend development experience with Java (17+), Spring Boot, RESTful APIs, and microservices architecture.',
      'Strong proficiency with relational databases (PostgreSQL / MySQL), caching layers (Redis), and message brokers.',
      'Practical experience with WebSockets, concurrent/event-driven systems, Git workflows, and containerized cloud deployments.',
      'B.E. / B.Tech or MCA in Computer Science, IT, or equivalent engineering discipline.',
    ],
  },
  {
    id: '637',
    title: 'EV Charger Embedded Firmware Engineer',
    department: 'EV Hardware & Firmware R&D',
    organization: 'EV (Viya EV Solutions)',
    employmentType: 'Full-time',
    experience: '3 – 6 Years',
    datePosted: 'November 14, 2024',
    location: 'Ahmedabad, Gujarat',
    summary:
      'Develop robust embedded C/C++ firmware for AC, DC fast, and Combo EV chargers supporting power module control, safety interlocks, and smart grid load balancing.',
    responsibilities: [
      'Write and test production-grade RTOS firmware for ARM Cortex-M / STM32 / ESP32 controllers inside AC and DC EV charging stations.',
      'Implement charging protocols (IEC 61851, CAN bus, RS485/Modbus, PLC/DIN 70121) alongside 4G-LTE, Wi-Fi, and Ethernet OCPP connectivity.',
      'Develop hardware protection logic for over-current, earth leakage, thermal derating, emergency stop, and surge monitoring.',
      'Support ARAI / CE certification testing, OTA firmware update pipelines, and root-cause diagnostics with hardware engineers.',
    ],
    requirements: [
      '3+ years of embedded firmware experience in C / C++ on microcontrollers and real-time operating systems (FreeRTOS / Zephyr).',
      'Hands-on expertise with CAN, RS485, UART, SPI, I2C, RFID readers, energy meters, and industrial power electronics.',
      'Familiarity with EV charging standards (IEC 61851, ISO 15118, OCPP) and lab debugging tools (oscilloscopes, logic analyzers).',
      'B.E. / B.Tech in Electronics, Electrical, Instrumentation, or Embedded Systems Engineering.',
    ],
  },
  {
    id: '638',
    title: 'EV Charging Project & Commissioning Engineer',
    department: 'EV Infrastructure & Field Operations',
    organization: 'EV (Viya EV Solutions)',
    employmentType: 'Full-time',
    experience: '2 – 5 Years',
    datePosted: 'December 2, 2024',
    location: 'Ahmedabad, Gujarat',
    summary:
      'Lead site feasibility surveys, electrical installation supervision, charger commissioning, and CPO network onboarding for commercial, fleet, and highway EV stations.',
    responsibilities: [
      'Conduct technical site surveys, LT/HT electrical load assessments, earthing checks, and single-line diagram coordination with clients.',
      'Supervise physical installation, wiring, protection switchgear setup, and commissioning of Viya AC, DC fast, and Combo chargers.',
      'Configure OCPP backend connectivity, execute functional acceptance testing, and hand over ready-to-operate charging hubs.',
      'Provide post-commissioning technical support, preventive maintenance audits, and training for partner site operators.',
    ],
    requirements: [
      '2+ years of field project execution or commissioning experience in EV charging stations, solar/power systems, or industrial electrical projects.',
      'Solid understanding of 3-phase AC/DC power distribution, switchgear, earthing standards, and electrical safety compliance.',
      'Strong client communication, site documentation, and on-site fault troubleshooting skills.',
      'B.E. / B.Tech or Diploma in Electrical Engineering with willingness to travel for pan-India installations.',
    ],
  },
];
