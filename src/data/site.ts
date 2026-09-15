/**
 * Central site content. Everything the site says about Ricardo lives here.
 */
export const site = {
  name: 'Ricardo Caldara',
  fullName: 'Ricardo Caldara Pinto',
  role: 'Software · Automation · Creative Technology',
  location: 'Vila Velha, ES — Brazil',
  year: 2026,
  intro:
    "I build software, small automations, and digital experiments — making things feel simple on the surface and thoughtful underneath.",
  email: 'rcaldarap@gmail.com',
  socials: {
    github: 'https://github.com/RicardoCaldaraP',
    linkedin: 'https://www.linkedin.com/in/ricardo-caldara-pinto/' as string | null,
  },
  resume: {
    href: '/assets/resume/ricardo-caldara-cv.pdf' as string | null,
  },
} as const;
