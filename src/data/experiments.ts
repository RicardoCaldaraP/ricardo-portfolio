import type { L } from '@/i18n';

export interface ExperimentEntry {
  tag: L;
  title: L;
  body: L;
  stack: readonly string[];
  status: L;
  /** Hand-written note at the bottom of the card. */
  note?: L;
  /** Placeholder card — greyed out. */
  muted?: boolean;
}

export const experiments: readonly ExperimentEntry[] = [
  {
    tag: { en: '01 · data', pt: '01 · dados' },
    title: { en: 'Python + Pandas', pt: 'Python + Pandas' },
    body: {
      en: 'Small experiments involving data cleaning, transformation and analysis using Python and Pandas — the quiet work that makes the interesting work possible.',
      pt: 'Pequenos experimentos de limpeza, transformação e análise de dados com Python e Pandas — o trabalho silencioso que torna o trabalho interessante possível.',
    },
    stack: ['Python', 'Pandas', 'CSV', 'Jupyter'],
    status: { en: 'ongoing', pt: 'em andamento' },
    note: { en: 'the quiet work.', pt: 'o trabalho silencioso.' },
  },
  {
    tag: { en: '02 · automation', pt: '02 · automação' },
    title: { en: 'Portal watcher', pt: 'Vigia do portal' },
    body: {
      en: "A daily job that checks my university's student portal, course by course, and sends me what's new on Telegram — so I stop opening it just to find nothing changed.",
      pt: 'Uma rotina diária que confere o portal do aluno da faculdade, matéria por matéria, e me manda no Telegram o que tem de novo — para eu parar de abrir o portal só pra ver que nada mudou.',
    },
    stack: ['GitHub Actions', 'Telegram', 'Web scraping'],
    status: { en: 'ongoing', pt: 'em andamento' },
    note: { en: 'one less tab to check.', pt: 'uma aba a menos pra conferir.' },
  },
  {
    tag: { en: '03 · ??', pt: '03 · ??' },
    title: { en: 'soon', pt: 'em breve' },
    body: {
      en: 'A slot waiting to be filled — kept honest. When something is worth showing, it lands here.',
      pt: 'Um espaço esperando o próximo — sem enrolação. Quando aparecer algo que valha mostrar, entra aqui.',
    },
    stack: [],
    status: { en: 'planned', pt: 'planejado' },
    muted: true,
  },
];
