export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  status: 'LIVE' | 'IN PROGRESS';
  type: 'Website' | 'Web App' | 'Mobile & Web App';
  year: string;
  url?: string;
  accentColor: string;
  bgColor: string;
  image?: string;
  overview: string;
  deliverables: string[];
  stack: string[];
  highlights: string[];
}

export interface CollectionItem {
  slug: string;
  tag: string;
  category: string;
  title: string;
  summary: string;
  body: string[];
}

export interface AboutCard {
  title: string;
  description: string;
  tag: string;
}

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    slug: 'rishabhsahu',
    title: 'Rishabh Sahu',
    subtitle: 'Cinematographer, Editor & VFX Artist portfolio — Mumbai',
    category: 'PORTFOLIO / CINEMA',
    status: 'LIVE',
    type: 'Website',
    year: '2025',
    url: 'https://rishabhsahu.in',
    accentColor: '#1a1410',
    bgColor: '#f3eee8',
    image: '/previews/rishabhsahu.png',
    overview:
      'Designed and built an atmospheric, cinema-grade Angular portfolio for Mumbai-based visual artist, cinematographer, editor, and VFX artist Rishabh Sahu. Anchored by the tagline "Frames that linger — stories that cut," the experience translates a moody dark studio aesthetic into a fast, interactive showcase featuring 44 curated works across 250+ delivered brand campaigns.',
    deliverables: [
      'Editorial Dark-Studio UI/UX',
      'Angular Production Build',
      'Video-Editor Timeline Skills UI',
      'Filterable 44-Item Reel Gallery',
    ],
    stack: ['Angular', 'TypeScript', 'Fraunces / JetBrains Mono', 'SVG Film Grain'],
    highlights: [
      'Custom non-linear editing timeline UI for Skills (V1 Visuals, V2 Post, timecode ruler, and live preview monitor)',
      'Filterable gallery across Cinematography, Editing, VFX, and AI Integrations featuring brands like HDFC PayZapp, IndiGo, Myntra, Pantaloons, Realme, Raymond, and Asian Paints',
      'Fixed numbered navigation (01 Skills – 04 Contact) with live Mumbai IST clock and coordinates (19.0760° N / 72.8777° E)',
    ],
  },
  {
    slug: 'adcutstudios',
    title: 'AdCut Studios',
    subtitle: 'Commercial post-production & filmmaking studio',
    category: 'STUDIO / AD FILMS',
    status: 'LIVE',
    type: 'Website',
    year: '2026',
    url: 'https://adcutstudios.in',
    accentColor: '#2b5164',
    bgColor: '#efeeeb',
    image: '/previews/adcutstudios.png',
    overview:
      'Designed and developed the official website for AdCut Studios — a creative post-production and filmmaking house built around "From the first cut to the final frame." The dark, condensed-type showcase highlights offline/online finishing, color grading, VFX, CGI, and social cutdowns delivered for 30+ global and Indian brands.',
    deliverables: [
      'Glassmorphic Navigation & Studio UI',
      'Angular Frontend Development',
      'Tabbed Portfolio Carousel',
      '30+ Brand Marquee & WhatsApp CTA',
    ],
    stack: ['Angular', 'Bebas Neue / Oswald / Figtree', 'Font Awesome', 'Responsive Video'],
    highlights: [
      'Categorized showcase across Ad Films, Social Content, and Color Grading featuring Hockey India League, Samsung x Prime Video, Mahindra XEV9S, and ONLY x Ananya Pandey',
      'Infinite marquee displaying 30+ clients including Netflix, Prime Video, Samsung, Puma, Adidas, Yash Raj Films, Warner Music Group, Zomato, and Aamir Khan Productions',
      'Direct WhatsApp project inquiry flow paired with availability status for fast client conversions',
    ],
  },
  {
    slug: 'arunchelani',
    title: 'Arun Chelani',
    subtitle: 'Film & ad editor personal showcase',
    category: 'PORTFOLIO / FILM',
    status: 'LIVE',
    type: 'Website',
    year: '2026',
    url: 'https://arunchelani.in',
    accentColor: '#90211d',
    bgColor: '#f2ebde',
    image: '/previews/arunchelani.png',
    overview:
      'Built a sleek, video-led Angular portfolio for film and commercial editor Arun Chelani (founder and lead editor at AdCut Studios). Sharing a cohesive design system with AdCut Studios while carrying a personal editorial voice, it opens with a full-bleed looping reel hero and stacked project rows with instant video previews.',
    deliverables: [
      'Full-Bleed Looping Video Hero',
      'Angular Component Architecture',
      'Stacked Watch-Project Rows',
      'Direct WhatsApp & IMDb Integration',
    ],
    stack: ['Angular', 'HTTP 206 Video Streaming', 'Bebas Neue / Figtree', 'Glassmorphic UI'],
    highlights: [
      'Streaming background hero reel (hero-loop.mp4) paired with warm terracotta-tinted dark editorial styling',
      'Curated commercial credits including Hockey India League (StudioFry), Samsung x Prime Video (Collectiveart), Mahindra XEV9S (456 Studios), BGMI x Techno, Kevin Pietersen x Panchayat, and Kumar Sanu x Amazon Music',
      'Scalable "Load More" portfolio architecture shared across the AdCut Studios ecosystem',
    ],
  },
  {
    slug: 'paraselectriacals',
    title: 'Paras Electricals',
    subtitle: 'Industrial & commercial electrical solutions',
    category: 'ENTERPRISE / COMING SOON',
    status: 'LIVE',
    type: 'Website',
    year: '2026',
    url: 'https://paraselectricals.in',
    accentColor: '#244c20',
    bgColor: '#eef5ed',
    overview:
      'Web presence for Paras Electricals (`paraselectricals.in`). Currently serving a live coming-soon placeholder while the full digital catalog and commercial inquiry experience are being prepared for launch.',
    deliverables: ['Domain Setup', 'Digital Catalog Planning', 'UX Architecture', 'Frontend Launch Prep'],
    stack: ['Web Frontend', 'Responsive Grid', 'SEO', 'Catalog Architecture'],
    highlights: [
      'Placeholder currently live at paraselectricals.in ahead of full site rollout',
      'Planned categorization for industrial and commercial electrical components',
      'Designed around trust-first B2B/retail browsing and streamlined quote requests',
    ],
  },
  {
    slug: 'akpfilms',
    title: 'AKP Films',
    subtitle: 'Film production house & visual storytelling',
    category: 'IN PROGRESS · WEBSITE',
    status: 'IN PROGRESS',
    type: 'Website',
    year: '2026',
    url: 'http://akpfilms.com/',
    accentColor: '#2b5164',
    bgColor: '#efeeeb',
    overview:
      'Currently designing and developing the upcoming website for AKP Films — a cinematic showcase for feature productions, trailers, behind-the-scenes stories, and studio collaborations.',
    deliverables: ['Art Direction', 'Cinematic UI/UX', 'GSAP Motion', 'SSL & Launch Setup'],
    stack: ['Angular', 'GSAP', 'Lenis', 'Responsive Media'],
    highlights: [
      'Full-bleed visual storytelling paired with bold editorial typography',
      'Custom scroll-triggered transitions and interactive filmography index',
      'Currently in active development and domain/SSL deployment prep',
    ],
  },
  {
    slug: 'elevate-sports-lab',
    title: 'Elevate Sports Lab',
    subtitle: 'Athlete performance, training & analytics app',
    category: 'IN PROGRESS · APP',
    status: 'IN PROGRESS',
    type: 'Mobile & Web App',
    year: '2026',
    accentColor: '#90211d',
    bgColor: '#f2ebde',
    overview:
      'Designing and engineering the Elevate Sports Lab application — a performance tracking, session scheduling, and biomechanics analytics platform for athletes and coaches.',
    deliverables: ['Product Design', 'Design System', 'App UI/UX', 'Frontend Engineering'],
    stack: ['Angular / Web App', 'TypeScript', 'Design Tokens', 'Data Visualization'],
    highlights: [
      'Modular dashboard for training metrics, recovery scores, and lab bookings',
      'Clean, high-contrast UI built for quick readability in training environments',
      'Currently in active product design and application build',
    ],
  },
];

export const MORE_PROJECTS = [
  { name: 'Rishabh Sahu', year: '2025', tag: 'Cinema / Portfolio', url: 'https://rishabhsahu.in', image: '/previews/rishabhsahu.png' },
  { name: 'AdCut Studios', year: '2026', tag: 'Ad Films / Studio', url: 'https://adcutstudios.in', image: '/previews/adcutstudios.png' },
  { name: 'Arun Chelani', year: '2026', tag: 'Film Editor', url: 'https://arunchelani.in', image: '/previews/arunchelani.png' },
  { name: 'Paras Electricals', year: '2026', tag: 'Coming Soon', url: 'https://paraselectricals.in' },
  { name: 'AKP Films', year: '2026', tag: 'In Progress · Web', url: 'http://akpfilms.com/' },
  { name: 'Elevate Sports Lab', year: '2026', tag: 'In Progress · App', url: '/projects/elevate-sports-lab' },
];

export const ABOUT_CARDS: AboutCard[] = [
  {
    title: 'Design',
    tag: 'CRAFT',
    description:
      'Naturally drawn to thoughtful design everywhere — from editorial typography and grid systems to clean digital interfaces.',
  },
  {
    title: 'Engineering',
    tag: 'CODE',
    description:
      'Building scalable frontend architectures in Angular and modern web frameworks with a focus on speed and motion.',
  },
  {
    title: 'Motion',
    tag: 'INTERACTION',
    description:
      'Using GSAP, ScrollTrigger, and Lenis to craft purposeful transitions that guide attention without getting in the way.',
  },
  {
    title: 'Systems',
    tag: 'TOKENS',
    description:
      'Translating brand identities into reusable design tokens, spacing scales, and accessible component libraries.',
  },
  {
    title: 'Exploration',
    tag: 'CURIOUS',
    description:
      'Always experimenting with new web standards, interactive mini-games, and performance-first creative coding.',
  },
];

export const COLLECTION_ITEMS: CollectionItem[] = [
  {
    slug: 'playing-with-grids',
    tag: 'HOW TO',
    category: 'Grids',
    title: 'Playing with grids, gutters, and movement in my portfolio',
    summary: 'How an 8-column square grid (--box-size) drives layout rhythm, typography scale, and responsive breakpoints.',
    body: [
      'The entire portfolio layout is anchored around a single CSS custom property: --box-size, calculated as calc((100vw - var(--container-spacing) * 2) / 8) on desktop.',
      'By tying h1 font sizes, square .grid-box tiles, and section proportions to --box-size, the interface maintains geometric harmony across 10-column ultrawide, 8-column desktop, 6-column tablet, and 4/3-column mobile breakpoints.',
      'Combined with GSAP ScrollTrigger, individual grid cells animate in with elastic stagger while keeping layout shifts at zero.',
    ],
  },
  {
    slug: 'custom-styles-still-make-sense',
    tag: 'NOTES',
    category: 'Styles',
    title: 'Why custom styles and design tokens still make sense',
    summary: 'Semantic classes, CSS custom properties, and multi-theme tokens for clean, maintainable UI.',
    body: [
      'Design tokens like --color-primary, --color-box, and --color-border-light allow the entire site to morph smoothly between 4 distinct color themes on scroll.',
      'Instead of scattering hardcoded hex values across components, a single data-theme attribute on the document root updates backgrounds, borders, and typography with a 0.5s cubic-bezier transition.',
    ],
  },
  {
    slug: 'building-elevate-sports-lab',
    tag: 'CASE NOTE',
    category: 'Product',
    title: 'Designing Elevate Sports Lab: clarity under motion',
    summary: 'Notes from designing an athlete performance and training analytics application.',
    body: [
      'When athletes and coaches review session metrics, cognitive load matters. We prioritized high-contrast mono readouts, clear 8px spacing grids, and one primary action per view.',
      'The app is currently in active development alongside our upcoming web release for AKP Films.',
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Anant brings rare clarity to both design and engineering. Every interaction feels intentional and the final site performs effortlessly.',
    author: 'Rishabh Sahu',
    role: 'rishabhsahu.in',
  },
  {
    quote:
      'From initial concept to launch, the attention to typography, pacing, and responsive detail elevated our entire studio presence.',
    author: 'AdCut Studios',
    role: 'adcutstudios.in',
  },
  {
    quote:
      'Clean communication, structured execution, and a website that immediately builds trust with our clients.',
    author: 'Arun Chelani',
    role: 'arunchelani.in',
  },
];
