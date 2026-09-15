export type ProjectSlug = 'cineza' | 'bleek' | 'lenshigor';

export interface Project {
  slug: ProjectSlug;
  title: string;
  tagline: string;
  category: string;
  year: number | string;
  description: string;
  technologies: readonly string[];
  features: readonly string[];
  github: string | null;
  live: string | null;
  /** Primary screenshot (or hero photo) displayed inside the project frame. */
  image: string | null;
  status: 'live' | 'in-progress' | 'archived';
}

export const projects: readonly Project[] = [
  {
    slug: 'cineza',
    title: 'Cineza',
    tagline: 'A movie discovery platform.',
    category: 'Web application',
    year: 2025,
    description:
      'A movie discovery platform built as a study project — combining a custom interface with movie data from the TMDB API and Supabase.',
    technologies: ['React', 'Vite', 'Tailwind', 'Supabase', 'TMDB API'],
    features: ['Movie discovery', 'TMDB API integration', 'Movie details', 'Responsive interface', 'Supabase'],
    github: 'https://github.com/RicardoCaldaraP/cineza',
    live: 'https://cineza-seven.vercel.app/',
    image: '/assets/projects/cineza/home.png',
    status: 'live',
  },
  {
    slug: 'bleek',
    title: 'Bleek',
    tagline: 'A marketplace for creative services.',
    category: 'Full-stack product',
    year: 2025,
    description:
      'Marketplace for creative services — a social-style feed, creator profiles, favorites and realtime chat, with clients publishing custom projects and creators responding to them.',
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind', 'Supabase', 'PostgreSQL', 'Supabase SSR', 'App Router'],
    features: ['Feed & discovery', 'Profiles & follows', 'Favorites & likes', 'Realtime chat'],
    github: 'https://github.com/RicardoCaldaraP/bleek',
    live: 'https://bleek-sigma.vercel.app/',
    image: '/assets/projects/bleek/how-it-works.png',
    status: 'in-progress',
  },
  {
    slug: 'lenshigor',
    title: 'Lenshigor',
    tagline: 'A cinematic photography portfolio.',
    category: 'Client site',
    year: 2025,
    description:
      "A cinematic portfolio for a photographer — a Three.js hero, category galleries, events with external booking, and a Supabase-backed admin area that lets the photographer publish and update content without touching code.",
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'GSAP',
      'Framer Motion',
      'Lenis',
      'Three.js',
      'React Three Fiber',
      'Supabase',
      'PostgreSQL',
      'Resend',
      'Vercel',
    ],
    features: [
      '3D interactive hero (Three.js + R3F)',
      'Portfolio filtered by category',
      'Events with external booking links',
      'About the photographer',
      'Instagram integration',
      'Contact form (Resend)',
      'Admin area — Supabase Auth',
      'Image upload — Supabase Storage',
      'Content managed via Postgres — no code deploys to publish',
      'Scroll-driven animations, transitions and micro-interactions',
    ],
    github: 'https://github.com/RicardoCaldaraP/lens.higor',
    live: 'https://lenshigor.vercel.app/',
    image: '/assets/projects/lenshigor/hero.png',
    status: 'live',
  },
] as const;
