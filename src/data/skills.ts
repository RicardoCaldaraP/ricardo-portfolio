import type { L } from '@/i18n';

export interface SkillGroup {
  group: L;
  items: readonly string[];
}

export const skills: readonly SkillGroup[] = [
  { group: { en: 'Development', pt: 'Desenvolvimento' }, items: ['React', 'TypeScript', 'JavaScript', 'PHP', 'Python', 'C#'] },
  { group: { en: 'Data', pt: 'Dados' },                  items: ['SQL', 'PostgreSQL', 'Power BI', 'Power Query', 'Pandas'] },
  { group: { en: 'Automation', pt: 'Automação' },        items: ['Power Apps', 'Power Automate', 'SharePoint'] },
  { group: { en: 'Tools', pt: 'Ferramentas' },           items: ['Git', 'GitHub', 'Microsoft 365', 'REST APIs'] },
] as const;
