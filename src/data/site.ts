/**
 * Single source of truth for everything the site says about you.
 * Edit here and the home page, profile page, project pages, sitemap and
 * SEO metadata all update together.
 */

export const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'http://localhost:3000');

export const profile = {
    name: 'Jakkapat Kaiya',
    initials: 'JK',
    role: 'Mobile & Web Developer',
    location: 'Bangkok, Thailand',
    locationShort: 'Bangkok, TH',
    timeZone: 'Asia/Bangkok',
    headline: ['Create', 'experiences', 'with', 'passion', 'and', 'precision.'],
    headlineAccent: 'passion',
    intro: 'A junior developer who is passionate about building web and mobile applications that merge functional excellence with aesthetic delight.',
    portrait: { src: '/images/hero/me2.png', width: 892, height: 889 },
    email: 'jakkapat.kai@gmail.com',
    emails: ['jakkapat.kai@gmail.com', 'gogo01helo@gmail.com'],
    phone: { display: '065 023 6086', href: 'tel:+66650236086' },
    github: { label: 'github.com/Joshnomnom', href: 'https://github.com/Joshnomnom' },
    education: {
        school: 'Kasetsart University',
        degree: 'Bachelor of Science',
        field: 'Computer Science',
        gpa: '3.54',
    },
} as const;

export type Experience = {
    company: string;
    role: string;
    period: string;
    current: boolean;
    summary: string;
    stack: string[];
};

/**
 * Work history. Kept deliberately high-level: internal systems, client names
 * and project specifics stay off a public site, so only the role, stack and
 * a generic one-line summary are listed.
 */
export const experience: Experience[] = [
    {
        company: 'Biza',
        role: 'Software Developer',
        period: 'Current',
        current: true,
        summary:
            'Building internal enterprise systems — React/Next.js front ends on a NestJS and PostgreSQL backend, with queued jobs, cloud storage and containerised deployments.',
        stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'Docker'],
    },
];

export type Skill = { name: string; rating: number };

export const skills: { category: string; items: Skill[] }[] = [
    {
        category: 'Languages',
        items: [
            { name: 'JavaScript', rating: 6 },
            { name: 'TypeScript', rating: 6 },
            { name: 'PHP', rating: 4 },
            { name: 'SQL', rating: 5 },
        ],
    },
    {
        category: 'Frameworks',
        items: [
            { name: 'React', rating: 6 },
            { name: 'Next.js', rating: 6 },
            { name: 'React Native', rating: 6 },
            { name: 'NestJS', rating: 6 },
            { name: 'Tailwind CSS', rating: 7 },
            { name: 'TanStack Query', rating: 5 },
        ],
    },
    {
        category: 'Backend / Database',
        items: [
            { name: 'PostgreSQL', rating: 5 },
            { name: 'Prisma', rating: 5 },
            { name: 'Firebase', rating: 6 },
            { name: 'Redis', rating: 5 },
            { name: 'Supabase', rating: 5 },
            { name: 'MySQL', rating: 4 },
            { name: 'MongoDB', rating: 4 },
            { name: 'SQLite', rating: 4 },
        ],
    },
    {
        category: 'Tools & cloud',
        items: [
            { name: 'Git', rating: 7 },
            { name: 'Figma', rating: 8 },
            { name: 'Docker', rating: 5 },
            { name: 'Expo', rating: 6 },
            { name: 'AWS S3', rating: 4 },
            { name: 'Cloudflare Workers', rating: 4 },
        ],
    },
];

/** Shown in the scrolling band under the hero. */
export const marqueeStack = [
    'React Native',
    'Expo',
    'Firebase',
    'Next.js',
    'NestJS',
    'TypeScript',
    'React',
    'PostgreSQL',
    'Figma',
    'Git',
];

/** "What I do" rows on the home page. `projects` are slugs from the list below. */
export const services = [
    {
        title: 'Mobile apps',
        blurb: 'Cross-platform apps with React Native and Expo, backed by Firebase.',
        tools: ['React Native', 'Expo', 'Firebase'],
        projects: ['beluga'],
    },
    {
        title: 'Web apps',
        blurb: 'Fast, responsive sites and tools with Next.js and TypeScript.',
        tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        projects: ['snap-room', 'lungeak-menu', 'lungeakpos', 'poker'],
    },
    {
        title: 'Interface design',
        blurb: 'Screens and flows designed in Figma, my highest-rated tool.',
        tools: ['Figma'],
        projects: [] as string[],
    },
    {
        title: 'Backend systems',
        blurb: 'APIs, databases and queued jobs with NestJS, PostgreSQL and Redis.',
        tools: ['NestJS', 'PostgreSQL', 'Prisma', 'Redis'],
        projects: [] as string[],
    },
];

export type Project = {
    slug: string;
    id: string;
    name: string;
    kind: string;
    tagline: string;
    description: string;
    features: string[];
    stack: string[];
    github: string | null;
    demo: string | null;
    image: {
        src: string;
        width: number;
        height: number;
        alt: string;
        /** 'contain' for device mock-ups, 'cover' for full-bleed artwork */
        fit: 'contain' | 'cover';
    };
    video: string | null;
};

export const projects: Project[] = [
    {
        slug: 'snap-room',
        id: '01',
        name: 'The Snap Room',
        kind: 'Web app',
        tagline: 'A retro photo booth that lives in your browser.',
        description:
            'The Snap Room is a private photo booth that runs entirely in the browser. Pick one of four machines, each with its own film look, paper, countdown and sounds, step inside, and watch your strip print out of the slot and develop. Decorate it with stickers and a pen, then download, share or pin it to your wall. Nothing is uploaded or stored on a server.',
        features: [
            "Four machines ('62 Chemical, '79 Color, '98 Sticker, '04 Disposable), each with its own film look, paper and sounds",
            'Film mode shoots the whole strip in one press; digital mode allows retakes',
            'Film-look pipeline at capture: color drift, vignette, halation and grain',
            'Strip prints out of the slot and develops, with synced motor and shutter sounds',
            'Decorate with die-cut stickers and a pen, with undo and captions',
            'Exports as PNG, a print-ready 4×6 in sheet at 300 dpi, or a flipbook GIF from a hand-written encoder',
            'Scrapbook wall saved in IndexedDB, on this device only',
        ],
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Canvas', 'Web Audio'],
        github: 'https://github.com/Joshnomnom/photobooth',
        demo: 'https://sporbooth.vercel.app',
        image: {
            src: '/images/projects/snaproom/booth.png',
            width: 1440,
            height: 900,
            alt: "The Snap Room: a row of photo booths with the '79 Color machine selected and the strip setup panel beside it",
            fit: 'cover',
        },
        video: null,
    },
    {
        slug: 'beluga',
        id: '02',
        name: 'Beluga',
        kind: 'Mobile app',
        tagline: 'A social media app built with React Native and Firebase.',
        description:
            'Beluga is a social media application built with React Native and Firebase, allowing users to create profiles, share posts with images, follow friends, like and comment on posts.',
        features: [
            'User authentication (sign up, sign in, sign out)',
            'Profile creation and editing',
            'Post creation with text and multiple images',
            'Like and comment on posts',
            'Follow/unfollow other users',
            'Real-time updates for posts, likes, and comments',
            'Image upload and storage',
        ],
        stack: ['React Native', 'Expo', 'Firebase', 'React Navigation', 'Expo Image Picker'],
        github: 'https://github.com/Joshnomnom/e.g.-Beluga-.git',
        demo: null,
        image: {
            src: '/images/projects/beluga/app_showscreen.png',
            width: 1105,
            height: 862,
            alt: 'Three phone screens from Beluga: the post composer, sign in and create account',
            fit: 'contain',
        },
        video: '/images/projects/beluga/app_video.mp4',
    },
    {
        slug: 'poker',
        id: '03',
        name: 'The House Always Wins',
        kind: 'Browser game',
        tagline: 'A poker roguelike set in a haunted pixel casino.',
        description:
            'A single-player poker roguelike built for the browser: shuffle a 52-card deck into lethal hands, collect cursed relics, and fight through nine dealers across three floors to escape a haunted casino. Everything runs client-side — original animated canvas pixel art, generated synth sound effects, no accounts, no backend, no real-money anything.',
        features: [
            'Nine battles across three floors, each with its own house rule',
            'All nine standard poker hand categories recognised, including Ace-low straights',
            'Eighteen stackable relics for pair, suit, face-card, defence and cursed builds',
            'Rest, shop or blood-bet choices between fights',
            'Original animated canvas art and generated synth sound effects',
            'Full keyboard and touch controls, with reduced-motion support',
        ],
        stack: ['React', 'TypeScript', 'Vite', 'Canvas'],
        github: null,
        demo: null,
        image: {
            src: '/images/projects/poker/gameplay.png',
            width: 1440,
            height: 900,
            alt: 'The House Always Wins: a poker hand being played against a dealer boss called The Doorman',
            fit: 'cover',
        },
        video: null,
    },
    {
        slug: 'lungeak-menu',
        id: '04',
        name: 'Local Eatery Menu',
        kind: 'Web app',
        tagline: 'A fast digital menu for a local eatery, optimised for phones.',
        description:
            'A high-performance digital menu designed for speed and clarity, specifically optimized for mobile devices to enhance the dining experience.',
        features: [
            'Multi-language support (Thai / English / Chinese)',
            'Dynamic menu categorization',
            'Interactive dish detail views',
            'Optimized image loading',
            'Zero-latency browsing experience',
        ],
        stack: ['Next.js', 'React', 'Tailwind CSS'],
        github: null,
        demo: 'https://lungeak-menu.vercel.app',
        image: {
            src: '/images/projects/menu/menu.png',
            width: 1118,
            height: 1080,
            alt: 'The menu shown on three phones in Thai, English and Chinese',
            fit: 'contain',
        },
        video: null,
    },
    {
        slug: 'lungeakpos',
        id: '05',
        name: 'Basic POS System',
        kind: 'Web app',
        tagline: 'A lightweight point-of-sale system for small businesses.',
        description:
            'A lightweight, robust POS system built for small businesses to manage inventory and sales with minimal overhead and maximum efficiency.',
        features: [
            'Real-time inventory management',
            'Simplified sales dashboard',
            'Quick item addition/removal',
            'Firebase integration for data persistence',
            'Checkout interface',
        ],
        stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Lucide React'],
        github: null,
        demo: 'https://lungeakpos.vercel.app',
        image: {
            src: '/images/projects/mobilepos/mobilepos.png',
            width: 1111,
            height: 1080,
            alt: 'The POS shown on three phones: sales dashboard, launch screen and menu manager',
            fit: 'contain',
        },
        video: null,
    },
];

export function getProject(slug: string) {
    return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
    const i = projects.findIndex((p) => p.slug === slug);
    return projects[(i + 1) % projects.length];
}
