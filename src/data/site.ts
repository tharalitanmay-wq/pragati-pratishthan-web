export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const SITE_INFO = {
  name: "Pragati Pratishthan",
  devanagariName: "प्रगति प्रतिष्ठान",
  tagline: "Serving Tribals Since 1972",
  foundedYear: 1972,
  founder: "Shri Vasantrao Patwardhan",
  registrationNote:
    "Registered under the Public Charitable Trust Act & Societies Registration Act (1860)",
  domain: "https://pragatipratishthan.org",
  phoneDisplay: "+91 95615 97250",
  phoneHref: "tel:+919561597250",
  email: "pragatipratishthan7@gmail.com",
  upiId: "pragatipratishtan@sbi",
  youtubeVideoId: "5uYD4TliF9Y",
  youtubeChannelUrl: "https://www.youtube.com/@pragatipratishthan5116",
  offices: {
    project: {
      title: "Project Office (Jawhar)",
      address:
        "Tendulkar Smruti, Opp. Old Petrol Pump, Jawhar, Dist. Palghar, Maharashtra, India - 401603",
    },
    campus: {
      title: "School & Campus Location",
      address: "Yeshwant Nagar, Jawhar, Dist. Palghar, Maharashtra - 401603",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Pragati%20Pratishthan%2C%20Yeshwant%20Nagar%2C%20Jawhar%2C%20Maharashtra%20401603&t=&z=14&ie=UTF8&iwloc=&output=embed",
      mapExternalUrl:
        "https://www.google.com/maps/search/?api=1&query=Pragati+Pratishthan+Yeshwant+Nagar+Jawhar+Maharashtra+401603",
    },
    thane: {
      title: "Thane Office",
      address:
        "Jeevan Chhaya, Second Floor, Ram Maruti Road, Naupada, Thane (W) - 400602",
    },
  },
  socials: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/p/Pragati-Pratishthan-100064804266154/",
    },
    {
      name: "X (Twitter)",
      href: "https://x.com/pragatijawhar?lang=en",
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@pragatipratishthan5116",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/pragati_pratishthan72",
    },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/our-story",
    children: [
      {
        label: "Our Story",
        href: "/our-story",
        description: "Our genesis since 1972, mission, and core pillars",
      },
      {
        label: "Leadership & Team",
        href: "/team",
        description: "Board of Trustees and executive management",
      },
    ],
  },
  {
    label: "Our Work",
    href: "/our-approach",
    children: [
      {
        label: "The Challenge",
        href: "/the-challenge",
        description: "Key realities facing tribal communities in Palghar",
      },
      {
        label: "Our Approach",
        href: "/our-approach",
        description: "Leveraging local resources for sustainable livelihoods",
      },
      {
        label: "Our Impact",
        href: "/our-impact",
        description: "Five decades of measurable community transformation",
      },
    ],
  },
  { label: "Stories", href: "/blog" },
  { label: "Get Involved", href: "/join-us" },
  { label: "Contact", href: "/contact" },
];

export const CSR_PARTNERS = [
  { name: "Tata Capital", logo: "/images/partners/partner-1.png" },
  { name: "Panasonic", logo: "/images/partners/partner-2.png" },
  { name: "Kotak Mahindra Bank", logo: "/images/partners/partner-3.png" },
  { name: "Bank of America", logo: "/images/partners/partner-4.png" },
  { name: "Rotary", logo: "/images/partners/partner-5.png" },
  { name: "State Bank of India", logo: "/images/partners/partner-6.png" },
  { name: "Grundfos", logo: "/images/partners/partner-7.png" },
];

export const TESTIMONIALS = [
  {
    author: "Vaishali Kulkarni",
    context: "Community Supporter",
    quote:
      "Place of actual social work, not just to show off. School in rural areas for hearing disability and vocal disability. Solar panel for home and borewell in purely rural areas. Support for Warli painting and many gifting ideas by rural women and child artists.",
  },
  {
    author: "Dharmesh Khanna",
    context: "Community Supporter",
    quote:
      "Great place. They are doing a lot of good things for the tribal people, it's a community development center. Please support them as much as possible.",
  },
];
