export interface HeroSlide {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    eyebrow: "Where Every Child's Voice Matters",
    title: "Hearing Impaired School",
    subtitle:
      "Empowering 72 hearing-impaired tribal students in Jawhar with quality education, speech therapy, Warli art, and life skills.",
    image: "/images/programs/hero-school.jpg",
    imageAlt:
      "Students and teachers at Pragati Pratishthan Hearing Impaired School in Jawhar",
    objectPosition: "object-[center_30%]",
    primaryCta: { label: "Support a Student", href: "/donate" },
    secondaryCta: { label: "Explore Our Work", href: "/our-impact" },
  },
  {
    eyebrow: "Education & Residential Care",
    title: "Tribal Student Hostel & Nutrition",
    subtitle:
      "Supporting over 700 tribal students through our Mokhada hostel since 1986 with safe residential care, nutritious meals, and academic guidance.",
    image: "/images/programs/hero-agri.jpg",
    imageAlt:
      "Residential tribal students lined up with meal plates at Pragati Pratishthan campus",
    objectPosition: "object-[center_25%]",
    primaryCta: { label: "Our Impact", href: "/our-impact" },
    secondaryCta: { label: "Volunteer With Us", href: "/join-us" },
  },
  {
    eyebrow: "Serving Palghar Since 1972",
    title: "Empowering One Lac Tribals",
    subtitle:
      "Strengthening tribal villages across Palghar District through watershed dams, sustainable farming, clean tap water, and community ownership.",
    image: "/images/programs/hero-community.jpg",
    imageAlt:
      "Aerial view of a rural tribal village and cultivated green farmlands in Palghar",
    objectPosition: "object-center",
    primaryCta: { label: "Donate Now", href: "/donate" },
    secondaryCta: { label: "Read Our Story", href: "/our-story" },
  },
];

export const HEADLINE_STATS = [
  {
    value: "50+ Yrs",
    label: "Serving Palghar Since 1972",
    detail: "Five decades of grassroots tribal development",
  },
  {
    value: "30,000+",
    label: "Women Empowered",
    detail: "Relieved from arduous water walks via Tap Water Schemes",
  },
  {
    value: "1,100+",
    label: "Students Supported",
    detail: "700+ Mokhada hostel & 400+ hearing-impaired alumni",
  },
  {
    value: "6,000+",
    label: "Families Electrified",
    detail: "26 villages illuminated via Solar Gram microgrids",
  },
];

export const AREAS_OF_WORK = [
  {
    title: "Building Partnerships for Tribal Progress",
    description:
      "Collaborating with CSR partners, institutions, and local Gram Sabhas to scale sustainable change.",
    icon: "Handshake",
  },
  {
    title: "Value Addition in Local Resources",
    description:
      "Turning local grains like Raagi and Bhagar, land, and traditional Warli skills into steady livelihoods.",
    icon: "Sprout",
  },
  {
    title: "Contribute to Rural Economic Growth",
    description:
      "Strengthening farm yields, micro-enterprises, and youth employability across Jawhar and Mokhada.",
    icon: "TrendingUp",
  },
  {
    title: "Reverse Migration",
    description:
      "Creating year-round water availability and local skills so families no longer have to migrate for survival.",
    icon: "Home",
  },
  {
    title: "Reduce Class & Income Inequalities",
    description:
      "Expanding equitable access to inclusive education, residential care, clean water, and clean energy.",
    icon: "Scale",
  },
  {
    title: "Reverse Climate Change",
    description:
      "Deploying solar microgrids, solar-powered drip irrigation, watershed harvesting, and afforestation.",
    icon: "Sun",
  },
  {
    title: "True Atmanirbhar Bharat",
    description:
      "Empowering One Lac tribals to lead self-reliant, dignified, and resilient lives.",
    icon: "Award",
  },
] as const;

export const CORE_PROGRAMS = [
  {
    id: "education",
    category: "Education & Inclusion",
    title: "Education & Hearing Impaired School",
    metric: "700+ Hostel Students • 400+ Hearing-Impaired Alumni",
    summary:
      "Since 1986, our hostel in Mokhada has supported over 700 tribal students. Since 1985, our residential Hearing Impaired School & rehabilitation centre has empowered over 400 students—and currently serves 72 students with speech therapy, Craft, Warli Art, and Karate.",
    image: "/images/programs/school-campus.jpg",
    imageAlt: "Pragati Pratishthan rural school campus and students",
    objectPosition: "object-center",
  },
  {
    id: "skills",
    category: "Youth Livelihoods",
    title: "Skill Development Center (Jawhar)",
    metric: "500+ Tribal Youth Trained",
    summary:
      "Our Skill Development Center in Jawhar provides hands-on vocational training in Stitching, Computer Literacy (including AI basics), Bakery using local millets like Raagi and Bhagar, and Fabrication for employment and self-sufficiency.",
    image: "/images/programs/tailoring.jpg",
    imageAlt: "Women learning tailoring and stitching skills at Jawhar center",
    objectPosition: "object-[center_22%]",
  },
  {
    id: "water",
    category: "Clean Drinking Water",
    title: "Tap Water Scheme",
    metric: "30,000+ Women Benefitted • 134+ Villages",
    summary:
      "By installing community piped tap water systems in remote hilly villages across Palghar District, we have saved over 30,000 women from arduous daily water walks, freeing time for health, family, and education.",
    image: "/images/programs/water-woman.jpg",
    imageAlt: "Woman carrying metal water vessels in tribal Maharashtra",
    objectPosition: "object-[center_14%]",
  },
  {
    id: "agriculture",
    category: "Watershed & Solar Farming",
    title: "Agriculture & Solar Gram",
    metric: "24 Cement Dams • 50+ Farm Ponds • 26 Solar Villages",
    summary:
      "Constructing 24 cement dams, 10 wire mesh dams, and over 50 farm ponds since 2003—paired with solar pump irrigation for 250+ farmers (lifting incomes by 30–35%) and 26 Solar Gram villages with 213 street lights.",
    image: "/images/programs/smart-agri.jpg",
    imageAlt: "Smart agriculture plot and water conservation in Palghar",
    objectPosition: "object-center",
  },
] as const;

export interface TimelineMilestone {
  year: string;
  title: string;
  detail: string;
  ongoing: boolean;
}

export const IMPACT_TIMELINE: TimelineMilestone[] = [
  {
    year: "1972–96",
    title: "6 Health Centres",
    detail: "Reached 6.5 lacs+ beneficiaries with primary rural healthcare.",
    ongoing: false,
  },
  {
    year: "1979*",
    title: "Hostel for Tribal Students",
    detail: "Residential support enabling tribal children to continue schooling.",
    ongoing: true,
  },
  {
    year: "1985*",
    title: "Hearing Impaired School",
    detail: "Specialized residential education, sign language, and speech therapy.",
    ongoing: true,
  },
  {
    year: "1987–91",
    title: "Deforestation Central Govt. Project",
    detail: "Afforestation and ecological restoration initiatives in the region.",
    ongoing: false,
  },
  {
    year: "1994*",
    title: "Rehabilitation Centre for Divyang",
    detail: "Holistic care, therapy, and vocational pathways for differently-abled youth.",
    ongoing: true,
  },
  {
    year: "1996*",
    title: "Tap Water Scheme",
    detail: "Village-level piped water infrastructure transforming daily life for women.",
    ongoing: true,
  },
  {
    year: "2006–11",
    title: "Supplemental Nutrition & Day Care Centre",
    detail: "Targeted nutrition and early childhood support.",
    ongoing: false,
  },
  {
    year: "2009–17",
    title: "Solar Gram",
    detail: "Electrified 26 villages and 7 Ashram Schools with 213 street lights.",
    ongoing: false,
  },
  {
    year: "2017*",
    title: "Solar Powered Drip Irrigation Scheme",
    detail: "Enabling year-round farming and increasing incomes by 30–35%.",
    ongoing: true,
  },
  {
    year: "2022*",
    title: "Skill Development Centre",
    detail: "Training youth in Computers, Tailoring, Bakery, and Fabrication.",
    ongoing: true,
  },
  {
    year: "2024*",
    title: "Water, Agriculture & Skills Integration",
    detail: "Investing in water security, cultivating agriculture, empowering skills.",
    ongoing: true,
  },
];

export const STORY_PILLARS = [
  {
    title: "Double the Income of Farmers",
    points: [
      "Solar Powered Irrigation",
      "Farm Ponds",
      "Good Agricultural Practice (GAP)",
      "Agri Centre for Excellence",
    ],
  },
  {
    title: "Proper Use of Water",
    points: [
      "Jal Saksharata (Water Literacy)",
      "Check Dams",
      "Subsurface Bunds",
      "Rainwater Harvesting",
    ],
  },
  {
    title: "Employment Generation",
    points: [
      "Skill Development",
      "Value Addition in Local Resources",
      "Science & Technology Innovation Hub",
      "Infrastructure Development",
    ],
  },
  {
    title: "Educate Tribals",
    points: [
      "Ideal Hearing Impaired School",
      "Ideal Hostel — Improve Learning Outcomes",
      "Impart Life Skills to Adolescent Boys & Girls",
    ],
  },
];

export const CHALLENGES_LIST = [
  {
    id: "water",
    title: "Water Management",
    image: "/images/programs/tap-water.jpg",
    imageAlt: "Community tap water facility in rural Palghar",
    body: "Water management poses a critical challenge as remote tribal communities grapple with limited access to clean water sources. Women endure arduous daily journeys for basic water needs, while erratic rainfall threatens agricultural livelihoods and food security. Scaling piped water systems and watershed conservation remains vital to ensure equitable access for all.",
  },
  {
    id: "agriculture",
    title: "Agricultural Development",
    image: "/images/programs/farmers-meet.jpg",
    imageAlt: "Farmers meeting to learn sustainable agricultural techniques",
    body: "Traditional farming methods and erratic weather patterns hinder productivity across hilly terrain. Limited non-monsoon water availability, coupled with barriers to modern agricultural techniques and market linkages, depresses farmer incomes and drives seasonal migration. Sustainable dams, farm ponds, and crop diversification are essential for year-round resilience.",
  },
  {
    id: "education",
    title: "Education",
    image: "/images/programs/edu-classroom.jpg",
    imageAlt: "Classroom learning session at Pragati Pratishthan",
    body: "Remote geography and limited infrastructure impede children's access to formal schooling, with hearing-impaired tribal children facing severe additional barriers. Bridging learning gaps requires residential support, specialized sign language and speech educators, vocational exposure, and active community engagement.",
  },
  {
    id: "skills",
    title: "Skill Development",
    image: "/images/programs/computer-training.jpg",
    imageAlt: "Tribal youth practicing computer skills at Jawhar center",
    body: "Logistical barriers, resource constraints, and limited local market linkages restrict vocational training access for rural youth and differently-abled individuals. Tailored training in market-relevant trades—backed by community partnerships—is crucial to unlock dignified local self-employment.",
  },
  {
    id: "human-resources",
    title: "Human Resources",
    image: "/images/programs/rural-health-camp.jpg",
    imageAlt: "Visiting doctors and volunteers conducting a rural medical checkup camp outside a village school",
    body: "Recruiting and retaining dedicated educators, healthcare providers, and agricultural specialists in remote tribal areas remains an ongoing challenge due to geographical isolation. Building local capacity and collaborating with committed volunteers and institutions helps bridge this workforce gap.",
  },
];

export const APPROACH_SECTIONS = [
  {
    title: "Agricultural Development",
    summary:
      "We promote Smart Agriculture Plots to encourage farmers to adopt modern, efficient farming practices, hold regular Farmers Meets to transfer innovative techniques, and construct Farm Ponds to harvest rainwater for reliable year-round crop irrigation.",
    highlights: ["Smart Agriculture Plot", "Farmers Meet", "Farm Pond"],
    image: "/images/programs/agri-field.jpg",
    imageAlt: "Agricultural field supported by sustainable farming practices",
  },
  {
    title: "Watershed Development",
    summary:
      "In the hilly regions we serve, groundwater drops sharply outside the monsoon. We construct check dams and subsurface dams to recharge groundwater year-round, alongside piped Tap Water Schemes that spare women long daily walks.",
    highlights: ["Tap Water Scheme", "Check Dam", "Sub Surface Dam"],
    image: "/images/programs/dam.jpg",
    imageAlt: "Check dam constructed for watershed conservation",
  },
  {
    title: "Skill Development",
    summary:
      "Our training spans basic to advanced computer courses (including AI literacy), tailoring aligned with modern trends, and bakery production featuring nutritious local millets like Raagi and Bhagar—including pathways for school dropouts.",
    highlights: ["Computer Training", "Bakery Products", "Tailoring"],
    image: "/images/programs/bakery.jpg",
    imageAlt: "Local millet bakery and vocational training program",
  },
  {
    title: "Education & Residential Care",
    summary:
      "We operate a specialized residential school for hearing-impaired tribal children combining academic instruction, speech therapy, and employability skills, alongside our safe, supportive hostel for needy students in Mokhada.",
    highlights: ["Speech Therapy", "Guest Visits", "Life Skills Development"],
    image: "/images/programs/speech-therapy.jpg",
    imageAlt: "One-on-one speech therapy session with a student",
  },
];

export interface DonationTier {
  id: string;
  category: string;
  amountLabel: string;
  suggestedAmount: number;
  impact: string;
}

export const DONATION_TIERS: DonationTier[] = [
  {
    id: "uniform",
    category: "Sponsor a School or Sports Uniform for a Student",
    amountLabel: "₹1,000 / year",
    suggestedAmount: 1000,
    impact: "Provides a student with necessary uniforms for school and sports.",
  },
  {
    id: "lunch",
    category: "One-time Lunch Expenses",
    amountLabel: "₹5,000 – ₹8,000",
    suggestedAmount: 6500,
    impact:
      "Covers lunch expenses for all students—a meaningful way to celebrate a family milestone.",
  },
  {
    id: "dattak-palak",
    category: "Sponsor a Student (दत्तक पालक)",
    amountLabel: "₹10,000 / year",
    suggestedAmount: 10000,
    impact: "Covers annual expenses for one student's education and residential care.",
  },
  {
    id: "speech-therapy",
    category: "Sign Language & Speech Therapy",
    amountLabel: "₹20,000 / class",
    suggestedAmount: 20000,
    impact: "Provides specialized training and speech therapy for stronger communication.",
  },
];
