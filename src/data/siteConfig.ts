export interface SocialLinks {
  facebook: string;
  instagram: string;
  tiktok: string;
  linkedin: string;
  youtube: string;
  whatsapp: string;
}

export const siteConfig = {
  brandName: 'ZM Associates',
  tagline: 'Estate Consultants • Deals in all kinds of properties.',
  shortTagline: 'Estate Consultants',
  alliedWing: {
    name: 'Al Muhandaseen',
    subtitle: 'Engineers & Architects',
    description:
      'Our allied architectural and engineering practice providing residential design, structural planning, grey-structure supervision, and turnkey construction consultancy across Lahore.',
  },
  chiefExecutive: {
    name: 'Muhammad Younas Shahzad',
    title: 'Chief Executive',
    portraitPath: '/brand/ceo-portrait.jpg',
    bio: 'With decades of hands-on advisory experience in DHA Lahore and emerging housing corridors across Punjab, Muhammad Younas Shahzad leads ZM Associates with a focus on verified documentation, straightforward pricing, and long-term client relationships for both local families and overseas Pakistanis.',
  },
  brandAssets: {
    logoPath: '/brand/zm-logo.png',
    ceoPortraitPath: '/brand/ceo-portrait.jpg',
  },
  contact: {
    primaryMobileDisplay: '0321-6415160',
    primaryMobileIntl: '+92 321 6415160',
    primaryMobileTel: 'tel:+923216415160',
    primaryWhatsappUrl: 'https://wa.me/923216415160',
    secondaryMobileDisplay: '0300-8452318',
    secondaryMobileIntl: '+92 300 8452318',
    secondaryMobileTel: 'tel:+923008452318',
    secondaryWhatsappUrl: 'https://wa.me/923008452318',
    landlineDisplay: '042-35731364-6',
    landlineTel: 'tel:+924235731364',
    faxDisplay: '042-35720561',
    email: 'younas52414@gmail.com',
    officeAddress: '1st Floor, 126-H, Commercial, D.H.A., Lahore, Pakistan',
    officeHours: 'Monday – Saturday, 10:00 AM – 7:00 PM (PKT)',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=126-H+Commercial+DHA+Phase+1+Lahore+Pakistan&output=embed',
    googleMapsLink:
      'https://www.google.com/maps/search/?api=1&query=126-H+Commercial+DHA+Lahore+Pakistan',
  },
  socialLinks: {
    facebook: 'https://www.facebook.com/profile.php?id=61596844838638',
    instagram: 'https://www.instagram.com/younasshahzadzm/',
    tiktok: 'https://www.tiktok.com/@zmassociateslahore',
    linkedin: 'https://www.linkedin.com/company/zm-associates-lahore',
    youtube: 'https://www.youtube.com/@ZMAssociatesLahore',
    whatsapp: 'https://wa.me/923216415160',
  } satisfies SocialLinks,
  partnerWebsites: {
    angan: 'https://anngan.com/',
    raviEstate: 'https://raviestate.com/',
    dhaLahore: 'https://dhalahore.org/',
    mghPakistan: 'https://mghpakistan.com/',
    novaHomes: 'https://novahomes.dmb-international.com/',
  },
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Properties', href: '/properties' },
    { label: 'Agencies', href: '/agencies' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

export function buildWhatsAppLink(
  message: string,
  line: 'primary' | 'secondary' = 'primary',
): string {
  const base =
    line === 'primary'
      ? siteConfig.contact.primaryWhatsappUrl
      : siteConfig.contact.secondaryWhatsappUrl;
  return `${base}?text=${encodeURIComponent(message)}`;
}
