export const APP_CONFIG = {
  BRAND_NAME: 'FasstPay',
  PRODUCT_NAME: 'EMI Locker',
  TAGLINE: 'Lock Today. Pay Easy.',
  SITE_URL: 'https://fasstpay.com',
  RETAILER_APP_URL:
    'https://play.google.com/store/apps/details?id=com.rohit.emilockernew&pcampaignid=web_share',
  DISTRIBUTOR_APP_URL:
    'https://sgmbrt.s3.us-east-1.amazonaws.com/apks/1773750515141-emi_Distributor.apk',
  DISTRIBUTOR_PLAY_STORE_URL:
    'https://play.google.com/store/apps/details?id=com.rohit.emiagent',
  GOOGLE_SCRIPT_URL:
    'https://script.google.com/macros/s/AKfycbzM898fpRS24CkmiU_2MmNEnIxjiph1JDAZYa1pgU4T6xPETEPS1bthcbQNglDktO-Ttw/exec',
} as const;

export const COMPANY_INFO = {
  LEGAL_NAME: 'Anika Technology Private Limited',
  SHORT_NAME: 'Anika Technology Pvt Ltd',
  CIN: 'U62011UW2026PTC253522',
  INCORPORATION_DATE: '21 May 2026',
  COMPANY_CLASS: 'Private Company limited by Shares',
  RO_OFFICE: 'Central Registration Centre (MCA), RoC-Uttar Pradesh II',
  PHONE_DISPLAY: '+91 95551 49590',
  PHONE_HREF: 'tel:+919555149590',
  EMAIL: 'anikatechnologies2025@gmail.com',
  EMAIL_HREF: 'mailto:anikatechnologies2025@gmail.com',
  OFFICE_ADDRESS:
    'Plot No. C-3 Block-1, Alpha Greater Noida, Noida, Gautam Buddha Nagar, 201310, Uttar Pradesh',
  MCA_ADDRESS:
    "10-057, I Thum's Galleria, Plot No- C-3 Block-1, Alpha Greater Noida, Noida, Gautam Buddha Nagar- 201310, Uttar Pradesh",
  SUPPORT_HOURS:
    'Monday to Saturday, 10:00 AM – 6:00 PM IST (Closed on Sundays & national/public holidays)',
  LEGAL_PDF_PATH: '/legal/SPICE-Part-B-Approval-Letter-AC3471230.pdf',
  LEGAL_PDF_FILENAME: 'Anika-Technology-Certificate-of-Incorporation.pdf',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'EMI Locker', href: '/emi-locker' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Features', href: '/features' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
];
