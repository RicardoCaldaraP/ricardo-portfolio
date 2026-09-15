export interface Experience {
  slug: 'crea' | 'nexa' | 'vale';
  company: string;
  role: string;
  period: string;
  /** Machine-readable start/end for ordering + timeline math. */
  start: string;
  end: string | null;
  context: string;
  /** Optional second-line quote / principle. */
  quote?: string;
  themes: readonly string[];
  tools: readonly string[];
  /** Company brand mark — displayed inside a pinned "badge" frame. */
  logo: string | null;
}

/**
 * Chronological order — CREA (first) → NEXA → VALE (current).
 * The Experience room reads this list top-to-bottom as the walking path.
 */
export const experience: readonly Experience[] = [
  {
    slug: 'crea',
    company: 'CREA-ES',
    role: 'IT Intern',
    period: 'Apr 2024 — Jun 2025',
    start: '2024-04',
    end: '2025-06',
    context:
      'First IT experience — user and access management, internal systems and day-to-day technical support. I also built small Python automations to simplify repetitive tasks and improve internal workflows.',
    themes: ['User & access management', 'Internal systems', 'Small automations'],
    tools: ['Active Directory', 'Windows', 'Python', 'Microsoft 365', 'Abaris'],
    logo: '/assets/experience/crea/logo.png',
  },
  {
    slug: 'nexa',
    company: 'Nexa',
    role: 'IT Support',
    period: 'Jun 2025 — Nov 2025',
    start: '2025-06',
    end: '2025-11',
    context:
      'Supported users and corporate IT environments — access management, troubleshooting and day-to-day technical incidents across Microsoft services and endpoints.',
    themes: ['IT support', 'Access management', 'Endpoint support'],
    tools: ['Active Directory', 'Microsoft 365', 'Exchange', 'Outlook', 'Windows'],
    logo: '/assets/experience/nexa/logo.png',
  },
  {
    slug: 'vale',
    company: 'Vale',
    role: 'Software / Automation Intern',
    period: 'Feb 2026 — present',
    start: '2026-02',
    end: null,
    context:
      'I build internal tools and automations that turn manual workflows into simpler digital processes — designing Power Apps, structuring SharePoint data, transforming information with Power Query, building Power BI dashboards, and developing lightweight internal tools when a custom solution makes more sense.',
    quote:
      'The goal is usually simple: take something repetitive, fragmented or difficult to track, and turn it into a tool people can actually use.',
    themes: ['Internal tools', 'Process automation', 'Data & dashboards'],
    tools: ['Power Apps', 'Power Automate', 'SharePoint', 'Power BI', 'Power Query', 'PHP', 'Excel', 'Microsoft 365'],
    logo: '/assets/experience/vale/logo.png',
  },
] as const;
