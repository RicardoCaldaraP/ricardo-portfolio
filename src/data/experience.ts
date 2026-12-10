import type { L } from '@/i18n';

export interface Experience {
  slug: 'crea' | 'nexa' | 'vale';
  company: string;
  role: L;
  period: L;
  /** Machine-readable start/end for ordering + timeline math. */
  start: string;
  end: string | null;
  context: L;
  /** Optional concrete examples of what was built. */
  highlights?: L<readonly string[]>;
  /** Optional second-line quote / principle. */
  quote?: L;
  themes: L<readonly string[]>;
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
    role: { en: 'IT Intern', pt: 'Estagiário de TI' },
    period: { en: 'Apr 2024 — Jun 2025', pt: 'abr 2024 — jun 2025' },
    start: '2024-04',
    end: '2025-06',
    context: {
      en: 'First IT experience — user and access management, internal systems and day-to-day technical support. I also built small Python automations to simplify repetitive tasks and improve internal workflows.',
      pt: 'Primeira experiência em TI — gestão de usuários e acessos, sistemas internos e suporte técnico no dia a dia. Também criei pequenas automações em Python para simplificar tarefas repetitivas e melhorar processos internos.',
    },
    themes: {
      en: ['User & access management', 'Internal systems', 'Small automations'],
      pt: ['Gestão de usuários e acessos', 'Sistemas internos', 'Pequenas automações'],
    },
    tools: ['Active Directory', 'Windows', 'Python', 'Microsoft 365', 'Abaris'],
    logo: '/assets/experience/crea/logo.png',
  },
  {
    slug: 'nexa',
    company: 'Nexa',
    role: { en: 'IT Support', pt: 'Técnico de Suporte' },
    period: { en: 'Jun 2025 — Nov 2025', pt: 'jun 2025 — nov 2025' },
    start: '2025-06',
    end: '2025-11',
    context: {
      en: 'Supported users and corporate IT environments — access management, troubleshooting and day-to-day technical incidents across Microsoft services and endpoints.',
      pt: 'Suporte a usuários e ambientes corporativos de TI — gestão de acessos, resolução de problemas e incidentes do dia a dia em serviços Microsoft e estações de trabalho.',
    },
    themes: {
      en: ['IT support', 'Access management', 'Endpoint support'],
      pt: ['Suporte de TI', 'Gestão de acessos', 'Suporte a estações'],
    },
    tools: ['Active Directory', 'Microsoft 365', 'Exchange', 'Outlook', 'Windows'],
    logo: '/assets/experience/nexa/logo.png',
  },
  {
    slug: 'vale',
    company: 'Vale',
    role: { en: 'Software / Automation Intern', pt: 'Estagiário de Software / Automação' },
    period: { en: 'Feb 2026 — present', pt: 'fev 2026 — atual' },
    start: '2026-02',
    end: null,
    context: {
      en: 'I build internal tools and automations for the port operation, turning manual workflows into simple digital processes.',
      pt: 'Crio ferramentas internas e automações para a operação portuária, transformando processos manuais em processos digitais simples.',
    },
    highlights: {
      en: [
        'Power Apps that replaced paper safety-inspection checklists, with data in SharePoint and reports in Power BI',
        'A tool-room app showing where each tool is and its condition',
        'A team calendar for absences, vacations, training and shifts, replacing a shared spreadsheet',
        'PHP web dashboards that replaced spreadsheet + Power BI routines, such as PPE consumption and a visual work-order board',
        'Automations that pull work-order data and photos from SAP into ready-to-use reports',
      ],
      pt: [
        'Power Apps que substituíram checklists de inspeção de segurança em papel, com dados no SharePoint e relatórios no Power BI',
        'Um app da ferramentaria que mostra onde está cada ferramenta e em que estado',
        'Um calendário da equipe para faltas, férias, treinamentos e escalas, no lugar de uma planilha compartilhada',
        'Painéis web em PHP que substituíram rotinas de planilha + Power BI, como consumo de EPIs e um quadro visual de ordens de serviço',
        'Automações que puxam dados e fotos das ordens de serviço do SAP para relatórios prontos',
      ],
    },
    quote: {
      en: 'The goal is usually simple: take something repetitive, fragmented or difficult to track, and turn it into a tool people can actually use.',
      pt: 'O objetivo costuma ser simples: pegar algo repetitivo, espalhado ou difícil de acompanhar e transformar numa ferramenta que as pessoas realmente usam.',
    },
    themes: {
      en: ['Internal tools', 'Process automation', 'Data & dashboards'],
      pt: ['Ferramentas internas', 'Automação de processos', 'Dados e painéis'],
    },
    tools: ['Power Apps', 'Power Automate', 'SharePoint', 'Power BI', 'Power Query', 'PHP', 'SAP', 'Excel', 'Microsoft 365'],
    logo: '/assets/experience/vale/logo.png',
  },
] as const;
