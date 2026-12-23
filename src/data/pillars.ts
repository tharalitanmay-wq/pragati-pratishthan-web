export type PillarIconName =
  | "sprout"
  | "droplets"
  | "graduation-cap"
  | "wrench"
  | "music";

export interface PillarInitiative {
  number: number;
  title: string;
  description: string;
  photoIndex?: number;
}

export interface PillarPhoto {
  src: string;
  alt: string;
  caption: string;
  objectFit?: "cover" | "contain";
}

export interface PillarPlaceholder {
  title: string;
  note: string;
}

export interface PillarDetail {
  id: string;
  slug: string;
  numberLabel: string;
  title: string;
  subtitle: string;
  icon: PillarIconName;
  featuredTitle?: string;
  overviewParagraphs: string[];
  initiativesHeading: string;
  initiatives: PillarInitiative[];
  impactHighlight?: {
    label: string;
    text: string;
  };
  coverImage: string;
  coverImageAlt: string;
  coverObjectPosition?: string;
  photos: PillarPhoto[];
  placeholders?: PillarPlaceholder[];
}

export const FIVE_PILLARS: PillarDetail[] = [
  {
    id: "pillar-agriculture",
    slug: "agriculture",
    numberLabel: "Pillar 1",
    title: "Agriculture",
    subtitle: "Sustainable Agricultural Development",
    icon: "sprout",
    overviewParagraphs: [
      "Pragati Pratishthan promotes sustainable agriculture and water conservation to strengthen the livelihoods of tribal farming communities. Through improved irrigation facilities, farm water security, farmer training and organic farming practices, we empower farmers to increase productivity, adopt climate-resilient techniques and reduce seasonal migration.",
    ],
    initiativesHeading: "Key Agricultural Initiatives:",
    initiatives: [
      {
        number: 1,
        title: "Solar Powered Drip Irrigation Systems:",
        description:
          "Promoting water-efficient irrigation for improved crop growth and productivity.",
        photoIndex: 0,
      },
      {
        number: 2,
        title: "Farm Ponds:",
        description:
          "Creating on-farm water storage facilities to support year-round agriculture.",
        photoIndex: 4,
      },
      {
        number: 3,
        title: "Farmers' Training:",
        description:
          "Providing guidance on modern, sustainable and improved agricultural practices.",
        photoIndex: 5,
      },
      {
        number: 4,
        title: "Organic Farming:",
        description:
          "Encouraging natural farming methods, organic inputs and soil health management.",
        photoIndex: 7,
      },
      {
        number: 5,
        title: "Tree Plantation Drive:",
        description:
          "500+ fruit saplings distributed every year to promote sustainable farming.",
        photoIndex: 19,
      },
    ],
    coverImage: "/images/agriculture/solar-drip-farmer.jpg",
    coverImageAlt:
      "Farmer standing in a drip-irrigated field powered by solar panels in Palghar District",
    coverObjectPosition: "object-[center_20%]",
    photos: [
      {
        src: "/images/agriculture/solar-drip-farmer.jpg",
        alt: "Farmer beside solar panel arrays and drip irrigation lines across cultivated groundnut rows",
        caption: "Solar Powered Drip Irrigation Systems on a Tribal Farm",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/drip-irrigation-couple.jpg",
        alt: "Farming couple standing in thriving green crop rows watered by black drip irrigation pipes",
        caption: "Water-Efficient Drip Irrigation Supporting Family Farms",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/drip-irrigation-header.jpg",
        alt: "Farmer standing beside main drip irrigation pipe and lateral rows near a rural reservoir",
        caption: "Drip Header & Reservoir-Fed Crop Irrigation",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/drip-irrigation-field.jpg",
        alt: "Long rows of green crops irrigated by drip pipes overlooking a reservoir and hills",
        caption: "Drip Laterals Expanding Dry-Season Crop Coverage",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/farm-pond-farmers.jpg",
        alt: "Pragati Pratishthan team and tribal farmers standing beside a water-filled lined farm pond",
        caption: "Lined Farm Pond Supporting Year-Round Agricultural Water Security",
        objectFit: "cover",
      },
      {
        src: "/images/programs/farmers-meet.jpg",
        alt: "Farmers attending Pragati Shetkari Shibir training workshop",
        caption: "Pragati Shetkari Shibir — Farmers' Training & Recognition",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/shetkari-kutumb-melava-2026.jpg",
        alt: "Farmers and Pragati Pratishthan field team gathered at Shetkari Kutumb Melava 2026",
        caption: "Shetkari Kutumb Melava 2026 — Farmers & Field Team Gathering",
        objectFit: "contain",
      },
      {
        src: "/images/agriculture/organic-harvest-farmers.jpg",
        alt: "Four tribal farmers holding freshly harvested groundnuts and green maize cobs",
        caption: "Organic Harvest — Groundnuts & Maize Cultivated Without Chemical Inputs",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/women-groundnut-harvest.jpg",
        alt: "Two tribal women farmers smiling while holding freshly harvested groundnut plants in a drip-irrigated field",
        caption: "Women Farmers Harvesting Groundnuts in Drip-Irrigated Plots",
        objectFit: "contain",
      },
      {
        src: "/images/agriculture/intercrop-maize-groundnut.jpg",
        alt: "Farming couple standing among mixed maize and groundnut crop rows",
        caption: "Climate-Resilient Intercropping (Maize & Groundnut)",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/groundnut-couple.jpg",
        alt: "Elder tribal farming couple standing in lush green groundnut crop rows",
        caption: "Healthy Soil & Thriving Groundnut Crop",
        objectFit: "contain",
      },
      {
        src: "/images/agriculture/farmers-intercrop-plot.jpg",
        alt: "Farmers standing amid intercropped pulses and young maize stalks",
        caption: "Mixed Legume & Cereal Cultivation in Rural Palghar",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/woman-farmer-field.jpg",
        alt: "Senior woman farmer in traditional attire standing inside her planted plot",
        caption: "Empowering Women Farmers with Sustainable Practices",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/organic-pulses-pods.jpg",
        alt: "Close-up of naturally grown pulse crop showing blossoms and developing pods",
        caption: "Natural Pulse Crop & Healthy Soil Microbiome",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/sunflower-field.jpg",
        alt: "Blooming yellow sunflowers cultivated across a tribal farm plot in Palghar",
        caption: "Sunflower Oilseed Cultivation & Crop Diversification",
        objectFit: "contain",
      },
      {
        src: "/images/agriculture/sunflower-bloom-closeup.jpg",
        alt: "Close-up of a fresh opening sunflower bud surrounded by mature sunflower blooms",
        caption: "Healthy Sunflower Bud in Community Farm Plot",
        objectFit: "contain",
      },
      {
        src: "/images/agriculture/jambhulmatha-crop-rows.jpg",
        alt: "Lush green cultivated rows in Jambhulmatha / Ruipada hills",
        caption: "Seasonal Green Field in Jambhulmatha / Ruipada",
        objectFit: "cover",
      },
      {
        src: "/images/programs/smart-agri.jpg",
        alt: "Solar powered irrigation supporting healthy green crops in a tribal village",
        caption: "Solar Irrigation & Smart Agriculture Plot in Palghar",
        objectFit: "cover",
      },
      {
        src: "/images/programs/agri-field.jpg",
        alt: "Aerial view of terraced cultivated fields supported by nearby stream conservation",
        caption: "Terraced Agricultural Plots Backed by Water Security",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/tree-plantation-field-planting.jpg",
        alt: "Pragati Pratishthan team and tribal farmers planting fruit saplings outdoors under Amrut Vriksha Mahotsav",
        caption: "Amrut Vriksha Mahotsav — Fruit Sapling Planting on Tribal Farmland",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/tree-plantation-handover-farmer.jpg",
        alt: "Pragati Pratishthan worker handing over a mango fruit sapling to a tribal farmer",
        caption: "Fruit Sapling Distribution to Tribal Farmers in Jawhar",
        objectFit: "contain",
      },
      {
        src: "/images/agriculture/tree-plantation-family-distribution.jpg",
        alt: "Pragati team volunteers handing over mango saplings to tribal farming families",
        caption: "Tree Plantation Drive — Empowering Farming Families with Fruit Saplings",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/tree-plantation-students-farmers.jpg",
        alt: "Tribal farmers, school students in uniform, and Pragati Pratishthan staff holding fruit saplings",
        caption: "Community & School Participation in Annual Fruit Tree Plantation",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/tree-plantation-team-ceremony.jpg",
        alt: "Pragati Pratishthan staff and visiting partners inaugurating the sapling distribution drive",
        caption: "Partnering for Green Livelihoods — Jawhar Tree Plantation Drive",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/tree-plantation-farmers-group.jpg",
        alt: "Village farmers and Pragati Pratishthan workers assembled with distributed fruit saplings",
        caption: "Farmers & Field Team Together at Sapling Distribution Camp",
        objectFit: "cover",
      },
      {
        src: "/images/agriculture/tree-plantation-village-session.jpg",
        alt: "Villagers and youth seated together for the plantation awareness session before sapling distribution",
        caption: "Village Awareness Session — Amrut Vriksha Mahotsav",
        objectFit: "contain",
      },
      {
        src: "/images/agriculture/nursery-saplings-stall.jpg",
        alt: "Farmer nursery stall displaying guava, lemon, tulsi, mogra, and hibiscus saplings at Farmers Melava 2026",
        caption: "Fruit & Medicinal Saplings Nursery — Farmers' Melava 2026",
        objectFit: "contain",
      },
    ],
  },
  {
    id: "pillar-water",
    slug: "water",
    numberLabel: "Pillar 2",
    title: "Water",
    subtitle: "Sustainable Water Management",
    icon: "droplets",
    overviewParagraphs: [
      "Pragati Pratishthan works towards providing safe and reliable water access to tribal communities through drinking water projects and water conservation structures. These initiatives reduce the daily burden of fetching water, improve groundwater availability and support sustainable irrigation for farmers.",
    ],
    initiativesHeading: "Key Water Initiatives:",
    initiatives: [
      {
        number: 1,
        title: "Tap Water Scheme:",
        description:
          "Pragati Pratishthan's Drinking Water Projects have brought safe and reliable water access to over 150 interior tribal villages, saving more than 30,000 women from long and exhausting journeys to fetch water. This initiative has improved quality of life, reduced their daily burden and enabled women to focus more on their families, education and livelihoods.",
        photoIndex: 0,
      },
      {
        number: 2,
        title: "Cement Check Dams:",
        description:
          "Developing water conservation structures to improve groundwater recharge and irrigation.",
        photoIndex: 4,
      },
      {
        number: 3,
        title: "Subsurface Bunds:",
        description:
          "Underground water conservation structures that help recharge groundwater, improve well water availability and ensure sustainable irrigation for farmers.",
        photoIndex: 5,
      },
    ],
    coverImage: "/images/water/tap-water-village-standpost.jpg",
    coverImageAlt:
      "Tribal women and youth filling clean water from a community tap water standpost in a village",
    coverObjectPosition: "object-[center_20%]",
    photos: [
      {
        src: "/images/water/tap-water-village-standpost.jpg",
        alt: "Village youth and women filling drinking water from twin taps on a masonry standpost",
        caption: "Tap Water Scheme — Running Drinking Water Standpost in Village",
        objectFit: "cover",
      },
      {
        src: "/images/water/tap-water-women-children.jpg",
        alt: "Women and children collecting clean water in pots and buckets at a village twin-tap standpost",
        caption: "Tap Water Scheme — Safe & Reliable Water Near Village Homes",
        objectFit: "contain",
      },
      {
        src: "/images/water/solar-water-pump-panels.jpg",
        alt: "Twin solar photovoltaic panel arrays set amid green hills to pump rural drinking water",
        caption: "Solar Pumping Array Powering Rural Water Supply",
        objectFit: "cover",
      },
      {
        src: "/images/programs/tap-water.jpg",
        alt: "Community tap water post providing safe drinking water to women in a tribal village",
        caption: "Community Tap Water Post Serving Tribal Women",
        objectFit: "contain",
      },
      {
        src: "/images/programs/dam.jpg",
        alt: "Cement check dam storing water and recharging nearby village well",
        caption: "Cement Check Dam & Groundwater Recharge Well",
        objectFit: "cover",
      },
      {
        src: "/images/programs/subsurface-dam.jpg",
        alt: "Construction of an underground subsurface bund adjacent to a village well",
        caption: "Subsurface Bund Construction to Replenish Village Well Water",
        objectFit: "cover",
      },
      {
        src: "/images/programs/water-woman.jpg",
        alt: "Tribal woman carrying water vessels prior to household tap water access",
        caption: "Saving Over 30,000 Women from Strenuous Daily Water Walks",
        objectFit: "contain",
      },
    ],
  },
  {
    id: "pillar-education",
    slug: "education",
    numberLabel: "Pillar 3",
    title: "Education",
    subtitle: "Learning and Inclusion",
    icon: "graduation-cap",
    overviewParagraphs: [
      "Pragati Pratishthan's Education Initiatives have not only illuminated minds but also provided hope, with over 700 tribal students passing through our hostel in Mokhada since 1986, and more than 400 tribal hearing-impaired students benefiting from our residential school and rehabilitation centre, shaping futures and fostering inclusivity.",
    ],
    initiativesHeading: "Key Education Initiatives:",
    initiatives: [
      {
        number: 1,
        title:
          "Nilesh L. Murdeshwar Hearing Impaired School & Tribal Hostel at Mokhada:",
        description:
          "Providing residential education and rehabilitation support to tribal hearing-impaired students. More than 400 students have benefited from the residential school and rehabilitation centre, while over 700 tribal students have passed through the hostel since 1986.",
        photoIndex: 0,
      },
      {
        number: 2,
        title: "Adult Literacy Programme:",
        description:
          "Pragati Pratishthan is empowering tribal adults, especially women, through its Adult Literacy Programme in Dahanu and Talasari talukas. The programme focuses on developing basic reading, writing and numeracy skills, promoting confidence, independence and awareness in everyday life.",
        photoIndex: 1,
      },
      {
        number: 3,
        title: "Gyankul:",
        description:
          "Gyankul is a Panchakosha-based school initiative of Pragati Pratishthan which was started in 2026, that focuses on the holistic development of children through five dimensions of growth – physical, vital energy, mental, intellectual and spiritual development. Through experiential learning, creative activities and value-based education, Gyankul nurtures confident, curious and well-rounded individuals.",
      },
    ],
    coverImage: "/images/education/morning-assembly.jpg",
    coverImageAlt:
      "Students in morning prayer assembly at Nilesh L. Murdeshwar Hearing Impaired School campus in Jawhar",
    coverObjectPosition: "object-[center_20%]",
    photos: [
      {
        src: "/images/education/annual-prize-2026.jpg",
        alt: "Annual gathering and prize distribution Avishkar 2026 at Nilesh L. Murdeshwar Hearing Impaired School, Jawhar",
        caption: "Annual Gathering & Prize Distribution (Avishkar 2026)",
        objectFit: "cover",
      },
      {
        src: "/images/education/adult-literacy-graduation.jpg",
        alt: "Tribal women holding certificates during The Adult Literacy Program Graduation Ceremony",
        caption: "The Adult Literacy Program Graduation Ceremony",
        objectFit: "contain",
      },
      {
        src: "/images/education/morning-assembly.jpg",
        alt: "Students gathered outdoors for morning school prayer assembly in uniform",
        caption: "Morning Courtyard Assembly at Hearing Impaired School",
        objectFit: "cover",
      },
      {
        src: "/images/programs/edu-classroom.jpg",
        alt: "Teacher engaging with hearing-impaired tribal students in an inclusive classroom",
        caption: "Interactive Sign Language & Classroom Instruction",
        objectFit: "cover",
      },
      {
        src: "/images/programs/speech-therapy.jpg",
        alt: "Specialist conducting one-on-one audiological and speech therapy with a young student",
        caption: "One-on-One Speech Therapy & Hearing Rehabilitation",
        objectFit: "cover",
      },
      {
        src: "/images/education/classroom-u-desk.jpg",
        alt: "Students wearing hearing aids seated at U-shaped classroom tables",
        caption: "Inclusive Classroom Seating & Hearing Support",
        objectFit: "cover",
      },
      {
        src: "/images/education/classroom-slates.jpg",
        alt: "Students learning with slates and regional language textbooks",
        caption: "Students Practicing Lessons on Slates & Workbooks",
        objectFit: "cover",
      },
      {
        src: "/images/education/classroom-attentive-boys.jpg",
        alt: "Young boys using hearing aids focused attentively in class",
        caption: "Focused Classroom Participation with Auditory Support",
        objectFit: "cover",
      },
      {
        src: "/images/education/classroom-writing-slate.jpg",
        alt: "Student writing carefully on his slate during classroom study",
        caption: "Hands-On Slate Writing & Classroom Practice",
        objectFit: "cover",
      },
      {
        src: "/images/education/annual-stage-boys.jpg",
        alt: "Students performing on stage during the annual gathering at Jawhar school",
        caption: "Students Cultural Showcase at Annual School Function",
        objectFit: "cover",
      },
      {
        src: "/images/education/annual-stage-girls.jpg",
        alt: "Girl students in traditional white and saffron attire on stage during annual function",
        caption: "Girl Students' Stage Performance at Annual Gathering",
        objectFit: "cover",
      },
      {
        src: "/images/education/campus-tree-planting-girls.jpg",
        alt: "Two schoolgirls planting a sapling in the school campus courtyard",
        caption: "Experiential Learning — Students Planting Saplings on Campus",
        objectFit: "cover",
      },
      {
        src: "/images/education/campus-tree-planting-group.jpg",
        alt: "Teachers guiding hearing-impaired school students while planting a courtyard tree",
        caption: "Faculty & Students Nurturing Campus Greenery",
        objectFit: "cover",
      },
      {
        src: "/images/education/campus-tree-planting-boy.jpg",
        alt: "Young boy in school uniform carefully covering sapling roots with soil",
        caption: "Hands-On Environmental Care in School Yard",
        objectFit: "contain",
      },
      {
        src: "/images/education/phc-student-exposure.jpg",
        alt: "Seven female student trainees in uniform outside Primary Health Centre Jamsar",
        caption: "Student Trainees at Primary Health Centre Jamsar",
        objectFit: "cover",
      },
      {
        src: "/images/programs/hero-agri.jpg",
        alt: "Residential tribal students lined up for nutritious hostel meals",
        caption: "Residential Tribal Hostel Care & Daily Nutrition",
        objectFit: "cover",
      },
      {
        src: "/images/programs/hero-school.jpg",
        alt: "Students and teachers gathered together at the Hearing Impaired School in Jawhar",
        caption: "Nilesh L. Murdeshwar Hearing Impaired School, Jawhar",
        objectFit: "contain",
      },
      {
        src: "/images/programs/community-group.jpg",
        alt: "Residential students gathered in the courtyard around the campus banyan tree",
        caption: "Campus Courtyard & Student Life",
        objectFit: "contain",
      },
      {
        src: "/images/programs/children-2.jpg",
        alt: "Young student wearing auditory training headphones during individual learning session",
        caption: "Auditory Training & Confident Participation",
        objectFit: "cover",
      },
    ],
    placeholders: [
      {
        title: "Gyankul (Est. 2026) Field Photographs",
        note: "Field photographs for Gyankul Panchakosha school activities will be added soon.",
      },
    ],
  },
  {
    id: "pillar-skill-development",
    slug: "skill-development",
    numberLabel: "Pillar 4",
    title: "Skill Development",
    subtitle: "Building Livelihood Opportunities",
    icon: "wrench",
    overviewParagraphs: [
      "Pragati Pratishthan's Employment Initiatives have not only unleashed the potential of tribal youth but also paved the path to prosperity, with our Skill Development Center in Jawhar offering expert training in Stitching, Computer, Bakery, and Fabrication to over 500 young tribals, equipping them with the skills needed for promising career opportunities and a brighter future.",
    ],
    initiativesHeading: "Key Skill Development Initiatives:",
    initiatives: [
      {
        number: 1,
        title: "Tailoring & Stitching:",
        description:
          "Encouraging self-employment and small-scale enterprises by developing practical stitching and tailoring skills.",
        photoIndex: 0,
      },
      {
        number: 2,
        title: "Computer Literacy:",
        description:
          "Building digital skills and improving employment opportunities through computer training.",
        photoIndex: 1,
      },
      {
        number: 3,
        title: "Bakery Training:",
        description:
          "Developing entrepreneurship through homemade food products and practical bakery skills.",
        photoIndex: 2,
      },
      {
        number: 4,
        title: "Fabrication & Technical Skills:",
        description:
          "Preparing tribal youth for skilled employment and income generation through technical training.",
        photoIndex: 3,
      },
    ],
    impactHighlight: {
      label: "Our Impact:",
      text: "Over 500 tribal youth trained, countless aspirations inspired, and new pathways towards sustainable livelihoods.",
    },
    coverImage: "/images/programs/tailoring.jpg",
    coverImageAlt:
      "Trainer guiding tribal women learning tailoring and stitching in Jawhar",
    coverObjectPosition: "object-[center_20%]",
    photos: [
      {
        src: "/images/programs/tailoring.jpg",
        alt: "Instructor supervising tailoring trainees at sewing machines in Jawhar",
        caption: "Tailoring & Stitching Training at Jawhar Center",
        objectFit: "cover",
      },
      {
        src: "/images/programs/computer-training.jpg",
        alt: "Tribal youth practicing digital skills on desktop computers with an instructor",
        caption: "Computer Literacy Batch at Pragati Pratishthan, Jawhar",
        objectFit: "cover",
      },
      {
        src: "/images/products/bakery-kitchen.jpg",
        alt: "Women entrepreneurs in hygienic hairnets and aprons preparing handmade bakery items in Jawhar kitchen",
        caption: "Bakery Training & Women-Led Food Production Unit",
        objectFit: "cover",
      },
      {
        src: "/images/skills/solar-tech-field-practical.jpg",
        alt: "Trainees assembling metal solar mounting frames and multimeter-testing solar panels outdoors",
        caption: "Technical & Solar Fabrication Field Practical Training",
        objectFit: "contain",
      },
      {
        src: "/images/skills/solar-tech-classroom.jpg",
        alt: "Loparex-sponsored Solar Technician Training classroom session at Pragati Skill Center",
        caption: "Solar Technician Training Programme at Pragati Skill Center",
        objectFit: "contain",
      },
      {
        src: "/images/skills/tailoring-workshop-bags.jpg",
        alt: "Trainees sewing at tables surrounded by finished stitched bags and garments in Jawhar",
        caption: "Tailoring Workshop — Handcrafted Bags & Apparel Displays",
        objectFit: "cover",
      },
      {
        src: "/images/skills/tailoring-class-wide.jpg",
        alt: "COSIA and Pragati Pratishthan skill training tailoring batch seated at sewing stations",
        caption: "COSIA–Pragati Pratishthan Tailoring Batch in Jawhar",
        objectFit: "cover",
      },
      {
        src: "/images/skills/tailoring-instructor-orange.jpg",
        alt: "Trainer demonstrating fabric cutting and garment fitting beside industrial sewing machine",
        caption: "One-on-One Garment Fitting & Cutting Guidance",
        objectFit: "cover",
      },
      {
        src: "/images/skills/tailoring-pattern-guidance.jpg",
        alt: "Tailoring instructor guiding trainee with pattern drafting notebook and measurements",
        caption: "Pattern Measurement & Stitching Practice",
        objectFit: "cover",
      },
      {
        src: "/images/skills/computer-lab-class.jpg",
        alt: "Full computer training batch learning desktop computing at Yeshwant Nagar center, Jawhar",
        caption: "Desktop Computer Lab Session — Jawhar Skill Center",
        objectFit: "cover",
      },
      {
        src: "/images/skills/computer-students-row.jpg",
        alt: "Tribal youth seated at computer terminals under Pragati Pratishthan skill training banner",
        caption: "Digital Skills & Office Productivity Training",
        objectFit: "contain",
      },
      {
        src: "/images/skills/computer-batch-window.jpg",
        alt: "Students practicing exercises together across the computer laboratory workstation row",
        caption: "Hands-On Digital Literacy Practice",
        objectFit: "contain",
      },
      {
        src: "/images/programs/bakery.jpg",
        alt: "Millet-based Ragi Laddu, Ragi Dosa Mix, and Ragi Flour produced under food enterprise training",
        caption: "Bakery & Local Millet Food Products (Ragi Range)",
        objectFit: "contain",
      },
      {
        src: "/images/programs/edu-activities.jpg",
        alt: "Students practicing garment stitching and vocational garment work at sewing machines",
        caption: "Vocational Garment Craft Readiness",
        objectFit: "cover",
      },
    ],
  },
  {
    id: "pillar-art-culture",
    slug: "art-culture",
    numberLabel: "Pillar 5",
    title: "Art & Culture",
    subtitle: "Preserving Tribal Heritage",
    icon: "music",
    featuredTitle: "Bhagwan Birsa Kala Sangam – Tribal Pride & Heritage",
    overviewParagraphs: [
      "Bhagwan Birsa Kala Sangam is a cultural initiative by Pragati Pratishthan and supported by the Tribal Development Department, Government of Maharashtra, dedicated to preserving, promoting and celebrating the rich tribal art, culture and heritage of Maharashtra.",
      "It provides a state-level platform for tribal artists to showcase their traditional dance forms, music, singing, painting and indigenous art, encouraging cultural preservation, recognition and livelihood opportunities while keeping tribal traditions alive for future generations.",
    ],
    initiativesHeading: "Key Art & Culture Initiatives:",
    initiatives: [
      {
        number: 1,
        title: "Traditional Tribal Dance:",
        description:
          "Providing a platform for tribal artists to showcase and preserve their traditional dance forms.",
        photoIndex: 0,
      },
      {
        number: 2,
        title: "Traditional Music:",
        description:
          "Promoting tribal musical traditions and celebrating indigenous cultural expressions.",
        photoIndex: 1,
      },
      {
        number: 3,
        title: "Traditional Singing:",
        description:
          "Encouraging tribal artists to showcase their traditional singing and musical heritage.",
        photoIndex: 2,
      },
      {
        number: 4,
        title: "Tribal Painting:",
        description:
          "Promoting traditional tribal painting and artistic expressions.",
      },
      {
        number: 5,
        title: "Indigenous Art:",
        description:
          "Preserving and celebrating indigenous art forms while creating recognition and livelihood opportunities for tribal artists.",
        photoIndex: 3,
      },
    ],
    coverImage: "/images/culture/kala-sangam-stage.jpg",
    coverImageAlt:
      "Bhagwan Birsa Kala Sangam cultural troupe with peacock-feather headgear, masks, body art, and Tarpa music",
    coverObjectPosition: "object-[center_20%]",
    photos: [
      {
        src: "/images/culture/kala-sangam-stage.jpg",
        alt: "Bhagwan Birsa Kala Sangam cultural stage ensemble displaying peacock-feather headgear, traditional masks, bow instruments, and Tarpa elder",
        caption: "Traditional Tribal Dance & Bhagwan Birsa Kala Sangam Stage Showcase",
        objectFit: "cover",
      },
      {
        src: "/images/programs/tarpa-culture.jpg",
        alt: "Elder artist playing traditional Tarpa instrument while students dance in a circle",
        caption: "Traditional Music — Tarpa Wind Instrument & Folk Circle",
        objectFit: "contain",
      },
      {
        src: "/images/culture/kala-sangam-singing.jpg",
        alt: "Tribal women dressed in traditional red and orange sarees singing folk songs on stage at Bhagwan Birsa Kala Sangam",
        caption: "Traditional Singing — Women Folk Singers at Bhagwan Birsa Kala Sangam",
        objectFit: "cover",
      },
      {
        src: "/images/culture/kala-sangam-dancers.jpg",
        alt: "Tribal folk artists adorned in traditional white body painting, beaded ornaments, headgear, and dried gourd instruments",
        caption: "Indigenous Art — Traditional Body Painting, Regalia & Gourd Instruments",
        objectFit: "cover",
      },
    ],
    placeholders: [
      {
        title: "Tribal Painting & Warli Indigenous Art",
        note: "Original photographs of tribal painting workshops and artist showcases to be added.",
      },
    ],
  },
];
