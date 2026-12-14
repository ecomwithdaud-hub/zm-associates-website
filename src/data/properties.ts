export type SocietyName =
  | 'DHA Lahore'
  | 'MGH Pakistan'
  | 'Nova Homes'
  | 'Inmol Housing';

export type PropertyCategory =
  | 'Residential Plot'
  | 'Commercial Plot'
  | 'Plot File'
  | 'Villa/House';

export type PlotSize =
  | '2 Marla'
  | '3 Marla'
  | '4 Marla'
  | '5 Marla'
  | '10 Marla'
  | '1 Kanal';

export interface PropertyListing {
  id: string;
  title: string;
  society: SocietyName;
  projectSlug: 'dha-lahore' | 'mgh-pakistan' | 'nova-homes' | 'inmol-housing';
  category: PropertyCategory;
  size: PlotSize;
  location: string;
  paymentType: string;
  statusTag: string;
  highlights: string[];
  description: string;
}

export const societyOptions: SocietyName[] = [
  'DHA Lahore',
  'MGH Pakistan',
  'Nova Homes',
  'Inmol Housing',
];

export const categoryOptions: PropertyCategory[] = [
  'Residential Plot',
  'Commercial Plot',
  'Plot File',
  'Villa/House',
];

export const sizeOptions: PlotSize[] = [
  '2 Marla',
  '3 Marla',
  '4 Marla',
  '5 Marla',
  '10 Marla',
  '1 Kanal',
];

export const properties: PropertyListing[] = [
  {
    id: 'dha-1k-res-plot',
    title: '1 Kanal Prime Residential Plot — DHA Lahore',
    society: 'DHA Lahore',
    projectSlug: 'dha-lahore',
    category: 'Residential Plot',
    size: '1 Kanal',
    location: 'DHA Lahore (Phases 6, 7 & 8)',
    paymentType: 'Cash / Direct DHA Transfer',
    statusTag: 'Possession Ready',
    highlights: ['Verified NDC', 'Near Park & Mosque', 'Ready for Construction'],
    description:
      'Level residential plot in a developed DHA Lahore sector with underground utilities and straightforward transfer through our 126-H Commercial office.',
  },
  {
    id: 'dha-10m-house',
    title: '10 Marla Architect-Designed House — DHA Lahore',
    society: 'DHA Lahore',
    projectSlug: 'dha-lahore',
    category: 'Villa/House',
    size: '10 Marla',
    location: 'DHA Lahore (Established Phases)',
    paymentType: 'Cash / Transfer',
    statusTag: 'Move-In Ready',
    highlights: ['Solid Construction', '5 Bedrooms', 'Modern Elevation'],
    description:
      'Well-proportioned family residence inspected for structural quality, ideal for local buyers or overseas families seeking immediate possession.',
  },
  {
    id: 'dha-4m-commercial',
    title: '4 Marla Commercial Plot — DHA Lahore',
    society: 'DHA Lahore',
    projectSlug: 'dha-lahore',
    category: 'Commercial Plot',
    size: '4 Marla',
    location: 'DHA Lahore Commercial Zone',
    paymentType: 'Cash / Direct Transfer',
    statusTag: 'High Rental Yield',
    highlights: ['Main Commercial Access', 'Strong Footfall', 'Verified Title'],
    description:
      'Commercial investment plot suitable for retail and office plaza development with strong rental demand in DHA Lahore.',
  },
  {
    id: 'dha-5m-file',
    title: '5 Marla Allocation / Affidavit File — DHA Lahore',
    society: 'DHA Lahore',
    projectSlug: 'dha-lahore',
    category: 'Plot File',
    size: '5 Marla',
    location: 'DHA Lahore Phase 9 Prism / Town',
    paymentType: 'Cash / Market Rate',
    statusTag: 'Liquid Investment',
    highlights: ['Verified File Status', 'High Liquidity', 'Overseas Friendly'],
    description:
      'Authenticated DHA Lahore plot file verified directly prior to token and transfer, suited for medium-term capital preservation.',
  },
  {
    id: 'mgh-5m-file',
    title: '5 Marla Residential Plot File — Mangla Greens Housing',
    society: 'MGH Pakistan',
    projectSlug: 'mgh-pakistan',
    category: 'Plot File',
    size: '5 Marla',
    location: 'Main GT Road, Mangla Cantt',
    paymentType: 'Installment / Cash',
    statusTag: 'Balloting Soon',
    highlights: ['Ready Utilities', '24/7 Security', 'Lake-Facing Corridor'],
    description:
      'Entry-level 5 Marla plot file in Mangla 1 Core Project, adjacent to Mangla Water Resort with upcoming M-13 Motorway access.',
  },
  {
    id: 'mgh-10m-file',
    title: '10 Marla Residential Plot File — Mangla Greens Housing',
    society: 'MGH Pakistan',
    projectSlug: 'mgh-pakistan',
    category: 'Plot File',
    size: '10 Marla',
    location: 'Main GT Road, Mangla Cantt',
    paymentType: 'Installment / Cash',
    statusTag: 'Balloting Soon',
    highlights: ['35 Mins to Islamabad (M-13)', '90 Mins to Lahore (M-13)', 'Water & Electricity Ready'],
    description:
      'Spacious 10 Marla residential file ideal for overseas Pakistanis from Mirpur, Jhelum, and twin cities seeking a secure gated community.',
  },
  {
    id: 'mgh-1k-file',
    title: '1 Kanal Estate Plot File — Mangla Greens Housing',
    society: 'MGH Pakistan',
    projectSlug: 'mgh-pakistan',
    category: 'Plot File',
    size: '1 Kanal',
    location: 'Main GT Road, Mangla Cantt',
    paymentType: 'Installment / Cash',
    statusTag: 'Premium Category',
    highlights: ['Lake-Facing Living', 'Gated Cantt Vicinity', 'Possession Expected Soon'],
    description:
      'Generous 1 Kanal residential plot file in MGH Pakistan offering serene lakeside surroundings and direct Main GT Road access.',
  },
  {
    id: 'nova-3m-res',
    title: '3 Marla Residential Plot — Nova Homes',
    society: 'Nova Homes',
    projectSlug: 'nova-homes',
    category: 'Residential Plot',
    size: '3 Marla',
    location: 'Paandoky, Sue-Asal Road, Ferozepur Road, Lahore',
    paymentType: '3-Year / 4-Year Installments',
    statusTag: 'Booking Open',
    highlights: ['5 Mins to Ferozepur Road', '10 Mins to Ring Road', 'Gated & Boundary Walled'],
    description:
      'Affordable residential plot in Nova Homes (DMB International) with carpeted roads, sewerage, masjid, school, and 24/7 online security.',
  },
  {
    id: 'nova-5m-res',
    title: '5 Marla Residential Plot — Nova Homes',
    society: 'Nova Homes',
    projectSlug: 'nova-homes',
    category: 'Residential Plot',
    size: '5 Marla',
    location: 'Paandoky, Sue-Asal Road, Ferozepur Road, Lahore',
    paymentType: '3-Year / 4-Year Installments',
    statusTag: 'Booking Open',
    highlights: ['4 Mins to Central Park', 'Community Center & Park', 'Easy Installment Schedule'],
    description:
      'Well-located 5 Marla family residential plot with complete civic amenities and fast connectivity to Metro Bus and Gajumata Interchange.',
  },
  {
    id: 'nova-2m-com',
    title: '2 Marla Commercial Plot — Nova Homes (4-Year Plan)',
    society: 'Nova Homes',
    projectSlug: 'nova-homes',
    category: 'Commercial Plot',
    size: '2 Marla',
    location: 'Main Commercial Avenue, Nova Homes, Lahore',
    paymentType: '4-Year Installment Plan',
    statusTag: '4-Year Plan',
    highlights: ['4-Year Installments', 'High Local Catchment', 'DMB International Project'],
    description:
      'Compact 2 Marla commercial plot offered on a structured 4-year installment plan for retail shops and neighborhood businesses.',
  },
  {
    id: 'nova-4m-com',
    title: '4 Marla Commercial Plot — Nova Homes (4-Year Plan)',
    society: 'Nova Homes',
    projectSlug: 'nova-homes',
    category: 'Commercial Plot',
    size: '4 Marla',
    location: 'Main Commercial Avenue, Nova Homes, Lahore',
    paymentType: '4-Year Installment Plan',
    statusTag: '4-Year Plan',
    highlights: ['4-Year Installments', 'Prime Boulevard Visibility', 'Ideal for Multi-Storey Plaza'],
    description:
      'Full 4 Marla commercial plot in Nova Homes designed for commercial plazas, pharmacies, banks, and offices on a 4-year installment plan.',
  },
  {
    id: 'nova-3m-villa',
    title: '3 Marla Smart Designer Villa — Nova Homes',
    society: 'Nova Homes',
    projectSlug: 'nova-homes',
    category: 'Villa/House',
    size: '3 Marla',
    location: 'Nova Homes, Sue-Asal Road, Lahore',
    paymentType: 'Installment / Cash',
    statusTag: 'Designer Villa',
    highlights: ['Smart Architectural Layout', '24/7 Online Security', 'School & Masjid Inside'],
    description:
      'Efficiently planned 3 Marla Smart Designer Villa offering turnkey family living within a boundary-walled Lahore community.',
  },
  {
    id: 'nova-5m-villa',
    title: '5 Marla Executive Designer Villa — Nova Homes',
    society: 'Nova Homes',
    projectSlug: 'nova-homes',
    category: 'Villa/House',
    size: '5 Marla',
    location: 'Nova Homes, Sue-Asal Road, Lahore',
    paymentType: 'Installment / Cash',
    statusTag: 'Executive Villa',
    highlights: ['Executive Floor Plan', '15 Mins to Raiwind Road', '25 Mins to Lahore Airport'],
    description:
      'Contemporary 5 Marla Executive Designer Villa by DMB International combining practical family spaces with secure community facilities.',
  },
  {
    id: 'nova-10m-villa',
    title: '10 Marla Royal Designer Villa — Nova Homes',
    society: 'Nova Homes',
    projectSlug: 'nova-homes',
    category: 'Villa/House',
    size: '10 Marla',
    location: 'Nova Homes, Sue-Asal Road, Lahore',
    paymentType: 'Installment / Cash',
    statusTag: 'Royal Villa',
    highlights: ['Flagship Villa Category', 'Spacious Lawn & Porch', 'Gated Community'],
    description:
      'Spacious 10 Marla Royal Designer Villa tailored for larger families seeking refined finishes and immediate community amenities.',
  },
  {
    id: 'inmol-5m-res',
    title: '5 Marla Residential Plot — Inmol Housing Society',
    society: 'Inmol Housing',
    projectSlug: 'inmol-housing',
    category: 'Residential Plot',
    size: '5 Marla',
    location: 'Inmol Housing Society, Lahore',
    paymentType: 'Cash / Installment',
    statusTag: 'Verified Listing',
    highlights: ['Lahore Growth Corridor', 'Transparent Verification', 'Direct Consultancy'],
    description:
      '5 Marla residential opportunity in Inmol Housing Society with complete file check and documentation support from ZM Associates.',
  },
  {
    id: 'inmol-10m-res',
    title: '10 Marla Residential Plot — Inmol Housing Society',
    society: 'Inmol Housing',
    projectSlug: 'inmol-housing',
    category: 'Residential Plot',
    size: '10 Marla',
    location: 'Inmol Housing Society, Lahore',
    paymentType: 'Cash / Installment',
    statusTag: 'Verified Listing',
    highlights: ['Ideal for Long-Term Holding', 'Verified Ownership', 'Transfer Assistance'],
    description:
      '10 Marla plot option in Inmol Housing Society suitable for both residential construction and medium-term capital appreciation.',
  },
];
