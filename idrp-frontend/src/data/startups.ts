import type {
  Startup,
  StartupStatus,
  StartupDomain,
  StartupStat,
  StartupsHero,
  StartupsIntro,
} from '@/types/startups'

export const startupsHero: StartupsHero = {
  imageSrc: '/vision-community.jfif',
  imageAlt: 'Startups',
  eyebrow: 'Portfolio',
  title: 'Startups',
  description:
    'Explore startups from the IDRP ecosystem across pre-incubation, incubation, and funded categories.',
}

export const startupsIntro: StartupsIntro = {
  eyebrow: 'Our Portfolio',
  title: 'Innovators Building the Future',
  paragraphs: [
    'The IDRP startup portfolio brings together student founders, researchers, and innovators working across health tech, deep tech, cybersecurity, agri tech, design, education, and digital platforms.',
    'Each startup profile highlights the venture, its founders, mentors, and ecosystem links while showcasing the breadth of innovation emerging from the IIIT Dharwad Research Park community.',
  ],
  imageSrc: '/campus/idrp_drone.jpeg',
  imageAlt: 'IDRP startup portfolio',
}

export const statusLabels: Record<StartupStatus, string> = {
  PRE_INCUBATED: 'Pre-Incubated',
  INCUBATED: 'Incubated',
  FUNDED: 'Funded',
}

export const statusOrder: StartupStatus[] = ['PRE_INCUBATED', 'INCUBATED', 'FUNDED']

export const domainLabels: Record<StartupDomain, string> = {
  HEALTH_TECH: 'Health Tech',
  AI_SAAS: 'AI / SaaS',
  IOT_SMART_ENERGY: 'IoT / Smart Energy',
  TRAVEL_TECH: 'Travel Tech',
  DEEP_TECH: 'Deep Tech',
  AUTO_TECH: 'Auto Tech',
  EDTECH: 'EdTech',
  PLATFORM_TECH: 'Platform Tech',
  OTHER: 'Other',
}

export const domainOrder: StartupDomain[] = [
  'HEALTH_TECH',
  'AI_SAAS',
  'IOT_SMART_ENERGY',
  'TRAVEL_TECH',
  'DEEP_TECH',
  'AUTO_TECH',
  'EDTECH',
  'PLATFORM_TECH',
  'OTHER',
]

/** Headline numbers for the intro block, derived from whatever list is shown. */
export function buildStartupStats(list: Startup[]): StartupStat[] {
  const domains = new Set(list.flatMap((startup) => startup.domains).filter((d) => d !== 'OTHER'))
  const funded = list.filter((startup) => startup.statuses.includes('FUNDED')).length
  return [
    { value: String(list.length), label: 'Startups in portfolio' },
    { value: String(funded), label: 'Funded startups' },
    { value: String(domains.size), label: 'Technology domains' },
  ]
}

export const startups: Startup[] = [
  {
    id: 3,
    name: 'Cre8Hub',
    sector: 'SOCIAL TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['OTHER'],
    logo: '/startups/logo/cre8hub.png',
    website: '',
    onePager: '',
    brief:
      'Cre8Hub is an AI-powered platform that empowers small startups and content creators to build a strong digital presence through personalized branding, end-to-end content creation, and performance analytics. By integrating branding tools, smart content generation, and data-driven insights into a single solution, it simplifies the process of standing out online.',
    contactEmail: '23bec028@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Sunil Saumya',
        image: '/faculty-sunil.jfif',
        linkedin: 'https://www.linkedin.com/in/sunil-saumya-158856b1',
        email: 'sunil.saumya@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Md. Adnan Khan',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/adnan-khan-b94289334',
        email: '23bec028@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Md. Adnan Khan',
        image: '',
        linkedin: 'https://www.linkedin.com/in/adnan-khan-b94289334',
        email: '23bec028@iiitdwd.ac.in',
      },
      {
        name: 'Pratyush Anand',
        image: '',
        linkedin: 'https://www.linkedin.com/in/pratyush-anand-',
        email: '23bec039@iiitdwd.ac.in',
      },
      {
        name: 'Prathamesh Patil',
        image: '',
        linkedin: 'https://www.linkedin.com/in/prathamesh-patil-iiitdwd',
        email: '23bds043@iiitdwd.ac.in',
      },
      {
        name: 'Nikhil Kumar',
        image: '',
        email: '23bds038@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 4,
    name: 'Evento',
    sector: 'SOCIAL TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['OTHER'],
    logo: '/startups/logo/evento.png',
    website: '',
    onePager: '',
    brief:
      'Evento offers an all-in-one event planning platform that connects individuals and corporates with verified vendors like venues, caterers, and DJs. With transparent pricing, AI-powered vendor matching, and built-in coordination tools, it simplifies planning, reduces stress, and prevents budget overruns.',
    contactEmail: '24bcs148@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Prabhu Prasad B. M.',
        image: '/faculty-prabhu.jfif',
        linkedin: 'https://www.linkedin.com/in/prabhu-prasad-b-m-428b3837',
        email: 'prabhuprasad@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Sugyan Singh',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/sugyan-singh',
        email: '24bcs148@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Arhan Ghosarwade',
        image: '',
        linkedin: 'https://www.linkedin.com/in/arhan-ghosarwade-78bb16324',
        email: '24bcs020@iiitdwd.ac.in',
      },
      {
        name: 'Sugyan Singh',
        image: '',
        linkedin: 'https://www.linkedin.com/in/sugyan-singh',
        email: '24bcs148@iiitdwd.ac.in',
      },
      {
        name: 'Sachin Kumar',
        image: '',
        linkedin: 'https://www.linkedin.com/in/sachin-kumar-software',
        email: '24bcs124@iiitdwd.ac.in',
      },
      {
        name: 'Siddhant Kumar',
        image: '',
        linkedin: 'https://www.linkedin.com/in/siddhant-kumar-dev',
        email: '24bcs144@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 5,
    name: 'Friend In Fog',
    sector: 'AUTO TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['AUTO_TECH'],
    logo: '/startups/logo/Friend In Fog.png',
    website: '',
    onePager: '',
    brief:
      'Friend In Fog introduces an innovative road safety system that reduces secondary accidents caused by low-visibility conditions like fog or heavy rain. Using radio wave communication, it alerts vehicles within a 5-kilometer radius of an accident or hazard in real time, even without internet access.',
    contactEmail: '24bec062@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Rajesh Kumar',
        image: '/faculty-rajesh.jfif',
        linkedin: 'https://www.linkedin.com/in/dr-rajesh-kumar-2417ab11b/',
        email: 'rajeshk@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Sushant Sharma',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/sushant-sharma-3157a0314',
        email: '24bec062@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Sushant Sharma',
        image: '',
        linkedin: 'https://www.linkedin.com/in/sushant-sharma-3157a0314',
        email: '24bec062@iiitdwd.ac.in',
      },
      {
        name: 'Hemant Kumar',
        image: '',
        email: '24bds025@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 6,
    name: 'Aatrangi',
    sector: 'HEALTH TECH',
    statuses: ['INCUBATED', 'FUNDED'],
    domains: ['HEALTH_TECH'],
    logo: '/startups/logo/heyattrangi.jpeg',
    website: '',
    onePager: '',
    brief:
      'Aatrangi is a community-driven mental health and support platform designed for neurodivergent individuals and those facing mental health challenges. Through curated resources, peer support groups, and accessible professional guidance, Aatrangi creates a safe, stigma-free space for students and working professionals.',
    contactEmail: '22bcs068@iiitdwd.ac.in',
    techFacultyMentors: [],
    founders: [
      {
        name: 'Dr. Sandesh Phalke',
        image: '/faculty-sandesh.jfif',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/sandesh-phalke-ph-d-63658b137',
        email: 's.phalke@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Dusary Charan',
        image: '',
        linkedin: 'https://www.linkedin.com/in/charan-dusary-6023172a1',
        email: '23bcs047@iiitdwd.ac.in',
      },
      {
        name: 'Bharath Reddy Medasani',
        image: '',
        linkedin: 'https://www.linkedin.com/in/bharath-reddy-medasani-839b8b327',
        email: '22bcs068@iiitdwd.ac.in',
      },
      {
        name: 'Kalyan Jakkoju',
        image: '',
        linkedin: 'https://www.linkedin.com/in/kalyan-jakkoju-5b6694312',
        email: '23bec022@iiitdwd.ac.in',
      },
      {
        name: 'Lakshmi Prasad Doddi',
        image: '',
        linkedin: 'https://www.linkedin.com/in/lakshmi-prasad-doddi-26a30029a',
        email: '23bec018@iiitdwd.ac.in',
      },
      {
        name: 'Harshith Daraboina',
        image: '',
        linkedin: 'https://www.linkedin.com/in/harshith-daraboina-14105a2b2',
        email: '23bcs037@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 7,
    name: 'MLera',
    sector: 'ED TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['EDTECH'],
    logo: '/startups/logo/MLera.png',
    website: '',
    onePager: '',
    brief:
      'MLera is a smart, no-code platform that transforms how Machine Learning is taught by bridging the gap between theory-heavy courses and oversimplified tools. Designed for students and EdTech platforms, it offers interactive visualizations and real-time model building, making ML concepts easy to grasp and explainable.',
    contactEmail: '22bds036@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Siddharth R',
        image: '/faculty-siddharth.jfif',
        linkedin: 'https://www.linkedin.com/in/siddharth-r-85168678',
        email: 'siddharth_r@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Madhan S',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/madhan-s17',
        email: '22bds036@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Madhan S',
        image: '',
        linkedin: 'https://www.linkedin.com/in/madhan-s17',
        email: '22bds036@iiitdwd.ac.in',
      },
      {
        name: 'H Shri Harsha',
        image: '',
        email: '22bcs044@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 9,
    name: 'BookMyTurf',
    sector: 'COMMERCE TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['OTHER'],
    logo: '/startups/logo/bookmyturf.png',
    website: '',
    onePager: '',
    brief:
      'BookMyTurf is a one-stop platform that simplifies sports venue bookings and game management for players and hosts. It enables instant booking, secure payments, and player matching for football, cricket, basketball, and volleyball. Venue owners can manage listings and boost revenue through a user-friendly dashboard.',
    contactEmail: '22bds056@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Sandesh Phalke',
        image: '/faculty-sandesh.jfif',
        linkedin: 'https://www.linkedin.com/in/sandesh-phalke-ph-d-63658b137',
        email: 's.phalke@iiitdwd.ac.in',
      },
      {
        name: 'Dr. Sunilkumar P. V.',
        image: '/faculty-sunilkumar.jfif',
        linkedin: 'https://www.linkedin.com/in/pvskumar',
        email: 'sunilkumar.pv@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Suhaas S',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/suhaas-s-ai',
        email: '22bds056@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Suhaas S',
        image: '',
        linkedin: 'https://www.linkedin.com/in/suhaas-s-ai',
        email: '22bds056@iiitdwd.ac.in',
      },
      {
        name: 'Vansh Lal Tolani',
        image: '',
        linkedin: 'https://www.linkedin.com/in/vansh-lal-tolani-557368269',
        email: '22bds061@iiitdwd.ac.in',
      },
      {
        name: 'Dr. Sandesh Phalke',
        image: '/faculty-sandesh.jfif',
        linkedin: 'https://www.linkedin.com/in/sandesh-phalke-ph-d-63658b137',
        email: 's.phalke@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 10,
    name: 'V-Gyan',
    sector: 'ED TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['EDTECH'],
    logo: '/startups/logo/VGyan.png',
    website: '',
    onePager: '',
    brief:
      'V-Gyan is an AI-powered, multi-modal intelligent tutoring system designed to enhance science learning for Kannada-medium high school students. Using stylus-enabled touch screens, it offers an interactive classroom-like experience with real-time feedback, adaptive assessments, and targeted support.',
    contactEmail: 'jyoti.24phdcs08@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Prof. S. R. Mahadeva Prasanna',
        image: '/board-prasanna.jfif',
        linkedin: 'https://www.linkedin.com/in/prof-mahadeva-prasanna-1b238b1a4',
        email: 'prasanna@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Jyoti Gadad',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/jyoti-gadad-613940101',
        email: 'jyoti.24phdcs08@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Jyoti Gadad',
        image: '',
        linkedin: 'https://www.linkedin.com/in/jyoti-gadad-613940101',
        email: 'jyoti.24phdcs08@iiitdwd.ac.in',
      },
      {
        name: 'Shruti B. S.',
        image: '',
        email: 'shruthi.24mtrec01@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 11,
    name: 'Deep Traits',
    sector: 'PEOPLE TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['OTHER'],
    logo: '/startups/logo/deep_traits.PNG',
    website: '',
    onePager: '',
    brief:
      'Deep Traits is an AI-powered personality analysis platform that helps recruiters make unbiased, data-driven hiring decisions by assessing candidates through voice, facial expressions, gestures, and posture. Aligned with models like MBTI and Big 5, it improves talent fit and retention.',
    contactEmail: 'shraddha.22phdec02@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Chinmayananda A.',
        image: '',
        linkedin: 'https://www.linkedin.com/in/chinmayananda-a-941b06307',
        email: 'chinmay@iiitdwd.ac.in',
      },
      {
        name: 'Dr. Nataraj K. S.',
        image: '/faculty-nataraj.jfif',
        linkedin: 'https://www.linkedin.com/in/nataraj-k-s-2a501323',
        email: 'nataraj@iiitdwd.ac.in',
      },
      {
        name: 'Dr. Manjunath Vanahalli',
        image: '/faculty-manjunath.jfif',
        linkedin: 'https://www.linkedin.com/in/manjunath-vanahalli-4b24ab69',
        email: 'manjunathkv@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Shraddha G. Revankar',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/shraddha-revankar-a83398a7',
        email: 'shraddha.22phdec02@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Shraddha G. Revankar',
        image: '',
        linkedin: 'https://www.linkedin.com/in/shraddha-revankar-a83398a7',
        email: 'shraddha.22phdec02@iiitdwd.ac.in',
      },
      {
        name: 'Dr. Chinmayananda A.',
        image: '',
        linkedin: 'https://www.linkedin.com/in/chinmayananda-a-941b06307',
        email: 'chinmay@iiitdwd.ac.in',
      },
      {
        name: 'Dr. Nataraj K. S.',
        image: '/faculty-nataraj.jfif',
        linkedin: 'https://www.linkedin.com/in/nataraj-k-s-2a501323',
        email: 'nataraj@iiitdwd.ac.in',
      },
      {
        name: 'Dr. Manjunath Vanahalli',
        image: '/faculty-manjunath.jfif',
        linkedin: 'https://www.linkedin.com/in/manjunath-vanahalli-4b24ab69',
        email: 'manjunathkv@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 12,
    name: 'Kisan Voice',
    sector: 'AGRI TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['OTHER'],
    logo: '/startups/logo/Kisan_Voice.png',
    website: '',
    onePager: '',
    brief:
      'Kisan Voice is a generative AI-powered agricultural services platform for farmers. It uses a voice chatbot to deliver personalized, reliable advice in local languages and supports multimodal data processing, helping farmers access localized, timely agricultural information for better productivity and sustainable practices.',
    contactEmail: 'prashantb@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Prakash Pawar',
        image: '/faculty-prakash.jfif',
        linkedin: 'https://www.linkedin.com/in/dr-prakash-pawar-78224356',
        email: 'Prakashpawar@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Prashant Bannulmath',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/prashant-q-2b8283137',
        email: 'prashantb@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Prashant Bannulmath',
        image: '',
        linkedin: 'https://www.linkedin.com/in/prashant-q-2b8283137',
        email: 'prashantb@iiitdwd.ac.in',
      },
      {
        name: 'Swapnil Sontakke',
        image: '',
        linkedin: 'https://www.linkedin.com/in/sontakke-swapnil26',
        email: 'swapnil.sontakke@iiitdwd.ac.in',
      },
      {
        name: 'Shaik Zuhair Hasan',
        image: '',
        linkedin: 'https://www.linkedin.com/in/zuhashaik',
        email: '21bds060@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 13,
    name: 'Removation',
    sector: 'DESIGN TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['OTHER'],
    logo: '/startups/logo/removation.jpeg',
    website: '',
    onePager: '',
    brief:
      'Removation is a centralized online platform that connects homeowners and businesses with verified interior and exterior designers, architects, and decorators. Users can upload home maps, receive expert design suggestions, visualize ideas with 3D and AR tools, and access transparent pricing and curated services.',
    contactEmail: '24bcs086@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Suvadip Hazra',
        image: '/faculty-suvadip.jfif',
        linkedin: 'https://www.linkedin.com/in/dr-suvadip-hazra-60491b67',
        email: 'suvadip@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Nikhil Kumar Sinha',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/nikhil-sinha-920600320',
        email: '24bcs086@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Nikhil Kumar Sinha',
        image: '',
        linkedin: 'https://www.linkedin.com/in/nikhil-sinha-920600320',
        email: '24bcs086@iiitdwd.ac.in',
      },
      {
        name: 'Nirbhay Kumar',
        image: '',
        email: '24bcs089@iiitdwd.ac.in',
      },
      {
        name: 'Nitish Kumar',
        image: '',
        email: '24bcs093@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 14,
    name: 'SmartNest',
    sector: 'DEEP TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['DEEP_TECH'],
    logo: '/startups/logo/Smart Nest.png',
    website: '',
    onePager: '',
    brief:
      'SmartNest is an AI-powered, on-device file management system designed for digital professionals who handle large volumes of files. It learns user behavior to intelligently organize, index, and prioritize documents, offering personalized categorization, smart search, and cleanup suggestions while preserving privacy and offline functionality.',
    contactEmail: 'sunil.saumya@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Sunil Saumya',
        image: '/faculty-sunil.jfif',
        linkedin: 'https://www.linkedin.com/in/sunil-saumya-158856b1',
        email: 'sunil.saumya@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Dr. Sunil Saumya',
        image: '/faculty-sunil.jfif',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/sunil-saumya-158856b1',
        email: 'sunil.saumya@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Dr. Sunil Saumya',
        image: '/faculty-sunil.jfif',
        linkedin: 'https://www.linkedin.com/in/sunil-saumya-158856b1',
        email: 'sunil.saumya@iiitdwd.ac.in',
      },
      {
        name: 'Shlok Jha',
        image: '',
        email: 'shlokjha.3@gmail.com',
      },
    ],
  },
  {
    id: 15,
    name: 'Sparkle Studio',
    sector: 'DESIGN TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['OTHER'],
    logo: '/startups/logo/Sparkle Studio.jpeg',
    website: '',
    onePager: '',
    brief:
      'Sparkle Studio is an AR-powered platform that transforms online jewelry shopping with realistic virtual try-ons and easy customization. It empowers customers to see how pieces look in real time, personalize designs to match their style, and shop confidently while helping brands reduce returns and boost sales.',
    contactEmail: '24bcs104@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Girish G. N.',
        image: '/faculty-girish.jfif',
        linkedin: 'https://www.linkedin.com/in/girishgn28',
        email: 'girish@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Mithil Poddaturi',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/mithil-poddaturi-1491a232a',
        email: '24bcs104@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Mithil Poddaturi',
        image: '',
        linkedin: 'https://www.linkedin.com/in/mithil-poddaturi-1491a232a',
        email: '24bcs104@iiitdwd.ac.in',
      },
      {
        name: 'Kothapalli Tharun',
        image: '',
        linkedin: 'https://www.linkedin.com/in/kothapalli-tharun-490967366',
        email: '24bds032@iiitdwd.ac.in',
      },
      {
        name: 'Neeruganti Jeevan Sai',
        image: '',
        linkedin: 'https://www.linkedin.com/in/neeruganti-jeevan-sai-85907a336',
        email: '24bds046@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 16,
    name: 'Cipherion',
    sector: 'CYBERSECURITY',
    statuses: ['INCUBATED', 'FUNDED'],
    domains: ['OTHER'],
    logo: '/startups/logo/cipherion.png',
    website: '',
    onePager: '',
    brief:
      'Cipherion is a next-generation Encryption-as-a-Service platform delivering complete data security from application-layer encryption to compliance automation. It includes zero-knowledge encryption, tokenization, dynamic data masking, AI-driven threat detection, and post-quantum security for regulated industries such as fintech, healthcare, government, and SaaS.',
    contactEmail: '',
    techFacultyMentors: [
      {
        name: 'Dr. Girish Revadigar',
        image: '/faculty-girish-revadigar.jpg',
        linkedin: 'https://www.linkedin.com/in/girish-revadigar-phd-55a33b28',
      },
    ],
    founders: [
      {
        name: 'Kunaal Shindagi',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/kunaal-shindagi-759bb625b',
      },
      {
        name: 'Pooja Ekbote',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/poojaekbote11',
      },
      {
        name: 'Nagaraj Bhandare',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/nagaraj-bhandare-b4145b25a',
      },
    ],
    teamMembers: [],
  },
  {
    id: 17,
    name: 'NEXR Technology Private Limited',
    sector: 'HEALTH TECH',
    statuses: ['INCUBATED', 'FUNDED'],
    domains: ['HEALTH_TECH'],
    logo: '/startups/logo/NeXR.jpeg',
    website: '',
    onePager: '',
    brief:
      'NEXR is a technology-driven health startup building a VR care platform for mental health professionals. It blends immersive VR experiences with biosensors and a phygital engagement model to deliver mental health services and improve digital therapeutic care.',
    contactEmail: 'vinay.oswald@gmail.com',
    techFacultyMentors: [
      {
        name: 'Dr. Sunil Saumya',
        image: '/faculty-sunil.jfif',
        linkedin: 'https://www.linkedin.com/in/sunil-saumya-158856b1',
      },
    ],
    founders: [
      {
        name: 'Vinay Kumar',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/vinay-kumar-a-25534839',
        email: 'vinay.oswald@gmail.com',
      },
      {
        name: 'Shyam Sundar',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/shyam-sundar-9881671b',
        email: 'yadavshyam686@gmail.com',
      },
    ],
    teamMembers: [],
  },
  {
    id: 18,
    name: 'Neuraforesight Private Limited',
    sector: 'HEALTH TECH',
    statuses: ['INCUBATED', 'FUNDED'],
    domains: ['HEALTH_TECH'],
    logo: '/startups/logo/Neuraforesight.jpeg',
    website: '',
    onePager: '',
    brief:
      'Neuraforesight Private Limited is a TechBio startup transforming how pharmaceutical and biopharmaceutical companies make critical decisions. It develops intelligent, modular AI tools for literature analysis, patent evaluation, portfolio strategy, and global product planning, enabling pharma teams to turn complex data into actionable foresight.',
    contactEmail: 'sachin.marihal@saspinjara.com',
    techFacultyMentors: [
      {
        name: 'Dr. Manjunath Vanahalli',
        image: '/faculty-manjunath.jfif',
        linkedin: 'https://www.linkedin.com/in/manjunath-vanahalli-4b24ab69',
      },
    ],
    founders: [
      {
        name: 'Sachin Marihal',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/sachin-marihal-bab63917',
        email: 'sachin.marihal@saspinjara.com',
      },
      {
        name: 'Aravind Puttakkalavar',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/aravind-puttakkalavar-60899514',
        email: 'aravind.p@saspinjara.com',
      },
      {
        name: 'Anil Kumar Ranadev',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/anilkumar-ranadev-156b2115',
        email: 'anil_ranadev@saspinjara.com',
      },
    ],
    teamMembers: [],
  },
  {
    id: 19,
    name: 'SphuraNex',
    sector: 'HEALTH TECH',
    statuses: ['INCUBATED'],
    domains: ['HEALTH_TECH'],
    logo: '/startups/logo/sphuranex.jpeg',
    website: '',
    onePager: '',
    brief:
      'SphuraNex is transforming emergency care with a compact, affordable automatic CPR device that delivers consistent, life-saving chest compressions anytime, anywhere. Designed for trained and untrained users alike, it uses smart sensors, adaptive compression, and voice instructions in local languages.',
    contactEmail: '23bec035@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Nataraj K. S.',
        image: '/faculty-nataraj.jfif',
        linkedin: 'https://www.linkedin.com/in/nataraj-k-s-2a501323',
        email: 'nataraj@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Om Mishra',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/om-mishra-1b1704294',
        email: '23bec035@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Om Mishra',
        image: '',
        linkedin: 'https://www.linkedin.com/in/om-mishra-1b1704294',
        email: '23bec035@iiitdwd.ac.in',
      },
      {
        name: 'Dr. Nataraj K. S.',
        image: '/faculty-nataraj.jfif',
        linkedin: 'https://www.linkedin.com/in/nataraj-k-s-2a501323',
        email: 'nataraj@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 20,
    name: 'Step-In',
    sector: 'DEEP TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['DEEP_TECH'],
    logo: '/startups/logo/Step-In.jpg',
    website: '',
    onePager: '',
    brief:
      'Step-In is a smart indoor navigation system designed to simplify movement within large spaces like campuses, hospitals, and malls. It helps users locate classrooms, offices, restrooms, and exits through real-time updates, augmented reality features, and 3D building models.',
    contactEmail: '24bcs150@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Shirshendu Layek',
        image: '/faculty-shirshendu.jfif',
        linkedin: 'https://www.linkedin.com/in/dr-shirshendu-layek-68151076',
        email: 'shirshendu@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Swetha S.',
        image: '',
        role: 'Founder',
        email: '24bcs150@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Swetha S.',
        image: '',
        email: '24bcs150@iiitdwd.ac.in',
      },
      {
        name: 'M. Praneeth',
        image: '',
        linkedin: 'https://www.linkedin.com/in/m-praneeth-9201002b0',
        email: '24bcs064@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 21,
    name: 'MediRaksha',
    sector: 'HEALTH TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['HEALTH_TECH'],
    logo: '/startups/logo/MediRaksha.png',
    website: '',
    onePager: '',
    brief:
      'MediRaksha is an AI-driven healthcare solution that integrates digitized medical records, real-time hospital tracking, and AI-assisted diagnostics to ensure seamless healthcare support anytime, anywhere. It is designed to improve healthcare accessibility and provide instant access to health records during emergencies.',
    contactEmail: '24bcs025@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Deepak K. T.',
        image: '/board-deepak.jfif',
        linkedin: 'https://www.linkedin.com/in/deepak-k-t-92270a9',
        email: 'deepak@iiitdwd.ac.in',
      },
      {
        name: 'Preetham Umarani',
        image: '/technology-preetham.jfif',
        email: '',
      },
    ],
    founders: [
      {
        name: 'Ayush Kumar Pal',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/ayush-kumar-pal-067172326',
        email: '24bcs025@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Ayush Kumar Pal',
        image: '',
        linkedin: 'https://www.linkedin.com/in/ayush-kumar-pal-067172326',
        email: '24bcs025@iiitdwd.ac.in',
      },
      {
        name: 'Abhijeet Nagar',
        image: '',
        linkedin: 'https://www.linkedin.com/in/abhijeet-nagar-a44007308',
        email: '24bcs002@iiitdwd.ac.in',
      },
      {
        name: 'Avi Arora',
        image: '',
        email: '24bcs023@iiitdwd.ac.in',
      },
      {
        name: 'Saswath Chowta',
        image: '',
        linkedin: 'https://www.linkedin.com/in/saswath-chowta-19bb55320',
        email: '24bcs031@iiitdwd.ac.in',
      },
    ],
  },
  {
    id: 22,
    name: 'VayuCharge',
    sector: 'DEEP TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['DEEP_TECH'],
    logo: '/startups/logo/Vayucharge.jpeg',
    website: '',
    onePager: '',
    brief:
      'VayuCharge is revolutionizing energy delivery with advanced microwave power transmission technology, enabling efficient wireless charging across long distances. Designed to eliminate dependency on wires and bulky batteries, it supports safer, scalable, and sustainable energy delivery for IoT devices, EVs, and remote systems.',
    contactEmail: 'rajeshk@iiitdwd.ac.in',
    techFacultyMentors: [],
    founders: [
      {
        name: 'Dr. Rajesh Kumar',
        image: '/faculty-rajesh.jfif',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/dr-rajesh-kumar-2417ab11b',
        email: 'rajeshk@iiitdwd.ac.in',
      },
    ],
    teamMembers: [],
  },
  {
    id: 24,
    name: 'Jnana Setu',
    sector: 'ED TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['EDTECH'],
    logo: '/startups/logo/Jnanasetu.png',
    website: '',
    onePager: '',
    brief:
      'Jnana Setu is an intelligent career readiness platform that bridges the gap between academic learning and industry needs. It offers students personalized career roadmaps, curated resources, and skill assessments, while institutions and corporates gain access to a more skilled and better-prepared talent pool.',
    contactEmail: '22bcs126@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Prof. S. R. Mahadeva Prasanna',
        image: '/board-prasanna.jfif',
        linkedin: 'https://www.linkedin.com/in/prof-mahadeva-prasanna-1b238b1a4',
        email: 'prasanna@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Suchit Artal',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/suchit-artal',
        email: '22bcs126@iiitdwd.ac.in',
      },
      {
        name: 'Samuel Naik',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/samuel-naik-0b099924a',
        email: '22bcs108@iiitdwd.ac.in',
      },
      {
        name: 'Bhakti S. N.',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/bhaktisn11',
        email: '22bcs104@iiitdwd.ac.in',
      },
    ],
    teamMembers: [
      {
        name: 'Suchit Artal',
        image: '',
        linkedin: 'https://www.linkedin.com/in/suchit-artal',
      },
      {
        name: 'Samuel Naik',
        image: '',
        linkedin: 'https://www.linkedin.com/in/samuel-naik-0b099924a',
      },
      {
        name: 'Bhakti S. N.',
        image: '',
        linkedin: 'https://www.linkedin.com/in/bhaktisn11',
      },
      {
        name: 'Rahul Trimukhe',
        image: '',
      },
    ],
  },
  {
    id: 26,
    name: 'CheTechs',
    sector: 'AUTO TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['AUTO_TECH'],
    logo: '/startups/logo/CheTechs.jpeg',
    website: '',
    onePager: '',
    brief:
      'CheTechs builds driver safety systems using alcohol monitoring sensors and driver behaviour monitoring. The system helps ensure driver and vehicle safety by bringing the vehicle to a gradual halt when alcohol is detected.',
    contactEmail: '25bec032@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Muthusankar Eswaran',
        image: '',
        linkedin: 'https://www.linkedin.com/in/muthusankar-eswaran-bb794b23',
        email: 'muthusankar.eswaran@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Khushal Joshi',
        image: 'startups/people/chetechs/khushal.pdf',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/khushal-joshi-81488538a',
        email: '25bec032@iiitdwd.ac.in',
      },
      {
        name: 'Pulkit Pokhriyal',
        image: 'startups/people/chetechs/pulkit.pdf',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/pulkit-pokhriyal-b62868401',
        email: '25bec053@iiitdwd.ac.in',
      },
    ],
    teamMembers: [],
  },
  {
    id: 28,
    name: 'Acumen Intelligence',
    sector: 'AI / SAAS',
    statuses: ['PRE_INCUBATED'],
    domains: ['AI_SAAS'],
    logo: '/startups/logo/Acumen.png',
    website: '',
    onePager: '',
    brief:
      'Acumen Intelligence is developing a SaaS platform that empowers MSMEs to analyse customer feedback and generate data-driven recommendations to enhance service quality.',
    contactEmail: '25bcs158@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Deepak K. T.',
        image: '/board-deepak.jfif',
        linkedin: 'https://www.linkedin.com/in/deepak-k-t-92270a9',
        email: 'deepak@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Satvik M. Patil',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/satvik-patil-830a0a372',
        email: '25bcs158@iiitdwd.ac.in',
      },
      {
        name: 'Shaurya Mittal',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/shaurya-mittal-b61283312',
        email: '25bcs161@iiitdwd.ac.in',
      },
    ],
    teamMembers: [],
  },
  {
    id: 29,
    name: 'Sleepy1',
    sector: 'TRAVEL TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['TRAVEL_TECH'],
    logo: '/startups/logo/Sleepy1.jpeg',
    website: '',
    onePager: '',
    brief:
      'Sleepy1 delivers smart, private sleep and nap pods in high-traffic public spaces like airports, offering comfortable resting solutions through a scalable session-based pricing model.',
    contactEmail: '25bda118@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Prakash Pawar',
        image: '/faculty-prakash.jfif',
        linkedin: 'https://www.linkedin.com/in/dr-prakash-pawar-78224356',
        email: 'prakashpawar@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Sukruth H. S.',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/sukruth-h-s-175370380',
        email: '25bda118@iiitdwd.ac.in',
      },
      {
        name: 'V. V. Rupesh Sai Sundhar',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/rupesh-sai-sundhar-v-v-924b57363',
        email: '25bda124@iiitdwd.ac.in',
      },
      {
        name: 'Bandi Thanish Kumar',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/thanish-kumar-ba7464380',
        email: '25bec012@iiitdwd.ac.in',
      },
    ],
    teamMembers: [],
  },
  {
    id: 30,
    name: 'Yntra Sparks',
    sector: 'ED TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['EDTECH'],
    logo: '/startups/logo/Yntra Sparks.jpeg',
    website: '',
    onePager: '',
    brief:
      'Yntra Sparks designs hands-on STEM kits for middle and secondary school students, replacing rote learning with physical understanding through app-supported kits built for Tier 2 and Tier 3 Indian homes.',
    contactEmail: '25bda126@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Suvadip Hazra',
        image: '/faculty-suvadip.jfif',
        linkedin: 'https://www.linkedin.com/in/dr-suvadip-hazra-60491b67',
        email: 'suvadip@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Vikas Lal Singh',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/vikas-singh-0b9b34381',
        email: '25bda126@iiitdwd.ac.in',
      },
      {
        name: 'Dhanashri Udhavrao Bende',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/dhanashri-bende-6a30b8382',
        email: '25bda036@iiitdwd.ac.in',
      },
    ],
    teamMembers: [],
  },
  {
    id: 31,
    name: 'Gigzy',
    sector: 'PLATFORM TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['PLATFORM_TECH'],
    logo: '/startups/logo/GIGZY.png',
    website: '',
    onePager: '',
    brief:
      'Gigzy is a hyperlocal platform connecting people who need quick, short-term help with individuals offering flexible services, creating a trusted ecosystem for micro-tasks with verified users and structured support.',
    contactEmail: '23bcs116@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Sandesh Phalke',
        image: '/faculty-sandesh.jfif',
        linkedin: 'https://www.linkedin.com/in/sandesh-phalke-ph-d-63658b137',
        email: 's.phalke@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Saisha Suresh Bore',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/saisha-suresh-bore-47544328a',
        email: '23bcs116@iiitdwd.ac.in',
      },
      {
        name: 'Palak Gupta',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/palak-gupta-68043b284',
        email: '23bds042@iiitdwd.ac.in',
      },
      {
        name: 'Hammad Malik',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/hammad-malik',
        email: '23bcs052@iiitdwd.ac.in',
      },
      {
        name: 'Simone Rodrigues',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/simonerodriguess',
        email: '23bcs111@iiitdwd.ac.in',
      },
    ],
    teamMembers: [],
  },
  {
    id: 32,
    name: 'PetalPath',
    sector: 'ED TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['EDTECH'],
    logo: '/startups/logo/PetalPath.jpeg',
    website: '',
    onePager: '',
    brief:
      'PetalPath is an AI-powered early learning platform that delivers structured 10–20 minute sessions combining interactive videos and activities for children aged 2–6, transforming passive screen time into adaptive learning experiences.',
    contactEmail: '25bda086@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Sandesh Phalke',
        image: '/faculty-sandesh.jfif',
        linkedin: 'https://www.linkedin.com/in/sandesh-phalke-ph-d-63658b137',
        email: 's.phalke@iiitdwd.ac.in',
      },
      {
        name: 'Dr. Siddharth R',
        image: '/faculty-siddharth.jfif',
        linkedin: 'https://www.linkedin.com/in/siddharth-r-85168678',
        email: 'siddharth_r@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Pratham Mohadikar',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/pratham-mohadikar-75061a276',
        email: '25bda086@iiitdwd.ac.in',
      },
      {
        name: 'Apoorva Jadhav',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/apoorva-jadhav-57ba12370',
        email: '25bcs018@iiitdwd.ac.in',
      },
    ],
    teamMembers: [],
  },
  {
    id: 33,
    name: 'Fuelwise',
    sector: 'LOGISTICS TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['OTHER'],
    logo: '/startups/logo/Fuelwise.jpeg',
    website: '',
    onePager: '',
    brief:
      'Fuelwise is route-based fuel cost optimisation software for B2B logistics companies, helping them identify where along a route they should refuel to spend the least on fuel.',
    contactEmail: '25bda021@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Pramod Hanmantrao Yelmewad',
        image: '',
        email: 'pramodyelmewad@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Ayush Singh',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/ayush-singh-3b50b1382',
        email: '25bda021@iiitdwd.ac.in',
      },
      {
        name: 'Ganesh Shamrao Gore',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/ganesh-gore-226564379',
        email: '25bcs047@iiitdwd.ac.in',
      },
      {
        name: 'Aditya Rathaur',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/aditya-rathaur-91a12537b',
        email: '25bda006@iiitdwd.ac.in',
      },
      {
        name: 'Nilesh Dharmendra Mahajan',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/nilesh-mahajan-62b7ab369',
        email: '25bcs105@iiitdwd.ac.in',
      },
    ],
    teamMembers: [],
  },
  {
    id: 34,
    name: 'Rescrapx',
    sector: 'AUTO TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['AUTO_TECH'],
    logo: '/startups/logo/Rescrapx.png',
    website: '',
    onePager: '',
    brief:
      'Rescrapx is building a safe and transparent platform for car scrapping, helping users scrap their vehicles through a more reliable and structured process.',
    contactEmail: '25bda112@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Manjunath Vanahalli',
        image: '/faculty-manjunath.jfif',
        linkedin: 'https://www.linkedin.com/in/manjunath-vanahalli-4b24ab69',
        email: 'manjunathkv@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Shubham Mavi',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/shubham-mavi-051901381',
        email: '25bda112@iiitdwd.ac.in',
      },
      {
        name: 'Anil Gurjar',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/anil-gurjar-4b0857326',
        email: '24bds004@iiitdwd.ac.in',
      },
    ],
    teamMembers: [],
  },
  {
    id: 35,
    name: 'AUKAAT',
    sector: 'FINTECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['OTHER'],
    logo: '/startups/logo/Aukaat.jpeg',
    brief:
      'AUKAAT is a Gen-Z focused fintech app that goes beyond tracking expenses by actively changing spending behavior.',
    contactEmail: '25bcs044@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Sunil Kumar P V',
        email: 'sunilkumar.pv@iiitdwd.ac.in',
        linkedin: 'https://linkedin.com/in/pvskumar',
      },
    ],
    founders: [
      {
        name: 'Divyansh Mehndiratta',
        email: '25bcs044@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/divyansh-mehndiratta-802b68391',
      },
      {
        name: 'Sadegaonkar Pranjal Girish',
        email: '25bda085@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/pranu-s-996b06406',
      },
      {
        name: 'Anubhav Tiwari',
        email: '25bda013@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/anubhav-tiwari-9b7366380',
      },
    ],
    teamMembers: [],
  },

  {
    id: 37,
    name: 'ManoSetu AI',
    sector: 'AI / MENTAL HEALTH',
    statuses: ['PRE_INCUBATED'],
    domains: ['AI_SAAS', 'HEALTH_TECH'],
    logo: '/startups/logo/Manosetu.png',
    brief: 'Bridging modern AI with ancient wisdom for mental health well-being.',
    contactEmail: 'sunil.saumya@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Sunil Saumya',
        email: 'sunil.saumya@iiitdwd.ac.in',
        linkedin: 'https://linkedin.com/in/sunil-saumya-158856b1',
      },
    ],
    founders: [],
    teamMembers: [],
  },

  {
    id: 38,
    name: 'Aitric',
    sector: 'IOT / SMART ENERGY',
    statuses: ['PRE_INCUBATED'],
    domains: ['IOT_SMART_ENERGY'],
    logo: '/startups/logo/Aitric.jpeg',
    brief:
      'AITRIC is an AI-powered smart socket with real-time energy monitoring and protection features.',
    contactEmail: '25bcs069@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Chinmayananda A',
        email: 'chinmay@iiitdwd.ac.in',
        linkedin: 'https://linkedin.com/in/chinmayananda-a-941b06307',
      },
    ],
    founders: [
      {
        name: 'Vedant Pramod Karule',
        email: '25bcs069@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/vedantkarule',
      },
      {
        name: 'Nilabh Ravi Jalan',
        email: '25bcs104@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/nilabh-jalan-44a478383',
      },
      {
        name: 'Kaliki Bhuvanesh',
        email: '25bcs062@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/kaliki-bhuvanesh-132314384',
      },
      {
        name: 'Shreya S Sheri',
        email: '25bcs165@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/shreya-s-sheri-044ba8379',
      },
      {
        name: 'Harshita Prasad',
        email: '25bcs050@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/harshita-prasad-178016261',
      },
      {
        name: 'Ria Ravindra Pednekar',
        email: '25bcs137@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/ria-pednekar-67ab28381',
      },
    ],
    teamMembers: [],
  },

  {
    id: 39,
    name: 'HostelSync',
    sector: 'HOSTEL MANAGEMENT',
    statuses: ['PRE_INCUBATED'],
    domains: ['OTHER'],
    logo: '/startups/logo/hostelsync.png',
    brief:
      'HostelSync is a smart hostel management system that digitizes complaints and cleaning verification.',
    contactEmail: '25bcs151@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Rajesh NS',
        email: 'rajesh.ns29@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Sameer Bajaj',
        email: '25bcs151@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/sameer-bajaj-935663274',
      },
      {
        name: 'Swaroop Suhas Khandait',
        email: '25bcs074@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/swaroop-khandait-0ba74b391',
      },
    ],
    teamMembers: [],
  },

  {
    id: 40,
    name: 'Benzene',
    sector: 'DECENTRALIZED COMPUTING',
    statuses: ['PRE_INCUBATED'],
    domains: ['OTHER'],
    logo: '/startups/logo/Benzene.jpeg',
    brief: 'Benzene enables decentralized GPU compute sharing for AI workloads and rendering.',
    contactEmail: '25bcs199@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Swagatika Sahoo',
        email: 'swagatika@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Vivek Sundaray',
        email: '25bcs199@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/vivek-sundaray-0b68b0273',
      },
      {
        name: 'Rohit Milind Undale',
        email: '25bcs143@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/rohit-m-undale-803572330',
      },
      {
        name: 'Rishi Singh',
        email: '25bcs140@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/rishi-singh-901037407',
      },
      {
        name: 'Soham Chatterjee',
        email: '25bcs171@iiitdwd.ac.in',
      },
    ],
    teamMembers: [],
  },

  {
    id: 41,
    name: 'Mentiq',
    sector: 'AI / CAREER ADVISORY',
    statuses: ['PRE_INCUBATED'],
    domains: ['AI_SAAS'],
    logo: '/startups/logo/menti_q.jpg',
    brief: 'Mentiq is an AI-powered advisory platform for career and financial decision-making.',
    contactEmail: '23bds056@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Chinmayananda Sharma K',
        email: 'chinmay@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/chinmayananda-a-941b06307',
      },
    ],
    founders: [
      {
        name: 'S. Manoj Kumar',
        email: '23bds056@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/manoj-kumar-siripalli-678170341',
      },
      {
        name: 'B. Kula Deepthi',
        email: '23bds013@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/kula-deepthi-b332782b3',
      },
      {
        name: 'Gurudatta Yash Birje',
        email: '23bds070@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/yash-birje-4149352b7',
      },
    ],
    teamMembers: [],
  },

  {
    id: 43,
    name: 'MotionIQ',
    sector: 'SPORTS TECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['OTHER'],
    logo: '/startups/logo/MotionIQ.jpg',
    brief:
      'MotionIQ uses wearable sensors and AI-driven motion analysis for athlete performance tracking.',
    contactEmail: '25bcs139@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Suvadip Hazra',
        email: 'suvadip@iiitdwd.ac.in',
        linkedin: 'https://linkedin.com/in/dr-suvadip-hazra-60491b67',
      },
    ],
    founders: [
      {
        name: 'Rishabh Shukla',
        email: '25bcs139@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/rishabh-shukla-992945387',
      },
      {
        name: 'Aryan Khodke',
        email: '25bcs022@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/aryan-khodke-a109a0282',
      },
    ],
    teamMembers: [],
  },
  {
    id: 44,
    name: 'Trividhi Labs Pvt Ltd',
    sector: 'DEEP TECH',
    statuses: ['INCUBATED'],
    domains: ['DEEP_TECH'],
    logo: '/startups/logo/Trividhi.png',
    brief:
      'Trividhi Labs focuses on research-driven innovation in emerging technologies, developing intelligent solutions across AI, robotics, embedded systems, and advanced engineering domains.',
    contactEmail: 'contact@trividhilabs.com',
    techFacultyMentors: [
      {
        name: 'Dr. Girish Revadigar',
        image: '/faculty-girish-revadigar.jpg',
        linkedin: 'https://www.linkedin.com/in/girish-revadigar-phd-55a33b28',
      },
    ],
    founders: [
      {
        name: 'Dr. Chitra Javali',
        image: '',
        role: 'Founder',
        linkedin: 'https://www.linkedin.com/in/chitra-javali-phd-785ba34b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        email: 'chitra.javali@trividhilabs.com',
      },
      {
        name: 'Dr. Girish Revadigar',
        image: '/faculty-girish-revadigar.jpg',
        role: 'Founder',
        linkedin: 'https://linkedin.com/in/girish-revadigar-phd-55a33b28',
        email: 'girishrevadigar@iiitdwd.ac.in',
      },
    ],
    teamMembers: [],
  },
  {
    id: 45,
    name: 'Exobios Private Limited',
    sector: 'HEALTH TECH',
    statuses: ['INCUBATED'],
    domains: ['HEALTH_TECH'],
    logo: '/startups/logo/Exobios.jpeg',
    website: '',
    onePager: '',
    brief:
      'Exobios Private Limited is a health technology startup developing AI-enabled digital healthcare solutions that assist clinicians with patient assessment, monitoring, and intelligent decision support.',
    contactEmail: 'mca.exobios@gmail.com',
    techFacultyMentors: [
      {
        name: 'Dr. Manjunath Vanahalli',
        image: '/faculty-manjunath.jfif',
        linkedin: 'https://www.linkedin.com/in/manjunath-vanahalli-4b24ab69',
        email: 'manjunathkv@iiitdwd.ac.in',
      },
    ],
    founders: [
      {
        name: 'Ashwini Hegadekatti',
        image: '',
        role: 'Co-Founder',
        email: 'ashuhegde91@gmail.com',
      },
      {
        name: 'Nanjunda Swamy Geetha',
        image: '',
        role: 'Co-Founder',
        email: 'geetha.spacebios@gmail.com',
      },
    ],
    teamMembers: [],
  },
  {
    id: 46,
    name: 'ANUTHANTRA PRIVATE LIMITED',
    sector: 'HEALTH TECH',
    statuses: ['INCUBATED'],
    domains: ['HEALTH_TECH'],
    logo: '/startups/logo/Anuthantra.jpeg',
    website: '',
    onePager: '',
    brief: '',
    contactEmail: 'vraghav1240nm@gmail.com',
    techFacultyMentors: [
      {
        name: 'Dr. Aswath Babu H',
      },
    ],
    founders: [
      {
        name: 'Venkatraman Raghavendra',
        image: '',
        role: 'Co-Founder',
        email: 'vraghav1240nm@gmail.com',
      },
      {
        name: 'Vaithiyashangar Jayakumar',
        image: '',
        role: 'Co-Founder',
        email: 'jayakumarksrit@gmail.com',
      },
      {
        name: 'Sathyaprakas H',
        image: '',
        role: 'Co-Founder',
        email: 'sathyapt02@gmail.com',
      },
      {
        name: 'Jinesh Valpparambil Narayanan Nair',
        image: '',
        role: 'Co-Founder',
        email: 'jinesh.vn@presidencyuniversity.in',
      },
      {
        name: 'Priyadharshini',
        image: '',
        role: 'Co-Founder',
      },
      {
        name: 'Aswath Babu Hanumantha Rayappa',
        image: '',
        role: 'Co-Founder',
        email: 'aswath.babu@gmail.com',
      },
    ],
    teamMembers: [],
  },
  {
    id: 47,
    name: 'TrueEd',
    sector: 'EDTECH',
    statuses: ['PRE_INCUBATED'],
    domains: ['EDTECH'],
    logo: '/startups/logo/TrueEd.jpeg',
    website: '',
    onePager: '',
    brief:
      'TrueEd is an edtech platform that connects students with verified teachers for personalized online, offline, and group-class learning.',
    contactEmail: '25bda097@iiitdwd.ac.in',
    techFacultyMentors: [
      {
        name: 'Dr. Chinmayananda A',
        image: '',
        linkedin: 'https://linkedin.com/in/chinmayananda-a-941b06307',
        email: '',
      },
    ],
    founders: [
      {
        name: 'Rohit Kumar',
        image: '',
        role: 'Team Lead',
        email: '25bda097@iiitdwd.ac.in',
        linkedin:
          'https://www.linkedin.com/in/rohit-kumar-b91937365?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      },
      {
        name: 'Sugyan Singh',
        image: '',
        role: 'Co-Founder',
        email: '24bcs148@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/sugyan-singh/',
      },
      {
        name: 'Hari Prasad L',
        image: '',
        role: 'Co-Founder',
        email: '23bds022@iiitdwd.ac.in',
        linkedin: 'https://www.linkedin.com/in/hariprasadkishan/',
      },
    ],
    teamMembers: [],
  },
  {
    id: 48,
    name: 'Satatham Kritam Innovative Technology Solutions Pvt Ltd',
    sector: 'DEEP TECH',
    statuses: ['INCUBATED'],
    domains: ['DEEP_TECH'],
    logo: '/startups/logo/SatathamKritam.png',
    website: '',
    onePager: '',
    brief:
      'Satatham Kritam Innovative Technology Solutions Pvt. Ltd. (SKITS) is an AI and SaaS-based technology company that develops intelligent digital platforms for research, innovation, intellectual property (IP), and commercialization. The company helps researchers, universities, startups, enterprises, and R&D organizations transform complex scientific, technical, patent, and market data into actionable insights, supporting the complete innovation lifecycle from idea evaluation and IP creation to product strategy, licensing, and commercialization.',
    contactEmail: 'sk@skitstech.com',
    techFacultyMentors: [],
    founders: [
      {
        name: 'S K Murthy',
        image: '',
        role: 'Founder',
        email: 'sk@skitstech.com',
      },
      {
        name: 'Deepa Murthy',
        image: '',
        role: 'Founder',
        email: 'deepa@skitstech.com',
      },
    ],
    teamMembers: [],
  },
  {
    id: 49,
    name: 'Quantum-World Ventures Private Limited',
    sector: 'DEEP TECH / QUANTUM',
    statuses: ['INCUBATED'],
    domains: ['DEEP_TECH'],
    logo: '/startups/logo/QuantumWorldVentures.png',
    website: 'https://www.quantumworld.in',
    onePager: '',
    brief:
      'Quantum World Ventures (QWV) is a Bengaluru-based deep-technology company building indigenous, applied quantum solutions for India. Its flagship programme is QEIS: the Quantum Endoscopic Imaging & Sensing Platform, an AI-enabled, multimodal sensing system for minimally invasive diagnostics. Conventional endoscopy shows only what the eye can see. QEIS adds a quantum and advanced-photonic sensing layer to existing endoscopes, combining spectroscopy and single-photon detection with physics-informed AI reconstruction on GPUs. The aim is to give clinicians objective, quantitative tissue information during the same procedure, synchronised with the live video, without replacing their equipment. The platform is designed in India to be affordable for Tier 2 and Tier 3 hospitals, and follows ISO 13485, ISO 14971, IEC 60601 and IEC 62304 from the outset. Alongside MedTech, QWV runs applied quantum labs in EdTech, FinTech and SecureTech, including quantum-skilling programmes with academic partners.',
    contactEmail: 'ceo@quantumworld.in',
    techFacultyMentors: [],
    founders: [
      {
        name: 'Santosh Talaghatti',
        image: '/startups/people/quantumworld/santosh.jpg',
        role: 'Founder, CEO & Director',
        email: 'ceo@quantumworld.in',
        linkedin: 'https://www.linkedin.com/in/santoshtalghatti',
      },
      {
        name: 'Suraj Hanchinal',
        image: '',
        role: 'Director',
        email: 'director@quantumworld.in',
      },
    ],
    teamMembers: [],
  },
  {
    id: 50,
    name: 'PHYNETIX',
    sector: 'DEEP TECH / SEMICONDUCTOR AI',
    statuses: ['INCUBATED'],
    domains: ['DEEP_TECH', 'AI_SAAS'],
    logo: '/startups/logo/phynetix.jpg',
    website: 'https://phynetix.com',
    onePager: '',
    brief:
      'PHYNETIX is a deep-tech company developing physics-informed AI models and cross-process intelligence for semiconductor manufacturing and advanced packaging. Its technology combines physical laws, simulation and process data to predict thermal and mechanical behaviour, connect insights across manufacturing steps, guide process optimization and accelerate development, with an initial focus on hybrid bonding.',
    contactEmail: 'aswin.pitchiya@phynetix.com',
    techFacultyMentors: [],
    founders: [
      {
        name: 'Aswin Prathap Pitchiya',
        image: '',
        role: 'Founder',
        email: 'aswin.pitchiya@phynetix.com',
      },
      {
        name: 'Karthik Raja',
        image: '',
        role: 'Founder',
        email: 'pkrajamech@gmail.com',
      },
      {
        name: 'Lakshmi',
        image: '',
        role: 'Founder',
        email: 'pkrajamechanical@gmail.com',
      },
    ],
    teamMembers: [],
  },
]
