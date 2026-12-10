import type { L } from '@/i18n';

/**
 * Central site content. Everything the site says about Ricardo lives here.
 */
export const site = {
  name: 'Ricardo Caldara',
  fullName: 'Ricardo Caldara Pinto',
  url: 'https://www.ricardocaldara.com',
  role: {
    en: 'Software · Automation · Creative Technology',
    pt: 'Software · Automação · Tecnologia Criativa',
  } as L,
  location: { en: 'Vila Velha, ES — Brazil', pt: 'Vila Velha, ES — Brasil' } as L,
  /** Always the current year — never needs a manual bump. */
  year: new Date().getFullYear(),
  intro: {
    en: 'I build software, small automations, and digital experiments — making things feel simple on the surface and thoughtful underneath.',
    pt: 'Eu crio software, pequenas automações e experimentos digitais — coisas simples por fora e bem pensadas por dentro.',
  } as L,
  email: 'rcaldarap@gmail.com',
  socials: {
    github: 'https://github.com/RicardoCaldaraP',
    linkedin: 'https://www.linkedin.com/in/ricardo-caldara-pinto/' as string | null,
  },
  resume: {
    href: {
      en: '/assets/resume/ricardo-caldara-cv-en.pdf',
      pt: '/assets/resume/ricardo-caldara-cv.pdf',
    } as L<string> | null,
  },
};
