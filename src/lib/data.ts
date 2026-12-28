export interface FeatureItem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  detail: string;
  helps: string[];
  icon:
    | 'lock'
    | 'bell'
    | 'smartphone'
    | 'shield'
    | 'map-pin'
    | 'sim'
    | 'message';
  accent: 'blue' | 'sky' | 'teal' | 'deep';
  compatibilityNote: string;
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'digital-emi-locker',
    title: 'Digital EMI Locker',
    shortTitle: 'Digital EMI Locker',
    summary:
      'A dedicated digital space for organizing supported purchase records and EMI plan information in one place.',
    detail:
      'Instead of juggling paper slips or scattered messages, supported devices and purchase plans can be kept organized inside the EMI Locker experience. Users and participating retail partners get a structured view of the locker status and applicable EMI records.',
    helps: [
      'Keeps relevant product and EMI plan details organized in a single workspace.',
      'Provides clearer visibility into supported locker status and enrolled devices.',
      'Simplifies coordination between customers and participating FasstPay retailers.',
    ],
    icon: 'lock',
    accent: 'blue',
    compatibilityNote: 'Available for enrolled products and supported application configurations.',
  },
  {
    id: 'payment-reminders',
    title: 'Payment Reminders',
    shortTitle: 'Payment Reminders',
    summary:
      'Stay informed about upcoming installment schedules through timely reminders and notifications.',
    detail:
      'Automated payment reminders help keep EMI due dates visible before they slip by. Notification delivery depends on app permissions, active connectivity, and the schedule associated with the enrolled plan.',
    helps: [
      'Helps reduce accidental missed due dates with structured alerts.',
      'Surfaces upcoming reminder notices inside the supported app workflow.',
      'Keeps users aware of their EMI journey without manual calendar tracking.',
    ],
    icon: 'bell',
    accent: 'teal',
    compatibilityNote: 'Requires active app notifications, network access, and a supported enrolled plan.',
  },
  {
    id: 'remote-device-access',
    title: 'Remote Device Access',
    shortTitle: 'Remote Device Access',
    summary:
      'Access supported device management functions remotely through authorized FasstPay workflows.',
    detail:
      'Where device enrollment and permissions allow, authorized remote management capabilities let the FasstPay platform handle key administrative controls without requiring an in-person store visit.',
    helps: [
      'Supports remote execution of authorized device management actions.',
      'Helps streamline servicing when a supported device needs administrative updates.',
      'Operates within enrolled configurations and granted device permissions.',
    ],
    icon: 'smartphone',
    accent: 'deep',
    compatibilityNote: 'Depends on OS version, enrollment state, device connectivity, and permissions.',
  },
  {
    id: 'auto-device-lock',
    title: 'Auto Device Lock',
    shortTitle: 'Auto Device Lock',
    summary:
      'Automated device-lock functionality designed for supported EMI Locker configurations.',
    detail:
      'For enrolled devices configured with EMI Locker controls, automatic locking supports the terms of the associated installment arrangement when specific configured conditions are met.',
    helps: [
      'Enforces configured lock policies automatically on supported enrolled hardware.',
      'Supports structured EMI lifecycle management for participating retailers and partners.',
      'Availability and unlock procedures follow the applicable product configuration.',
    ],
    icon: 'shield',
    accent: 'blue',
    compatibilityNote: 'Supported only on compatible enrolled Android configurations.',
  },
  {
    id: 'location-tracking',
    title: 'Location Tracking',
    shortTitle: 'Location Tracking',
    summary:
      'Access device location functionality where supported by hardware and enabled through permissions.',
    detail:
      'When enabled with appropriate permissions on supported devices, location capability offers added situational visibility as part of device management workflows.',
    helps: [
      'Supports authorized device location visibility where permissions are active.',
      'Assists with device security and tracking checks on supported enrollments.',
      'Accuracy depends on device GPS, network conditions, and OS permission settings.',
    ],
    icon: 'map-pin',
    accent: 'sky',
    compatibilityNote: 'Subject to device hardware, active permissions, and network availability.',
  },
  {
    id: 'sim-tracking',
    title: 'SIM Tracking',
    shortTitle: 'SIM Tracking',
    summary:
      'Explore supported SIM activity monitoring features for enrolled device management.',
    detail:
      'On compatible devices with required permissions, SIM tracking monitors supported SIM-related events such as changes or activity inside the enrolled device profile.',
    helps: [
      'Adds visibility into SIM activity events on supported enrolled devices.',
      'Complements locker controls as part of a broader device management toolkit.',
      'Behavior varies based on Android OS policies, dual-SIM hardware, and permissions.',
    ],
    icon: 'sim',
    accent: 'teal',
    compatibilityNote: 'Requires compatible device hardware, OS support, and granted permissions.',
  },
  {
    id: 'sms-lock-unlock',
    title: 'SMS Lock / Unlock',
    shortTitle: 'SMS Lock / Unlock',
    summary:
      'Supported SMS-based lock and unlock command capability when primary data connectivity is limited.',
    detail:
      'For supported device enrollments configured to accept authorized SMS commands, lock or unlock actions can be initiated via SMS channels in addition to standard network workflows.',
    helps: [
      'Provides an alternative command pathway for supported enrolled configurations.',
      'Useful when a device has cellular signal but unstable mobile data or Wi-Fi.',
      'Restricted strictly to authorized, configured numbers and compatible versions.',
    ],
    icon: 'message',
    accent: 'deep',
    compatibilityNote: 'Available only on supported app versions, carriers, and SMS-permitted devices.',
  },
];

export interface JourneyStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  highlights: string[];
  visualType: 'choose' | 'lock' | 'verify' | 'manage';
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    title: 'Choose Your Product',
    summary: 'Explore supported product categories and available purchasing options.',
    detail:
      'Start by identifying the product category you want to explore — from smartphones and laptops to cameras, furniture, or related personal financial service inquiries — through a participating retail partner or inquiry channel.',
    highlights: [
      'Browse supported categories such as mobiles, electronics, and home furniture.',
      'Confirm product and locker availability with the participating retailer.',
      'Understand the applicable EMI structure before proceeding.',
    ],
    visualType: 'choose',
  },
  {
    number: '02',
    title: 'Lock in Your Locker',
    summary: 'Use the supported EMI Locker process to register and organize your selected purchase.',
    detail:
      'Once a supported product is selected, the FasstPay EMI Locker workflow creates a structured digital locker record linking the product information with the applicable device management setup.',
    highlights: [
      'Centralizes purchase and locker reference details inside the platform.',
      'Applies supported device enrollment settings where applicable.',
      'Gives both customer and partner a clear starting point for the EMI journey.',
    ],
    visualType: 'lock',
  },
  {
    number: '03',
    title: 'Complete Verification',
    summary: 'Follow the applicable verification and approval process for your selected option.',
    detail:
      'Complete any required verification steps and documentation requested under the applicable purchasing or financing arrangement. Timelines and outcomes depend on the partner and individual verification review.',
    highlights: [
      'Share requested information through the designated verification channel.',
      'Review all applicable terms, schedules, and device permissions clearly.',
      'Proceed once the relevant verification process is confirmed.',
    ],
    visualType: 'verify',
  },
  {
    number: '04',
    title: 'Manage Your EMIs',
    summary: 'Use the application to access relevant EMI information and supported management features.',
    detail:
      'Throughout the installment lifecycle, stay organized with payment reminders, locker updates, and supported device management capabilities — all subject to device compatibility and enabled permissions.',
    highlights: [
      'Receive upcoming payment reminders and status notifications.',
      'Access supported device management capabilities when required.',
      'Reach FasstPay support whenever you have questions about your locker.',
    ],
    visualType: 'manage',
  },
];

export interface CategoryItem {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  details: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  highlights: string[];
}

export const PRODUCT_CATEGORIES: CategoryItem[] = [
  {
    id: 'smartphones',
    title: 'Smartphones & Gadgets',
    shortLabel: 'Smartphones & Gadgets',
    description:
      'Explore mobile devices, tablets, and everyday tech accessories through participating FasstPay EMI Locker options.',
    details:
      'Mobile purchases sit at the heart of the FasstPay EMI Locker ecosystem. Participating retailers use supported Android enrollment workflows so buyers can explore structured EMI options while keeping product details and reminders organized.',
    image: '/images/cat-smartphones.webp',
    imageAlt: 'Modern smartphones and wireless earbuds displayed on minimalist pale-blue stone plinths',
    ctaLabel: 'Explore Mobile Options',
    ctaHref: '/contact?topic=Mobile%20Purchases',
    highlights: [
      'Smartphones, tablets, and supported mobile accessories.',
      'Built around supported EMI Locker device management workflows.',
      'Confirm device compatibility and store availability prior to purchase.',
    ],
  },
  {
    id: 'electronics',
    title: 'Laptops & Electronics',
    shortLabel: 'Laptops & Electronics',
    description:
      'Work, study, and home entertainment devices explored with structured installment planning.',
    details:
      'From laptops and tablets to home audio, TVs, and everyday consumer electronics, FasstPay helps visitors learn how digital EMI organization fits alongside modern electronic purchases.',
    image: '/images/cat-laptops.webp',
    imageAlt: 'Sleek silver laptop and tablet arranged on white and ice-blue pedestals',
    ctaLabel: 'Inquire About Electronics',
    ctaHref: '/contact?topic=Electronics',
    highlights: [
      'Laptops, tablets, televisions, speakers, and home gadgets.',
      'Clear inquiry path for product and partner availability.',
      'No inflated claims — confirm applicable terms directly with support.',
    ],
  },
  {
    id: 'cameras',
    title: 'Cameras & Accessories',
    shortLabel: 'Cameras & Accessories',
    description:
      'Creator gear, mirrorless bodies, and accessories explored under supported EMI arrangements.',
    details:
      'Whether upgrading creative equipment or exploring compact camera accessories, connect with the FasstPay team to check which partner options and locker workflows apply to your equipment category.',
    image: '/images/cat-cameras.webp',
    imageAlt: 'Minimalist matte black and silver mirrorless camera with lens on a pale-blue studio platform',
    ctaLabel: 'Ask About Cameras',
    ctaHref: '/contact?topic=Cameras%20%26%20Accessories',
    highlights: [
      'Cameras, lenses, and related creator accessories.',
      'Guided inquiry process to check current partner support.',
      'Structured product details stored within supported locker flows.',
    ],
  },
  {
    id: 'furniture',
    title: 'Furniture & Home',
    shortLabel: 'Furniture & Home',
    description:
      'Thoughtfully designed home and living pieces explored with flexible planning options.',
    details:
      'Furnishing a space often happens in stages. Explore how FasstPay connects home furniture inquiries with straightforward EMI communication — without fake catalog listings or opaque pricing.',
    image: '/images/cat-furniture.webp',
    imageAlt: 'Bright minimalist cream armchair and oak side table in a sunlit modern room',
    ctaLabel: 'Inquire About Furniture',
    ctaHref: '/contact?topic=Furniture%20%26%20Home',
    highlights: [
      'Living room, bedroom, and home workspace furniture categories.',
      'Direct inquiry flow for partner store availability.',
      'Clear explanation of applicable verification steps.',
    ],
  },
  {
    id: 'personal-finance',
    title: 'Personal Financial Services',
    shortLabel: 'Personal Financial Services',
    description:
      'Submit an inquiry to learn about personal loan options and related financial service availability.',
    details:
      'FasstPay lists personal loan inquiries as part of its broader services portfolio. Availability, eligibility, documentation, and terms are determined solely through the applicable verification and partner review process — FasstPay does not guarantee approvals on this website.',
    image: '/images/cat-finance.webp',
    imageAlt: 'Minimalist blue and white ceramic architectural blocks with a translucent sky-blue arch',
    ctaLabel: 'Contact for Inquiries',
    ctaHref: '/contact?topic=Personal%20Financial%20Services',
    highlights: [
      'Information and inquiry support for personal loan options.',
      'No fake online approval calculators or unverified rate claims.',
      'Terms and eligibility are communicated directly during verification.',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What is FasstPay EMI Locker?',
    answer:
      'FasstPay EMI Locker is a digital locker platform operated by Anika Technology Pvt Ltd. It is designed to organize supported purchase and EMI information, deliver payment reminders, and provide supported device management capabilities for enrolled devices.',
  },
  {
    question: 'How does EMI Locker work?',
    answer:
      'The journey follows four straightforward steps: choose a supported product category, register the selected product through the supported EMI Locker process, complete the applicable verification and approval steps, and manage your ongoing EMI information and supported features through the app.',
  },
  {
    question: 'How can I access my EMI Locker?',
    answer:
      'You can access the FasstPay Retailer application on Google Play using the official download button or dynamic QR code on this website. Availability of specific locker views and features depends on your account role, enrollment status, and supported device configuration.',
  },
  {
    question: 'What types of products can be explored?',
    answer:
      'Visitors can explore information across smartphones and gadgets, laptops and electronics, cameras and accessories, furniture and home, and personal financial service inquiries. Actual product and financing availability should be confirmed with participating partners or our support team.',
  },
  {
    question: 'How can I manage my EMI information?',
    answer:
      'Once enrolled through a supported workflow, the application helps keep relevant EMI details and upcoming payment reminders visible. Device-related controls such as remote device access, auto device lock, location tracking, SIM tracking, and SMS lock/unlock depend on device compatibility and enabled permissions.',
  },
  {
    question: 'How do I contact FasstPay support?',
    answer:
      'You can reach our team by phone at +91 95551 49590, by email at anikatechnologies2025@gmail.com, or by submitting an inquiry through the Contact & Support page. Our office is located at Plot No. C-3 Block-1, Alpha Greater Noida, Noida, Gautam Buddha Nagar, 201310, Uttar Pradesh.',
  },
];

export const LOCKER_FAQS: FaqItem[] = [
  {
    question: 'Does every device support all EMI Locker capabilities?',
    answer:
      'No. Features such as auto device lock, remote device access, location tracking, SIM tracking, and SMS lock/unlock depend on application compatibility, operating system policies, carrier support, and permissions enabled during enrollment.',
  },
  {
    question: 'Are the interface mockups on this website live account screenshots?',
    answer:
      'No. The smartphone and dashboard visuals on this site are illustrative interface concepts designed to help explain how FasstPay EMI Locker organizes information and device management features.',
  },
  {
    question: 'Is approval guaranteed when I inquire through the website?',
    answer:
      'No. Submitting a contact inquiry does not represent financing approval. Any purchase or personal financial service option is subject to the applicable verification, documentation, and approval process.',
  },
  {
    question: 'Where can I check FasstPay company registration details?',
    answer:
      'You can view and download the MCA Certificate of Incorporation for Anika Technology Private Limited directly on the Legal page of this website.',
  },
];

export const JOURNEY_FAQS: FaqItem[] = [
  {
    question: 'Do I need technical knowledge to use FasstPay EMI Locker?',
    answer:
      'No. The process is structured around clear, guided steps so customers and retail partners can follow enrollment, verification, and ongoing reminder workflows without technical setup.',
  },
  {
    question: 'Can I complete a loan or product purchase directly on this website?',
    answer:
      'This website explains the FasstPay EMI Locker product, directs users to the official application link, and provides a contact inquiry form. It does not process payments or loan applications online.',
  },
  {
    question: 'How do retailers and distributors get the app?',
    answer:
      'Retailers can download the official FasstPay application via the verified Google Play link and dynamic QR code shown on this site. Distributors seeking partner app access can contact our support team for the authorized link.',
  },
];
