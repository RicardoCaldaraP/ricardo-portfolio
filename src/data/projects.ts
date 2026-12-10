import type { L } from '@/i18n';

export type ProjectSlug = 'cineza' | 'bleek' | 'lenshigor' | 'concurso-capixaba';

export interface Project {
  slug: ProjectSlug;
  title: string;
  tagline: L;
  category: L;
  year: number | string;
  description: L;
  technologies: readonly string[];
  features: L<readonly string[]>;
  github: string | null;
  live: string | null;
  /** Primary screenshot (or hero photo) displayed inside the project frame. */
  image: string | null;
  status: 'live' | 'in-progress' | 'archived';
}

export const statusLabel: Record<Project['status'], L> = {
  live: { en: 'live', pt: 'no ar' },
  'in-progress': { en: 'in progress', pt: 'em andamento' },
  archived: { en: 'archived', pt: 'arquivado' },
};

export const projects: readonly Project[] = [
  {
    slug: 'cineza',
    title: 'Cineza',
    tagline: { en: 'A movie discovery platform.', pt: 'Uma plataforma para descobrir filmes.' },
    category: { en: 'Web application', pt: 'Aplicação web' },
    year: 2025,
    description: {
      en: 'A movie discovery platform built as a study project — combining a custom interface with movie data from the TMDB API and Supabase.',
      pt: 'Uma plataforma para descobrir filmes, feita como projeto de estudo — uma interface própria com dados de filmes da API do TMDB e Supabase.',
    },
    technologies: ['React', 'Vite', 'Tailwind', 'Supabase', 'TMDB API'],
    features: {
      en: ['Movie discovery', 'TMDB API integration', 'Movie details', 'Responsive interface', 'Supabase'],
      pt: ['Descoberta de filmes', 'Integração com a API do TMDB', 'Detalhes de cada filme', 'Interface responsiva', 'Supabase'],
    },
    github: 'https://github.com/RicardoCaldaraP/cineza',
    live: 'https://cineza-seven.vercel.app/',
    image: '/assets/projects/cineza/home.png',
    status: 'live',
  },
  {
    slug: 'bleek',
    title: 'Bleek',
    tagline: { en: 'A marketplace for creative services.', pt: 'Um marketplace de serviços criativos.' },
    category: { en: 'Full-stack product', pt: 'Produto full-stack' },
    year: 2025,
    description: {
      en: 'Marketplace for creative services — a social-style feed, creator profiles, favorites and realtime chat, with clients publishing custom projects and creators responding to them.',
      pt: 'Marketplace de serviços criativos — feed no estilo rede social, perfis de criadores, favoritos e chat em tempo real, com clientes publicando projetos e criadores respondendo a eles.',
    },
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind', 'Supabase', 'PostgreSQL', 'Supabase SSR', 'App Router'],
    features: {
      en: ['Feed & discovery', 'Profiles & follows', 'Favorites & likes', 'Realtime chat'],
      pt: ['Feed e descoberta', 'Perfis e seguidores', 'Favoritos e curtidas', 'Chat em tempo real'],
    },
    github: 'https://github.com/RicardoCaldaraP/bleek',
    live: 'https://bleek-sigma.vercel.app/',
    image: '/assets/projects/bleek/how-it-works.png',
    status: 'in-progress',
  },
  {
    slug: 'lenshigor',
    title: 'Lenshigor',
    tagline: { en: 'A cinematic photography portfolio.', pt: 'Um portfólio cinematográfico de fotografia.' },
    category: { en: 'Client site', pt: 'Site para cliente' },
    year: 2025,
    description: {
      en: 'A cinematic portfolio for a photographer — a Three.js hero, category galleries, events with external booking, and a Supabase-backed admin area that lets the photographer publish and update content without touching code.',
      pt: 'Um portfólio cinematográfico para um fotógrafo — abertura em Three.js, galerias por categoria, eventos com reserva externa e uma área de administração com Supabase para o fotógrafo publicar e atualizar tudo sem mexer em código.',
    },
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
    features: {
      en: [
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
      pt: [
        'Abertura 3D interativa (Three.js + R3F)',
        'Portfólio filtrado por categoria',
        'Eventos com link de reserva externo',
        'Sobre o fotógrafo',
        'Integração com o Instagram',
        'Formulário de contato (Resend)',
        'Área de administração — Supabase Auth',
        'Envio de imagens — Supabase Storage',
        'Conteúdo gerenciado no Postgres — publicar sem novo deploy',
        'Animações, transições e microinterações guiadas pela rolagem',
      ],
    },
    github: 'https://github.com/RicardoCaldaraP/lens.higor',
    live: 'https://lenshigor.vercel.app/',
    image: '/assets/projects/lenshigor/hero.png',
    status: 'live',
  },
  {
    slug: 'concurso-capixaba',
    title: 'Concurso Capixaba',
    tagline: {
      en: 'Every open public exam in Espírito Santo.',
      pt: 'Todos os concursos abertos do Espírito Santo.',
    },
    category: { en: 'Public-service site', pt: 'Site de utilidade pública' },
    year: 2026,
    description: {
      en: 'A site that lists the public exams and selection processes open in Espírito Santo, with every deadline checked against the official source. Visitors filter by education, area and city on a clickable map, follow a calendar, practise with original questions, open past exams straight from the official files and get an e-mail when a date changes.',
      pt: 'Um site que reúne os concursos e processos seletivos abertos no Espírito Santo, com cada prazo conferido na fonte oficial. Dá para filtrar por escolaridade, área e cidade num mapa clicável, acompanhar um calendário, treinar com questões próprias, abrir provas anteriores direto dos arquivos oficiais e receber um e-mail quando alguma data muda.',
    },
    technologies: ['JavaScript', 'Node.js', 'Cloudflare Pages', 'Cloudflare D1', 'Resend', 'GitHub Actions', 'Python'],
    features: {
      en: [
        'Clickable map of the 78 cities as a filter',
        'Calendar of deadlines and exam dates',
        'Every date checked at the official source',
        'Practice questions written from scratch',
        'Past exams opened from the official files',
        'E-mail alerts — Cloudflare D1 + Resend, sent daily by a GitHub Action',
      ],
      pt: [
        'Mapa clicável das 78 cidades como filtro',
        'Calendário de inscrições e provas',
        'Cada data conferida na fonte oficial',
        'Questões de treino escritas do zero',
        'Provas anteriores abertas dos arquivos oficiais',
        'Alertas por e-mail — Cloudflare D1 + Resend, enviados todo dia por uma GitHub Action',
      ],
    },
    github: null,
    live: 'https://concursocapixaba.com.br',
    image: '/assets/projects/concurso-capixaba/home.png',
    status: 'live',
  },
] as const;
