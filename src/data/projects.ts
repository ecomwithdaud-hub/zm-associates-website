export type ProjectSlug =
  | 'mgh-pakistan'
  | 'nova-homes'
  | 'inmol-housing'
  | 'dha-lahore';

export interface PaymentPlanRow {
  key: string;
  category: string;
  size: string;
  planDuration: string;
  bookingInfo: string;
  installmentSchedule: string;
  status: string;
}

export interface ProjectMediaItem {
  src: string;
  title: string;
  category: 'brochure' | 'payment-plan' | 'map' | 'site';
}

export interface ProjectItem {
  slug: ProjectSlug;
  name: string;
  shortName: string;
  developer: string;
  badge: string;
  locationShort: string;
  locationFull: string;
  summary: string;
  overview: string;
  assetFolder: string;
  coverImage?: string;
  officialWebsite?: string;
  connectivity: string[];
  offerings: string[];
  amenities: string[];
  paymentPlanNote: string;
  paymentPlanRows: PaymentPlanRow[];
  /**
   * Optional explicit media list. Any images dropped into `/public/projects/<slug>/`
   * are also automatically discovered and merged at build/render time.
   */
  media: ProjectMediaItem[];
  whatsappMessage: string;
}

export const projects: ProjectItem[] = [
  {
    slug: 'mgh-pakistan',
    name: 'Mangla Greens Housing',
    shortName: 'MGH Pakistan',
    developer: 'MGH Pakistan — Mangla 1 Core Project',
    badge: 'Featured Investment',
    locationShort: 'Main GT Road, Mangla Cantt',
    locationFull:
      'Directly on Main GT Road, Mangla Cantt, adjacent to Mangla Water Resort & Mirpur AJK.',
    summary:
      'Lake-facing residential community on Main GT Road, Mangla Cantt with ready utilities, 24/7 security, and upcoming M-13 motorway connectivity to Islamabad and Lahore.',
    overview:
      'Mangla Greens Housing (MGH Pakistan — Mangla 1 Core Project) combines scenic lakeside living near Mangla Water Resort with direct frontage on Main GT Road. Designed for both residential end-users from Mirpur/Jhelum/Mangla and overseas investors, the society offers ready essential utilities with balloting and possession expected soon.',
    assetFolder: '/public/projects/mgh-pakistan/',
    coverImage: '/projects/mgh-pakistan/mgh-lake-aerial.jpg',
    officialWebsite: 'https://mghpakistan.com/',
    connectivity: [
      'Direct frontage on Main GT Road, Mangla Cantt',
      'Adjacent to Mangla Water Resort & Mirpur AJK',
      '35 minutes from Islamabad via upcoming Kharian–Islamabad Motorway (M-13)',
      '90 minutes from Lahore via upcoming Kharian–Lahore Motorway (M-13)',
    ],
    offerings: [
      '5 Marla Residential Plot Files',
      '10 Marla Residential Plot Files',
      '1 Kanal Residential Plot Files',
    ],
    amenities: [
      'Ready Utilities (Water, Electricity & Internet)',
      '24/7 Gated Security & Surveillance',
      'Lake-Facing Living & Natural Surroundings',
      'Main GT Road Commercial Access',
      'Balloting & Possession Expected Soon',
      'Planned Parks & Community Infrastructure',
    ],
    paymentPlanNote:
      'Updated official MGH Pakistan price schedules and brochure sheets are available on request and will display below once uploaded to /public/projects/mgh-pakistan/.',
    paymentPlanRows: [
      {
        key: 'mgh-5m',
        category: 'Residential Plot File',
        size: '5 Marla',
        planDuration: 'Installment / Cash Options',
        bookingInfo: 'Verify latest booking rate with ZM Associates',
        installmentSchedule: 'Quarterly / Monthly schedule per official brochure',
        status: 'Balloting Expected Soon',
      },
      {
        key: 'mgh-10m',
        category: 'Residential Plot File',
        size: '10 Marla',
        planDuration: 'Installment / Cash Options',
        bookingInfo: 'Verify latest booking rate with ZM Associates',
        installmentSchedule: 'Quarterly / Monthly schedule per official brochure',
        status: 'Balloting Expected Soon',
      },
      {
        key: 'mgh-1k',
        category: 'Residential Plot File',
        size: '1 Kanal',
        planDuration: 'Installment / Cash Options',
        bookingInfo: 'Verify latest booking rate with ZM Associates',
        installmentSchedule: 'Quarterly / Monthly schedule per official brochure',
        status: 'Balloting Expected Soon',
      },
    ],
    media: [],
    whatsappMessage:
      'Assalam-o-Alaikum ZM Associates, I would like the latest brochure, payment plan, and file verification details for Mangla Greens Housing (MGH Pakistan).',
  },
  {
    slug: 'nova-homes',
    name: 'Nova Homes',
    shortName: 'Nova Homes',
    developer: 'A Project of DMB International',
    badge: '4-Year Installment Plan',
    locationShort: 'Sue-Asal Road, Ferozepur Road, Lahore',
    locationFull:
      'Paandoky, Sue-Asal Road, Ferozepur Road, Lahore — minutes from Central Park, Ring Road Gajumata Interchange, and Metro Bus.',
    summary:
      'Gated residential plots, commercial plots on a 4-year installment plan, and designer villas on Sue-Asal Road off Ferozepur Road, Lahore.',
    overview:
      'Nova Homes, a project of DMB International, brings structured urban planning and accessible installment options to the fast-developing Ferozepur Road corridor in Lahore. Buyers can choose between 3 & 5 Marla residential plots, 2 & 4 Marla commercial plots on a 4-year installment plan, or turnkey designer villas in 3 Marla Smart, 5 Marla Executive, and 10 Marla Royal layouts.',
    assetFolder: '/public/projects/nova-homes/',
    coverImage: '/projects/nova-homes/Nova-homes%20(1).jpeg',
    officialWebsite: 'https://novahomes.dmb-international.com/',
    connectivity: [
      '4 minutes from Central Park & Palm City',
      '5 minutes from Ferozepur Road & Metro Bus Station',
      '10 minutes from Lahore Ring Road (Gajumata Interchange)',
      '15 minutes from Raiwind Road & Lake City',
      '25 minutes from Allama Iqbal International Airport',
    ],
    offerings: [
      '3 Marla & 5 Marla Residential Plots',
      '2 Marla & 4 Marla Commercial Plots (4-Year Installment Plan)',
      '3 Marla Smart Designer Villas',
      '5 Marla Executive Designer Villas',
      '10 Marla Royal Designer Villas',
    ],
    amenities: [
      'Carpeted Road Network & Modern Sewerage',
      'Dedicated School & Masjid',
      'Landscaped Family Park & Community Center',
      'Dedicated Qabristaan',
      'Complete Boundary Wall',
      'Gated Community with 24/7 Online Security',
    ],
    paymentPlanNote:
      'Official 3-Year and 4-Year Nova Homes payment plan sheets and location maps can be viewed in the brochure section once uploaded to /public/projects/nova-homes/.',
    paymentPlanRows: [
      {
        key: 'nova-3m-res',
        category: 'Residential Plot',
        size: '3 Marla',
        planDuration: '3-Year / 4-Year Plan',
        bookingInfo: 'Flexible booking & confirmation',
        installmentSchedule: 'Monthly + Half-Yearly Installments',
        status: 'Open for Booking',
      },
      {
        key: 'nova-5m-res',
        category: 'Residential Plot',
        size: '5 Marla',
        planDuration: '3-Year / 4-Year Plan',
        bookingInfo: 'Flexible booking & confirmation',
        installmentSchedule: 'Monthly + Half-Yearly Installments',
        status: 'Open for Booking',
      },
      {
        key: 'nova-2m-com',
        category: 'Commercial Plot',
        size: '2 Marla',
        planDuration: '4-Year Installment Plan',
        bookingInfo: 'Commercial booking & allocation',
        installmentSchedule: '4-Year Structured Schedule',
        status: 'Limited Inventory',
      },
      {
        key: 'nova-4m-com',
        category: 'Commercial Plot',
        size: '4 Marla',
        planDuration: '4-Year Installment Plan',
        bookingInfo: 'Commercial booking & allocation',
        installmentSchedule: '4-Year Structured Schedule',
        status: 'Limited Inventory',
      },
      {
        key: 'nova-villas',
        category: 'Designer Villas',
        size: '3 Marla Smart / 5 Marla Executive / 10 Marla Royal',
        planDuration: 'Installment / Cash',
        bookingInfo: 'Unit-specific payment schedule',
        installmentSchedule: 'Contact for current villa pricing',
        status: 'Available',
      },
    ],
    media: [],
    whatsappMessage:
      'Assalam-o-Alaikum ZM Associates, please share the latest 3-Year & 4-Year payment plans and available inventory for Nova Homes (DMB International).',
  },
  {
    slug: 'inmol-housing',
    name: 'Inmol Housing Society',
    shortName: 'Inmol Housing',
    developer: 'Inmol Housing Society, Lahore',
    badge: 'Lahore Opportunity',
    locationShort: 'Lahore, Punjab',
    locationFull:
      'Featured residential and investment housing society in Lahore with direct advisory through ZM Associates.',
    summary:
      'Featured residential and investment opportunities in Lahore, backed by transparent file verification and end-to-end transfer support.',
    overview:
      'Inmol Housing Society offers well-positioned residential and investment plots in Lahore for families and medium-to-long-term investors. ZM Associates provides direct guidance on plot availability, verification, current market rates, and transfer documentation.',
    assetFolder: '/public/projects/inmol-housing/',
    coverImage: '/projects/inmol-housing/inmol%20(1).jpeg',
    connectivity: [
      'Accessible residential corridor in Lahore',
      'Direct verification & transfer guidance through ZM Associates DHA office',
      'Detailed location roadmap displayed upon brochure upload',
    ],
    offerings: [
      'Residential Plots (Multiple Marla Categories)',
      'Investment Files & Resale Inventory',
      'End-to-End Transfer & Verification Assistance',
    ],
    amenities: [
      'Planned Residential Street Grid',
      'Essential Civic Utilities & Infrastructure',
      'Secure Community Environment',
      'Parks & Neighborhood Facilities',
    ],
    paymentPlanNote:
      'Official Inmol Housing Society brochures, payment plans, and site photographs will automatically appear below when placed in /public/projects/inmol-housing/.',
    paymentPlanRows: [
      {
        key: 'inmol-5m',
        category: 'Residential Plot',
        size: '5 Marla',
        planDuration: 'Installment / Cash',
        bookingInfo: 'Current market rate on inquiry',
        installmentSchedule: 'Per official society schedule',
        status: 'Available',
      },
      {
        key: 'inmol-10m',
        category: 'Residential Plot',
        size: '10 Marla',
        planDuration: 'Installment / Cash',
        bookingInfo: 'Current market rate on inquiry',
        installmentSchedule: 'Per official society schedule',
        status: 'Available',
      },
    ],
    media: [],
    whatsappMessage:
      'Assalam-o-Alaikum ZM Associates, I would like details, brochures, and current rates for Inmol Housing Society.',
  },
  {
    slug: 'dha-lahore',
    name: 'DHA Lahore',
    shortName: 'DHA Lahore',
    developer: 'Defence Housing Authority, Lahore',
    badge: 'Core Specialization',
    locationShort: 'All Phases — DHA Lahore',
    locationFull:
      'Residential & Commercial properties across DHA Lahore Phases 1 through 9 Prism, Commercial Markets, and Rahbar.',
    summary:
      'Prime residential plots, allocation/affidavit files, newly built houses, and commercial spaces across all phases of DHA Lahore.',
    overview:
      'Headquartered in 126-H Commercial, DHA Lahore, ZM Associates specializes in verified buying, selling, and investment advisory across all DHA Lahore phases. From ready-to-build residential plots and brand-new houses designed with Al Muhandaseen to high-yield commercial plazas and allocation files, every transaction is handled with strict NDC and transfer due diligence.',
    assetFolder: '/public/projects/dha-lahore/',
    officialWebsite: 'https://dhalahore.org/',
    connectivity: [
      'Direct access to Lahore Ring Road, Bedian Road & Main Boulevard',
      'Minutes from Allama Iqbal International Airport',
      'Established schools, hospitals, commercial markets & mosques',
      'On-site advisory from ZM Associates office at 126-H Commercial, DHA',
    ],
    offerings: [
      '5 Marla, 10 Marla, 1 Kanal & 2 Kanal Residential Plots',
      'Affidavit & Allocation Plot Files (All Active Phases)',
      '4 Marla & 8 Marla Commercial Plots & Plazas',
      'Brand-New & Architectural Houses (With Al Muhandaseen Support)',
    ],
    amenities: [
      'Underground Electrification & Reliable Utilities',
      'DHA Security & Vigilance Network',
      'Top Educational Institutions & Healthcare Centers',
      'Established Commercial Zones & Sector Parks',
      'High Liquidity & Transparent DHA Transfer Process',
    ],
    paymentPlanNote:
      'DHA Lahore inventory trades at daily market rates. Contact Muhammad Younas Shahzad directly for today’s verified rates, NDC status, and phase-wise investment guidance.',
    paymentPlanRows: [
      {
        key: 'dha-5m-res',
        category: 'Residential Plot / File',
        size: '5 Marla',
        planDuration: 'Cash / Transfer',
        bookingInfo: 'Daily DHA market rate',
        installmentSchedule: 'Direct DHA Transfer & NDC Verification',
        status: 'Active Resale',
      },
      {
        key: 'dha-10m-res',
        category: 'Residential Plot / File',
        size: '10 Marla',
        planDuration: 'Cash / Transfer',
        bookingInfo: 'Daily DHA market rate',
        installmentSchedule: 'Direct DHA Transfer & NDC Verification',
        status: 'Active Resale',
      },
      {
        key: 'dha-1k-res',
        category: 'Residential Plot / House',
        size: '1 Kanal',
        planDuration: 'Cash / Transfer',
        bookingInfo: 'Daily DHA market rate',
        installmentSchedule: 'Direct DHA Transfer & NDC Verification',
        status: 'Active Resale',
      },
      {
        key: 'dha-com',
        category: 'Commercial Plot / Space',
        size: '4 Marla / 8 Marla',
        planDuration: 'Cash / Transfer',
        bookingInfo: 'Daily DHA commercial rate',
        installmentSchedule: 'Verified Commercial Transfer',
        status: 'Active Resale',
      },
    ],
    media: [],
    whatsappMessage:
      'Assalam-o-Alaikum ZM Associates, I am interested in buying/selling property in DHA Lahore and would like current market rates.',
  },
];

export function getProjectBySlug(slug: ProjectSlug): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
