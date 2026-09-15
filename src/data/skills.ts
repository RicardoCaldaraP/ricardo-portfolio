export interface SkillGroup {
  group: string;
  items: readonly string[];
}

export const skills: readonly SkillGroup[] = [
  { group: 'Development', items: ['React', 'TypeScript', 'JavaScript', 'PHP', 'Python', 'C#'] },
  { group: 'Data',        items: ['SQL', 'PostgreSQL', 'Power BI', 'Power Query', 'Pandas'] },
  { group: 'Automation',  items: ['Power Apps', 'Power Automate', 'SharePoint'] },
  { group: 'Tools',       items: ['Git', 'GitHub', 'Microsoft 365', 'REST APIs'] },
] as const;
