export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  publishedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  paragraphs: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "breaking-the-silence-empowering-the-hearing-impaired-with-pragati-pratishthan",
    title: "Breaking the Silence: Empowering the Hearing Impaired with Pragati Pratishthan",
    subtitle: "Beyond Sound: How Education is Amplifying Voices in Silence",
    category: "Inclusive Education",
    publishedAt: "January 22, 2024",
    readTime: "3 min read",
    image: "/images/programs/speech-therapy.jpg",
    imageAlt: "Hearing-impaired student practicing speech and auditory skills with an educator at Pragati Pratishthan",
    excerpt:
      "Since 1985, our residential school and rehabilitation centre in Jawhar have empowered over 400 hearing-impaired tribal students through sign language, speech therapy, and life skills.",
    paragraphs: [
      "In a world where words weave tales of connection and understanding, silence often becomes a barrier, isolating those who cannot hear its melodies. At Pragati Pratishthan, we believe in breaking barriers and amplifying voices, even in the absence of sound.",
      "With our Hearing Impaired School Initiative, we embarked on a journey to empower those often marginalized by the silence that surrounds them. Since 1985, our residential school and rehabilitation centre have stood as beacons of hope for over 400 hearing-impaired students.",
      "In the halls of learning, silence is not a barrier—it is an opportunity to communicate in the language of gestures, expressions, and hearts intertwined. Dedicated educators, fluent in sign language, guide students on a journey of discovery where every lesson learned is a triumph over silence.",
      "In our classrooms, we witness the emergence of voices, not only in sound but in action. Children learn to express themselves and navigate the wider world, while workshops and vocational programs—from Craft to Warli Art and Karate—build practical skills and confidence.",
      "Our impact extends beyond the school walls, helping families overcome stigma and advocate for the rights and dignity of their children. Every voice, whether spoken or silent, deserves to be heard and valued.",
    ],
  },
  {
    slug: "quenching-thirst-igniting-hope-pragati-pratishthans-water-revolution",
    title: "Quenching Thirst, Igniting Hope: Pragati Pratishthan's Water Revolution",
    subtitle: "From Drought to Deluge: How Clean Water Transforms Lives",
    category: "Water & Agriculture",
    publishedAt: "April 27, 2024",
    readTime: "3 min read",
    image: "/images/programs/subsurface-dam.jpg",
    imageAlt: "Subsurface and check dam water conservation work in Palghar",
    excerpt:
      "With 24 cement dams, 10 wire mesh dams, over 50 farm ponds, and community tap water systems, water security is restoring dignity for over 30,000 women and 2,500+ farming families.",
    paragraphs: [
      "In arid hilly hamlets where water scarcity disrupts every season, Pragati Pratishthan has worked alongside rural communities to build lasting water security and restore everyday dignity.",
      "Through our Water Initiative, we have constructed 24 cement dams, 10 wire mesh dams, and over 50 farm ponds, helping ensure year-round water availability for more than 2,500 farmers across the region.",
      "Combined with our community Tap Water Schemes, clean water now flows directly to villages—lightening the physical burden on over 30,000 women who once walked miles each day to fetch water.",
      "Farmers who were once at the mercy of erratic monsoon rains can now cultivate multiple crops with sustainable irrigation, improving food security and reducing distress migration.",
      "Every drop of water conserved becomes a catalyst for healthier families, stronger schools, and more resilient rural livelihoods.",
    ],
  },
  {
    slug: "from-potential-to-prosperity-pragati-pratishthans-skill-development-odyssey",
    title: "From Potential to Prosperity: Pragati Pratishthan's Skill Development Odyssey",
    subtitle: "Beyond Tools and Techniques: How Skills Shape Destinies",
    category: "Skill Development",
    publishedAt: "April 27, 2024",
    readTime: "3 min read",
    image: "/images/programs/computer-training.jpg",
    imageAlt: "Tribal youth training at the Skill Development Center in Jawhar",
    excerpt:
      "Our Skill Development Center in Jawhar trains over 500 tribal youth in tailoring, computer literacy, local millet bakery production, and fabrication.",
    paragraphs: [
      "At our Skill Development Centres in remote tribal areas, Pragati Pratishthan equips young people with practical capabilities to shape their own futures and build economic independence.",
      "So far, over 500 young tribals have received structured training in Stitching, Computer Literacy (including modern digital tools), Bakery using local grains such as Raagi and Bhagar, and Fabrication.",
      "Inside our workshops, dedicated instructors nurture artisans, technicians, and budding entrepreneurs—turning raw potential into marketable, dignified livelihoods.",
      "Equally transformative is the shift in confidence: youth who once faced limited local opportunities gain the determination and technical readiness to earn right within their own communities.",
      "Our commitment remains simple—ensuring that every young person, regardless of background, has a fair pathway to thrive.",
    ],
  },
];
