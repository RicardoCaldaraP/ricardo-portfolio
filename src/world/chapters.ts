/**
 * Chapter registry — the horizontal walk that connects the door rooms.
 *
 * `widthVW` — how many viewport-widths each chapter occupies.
 * `align`   — how nav clicks land the camera:
 *              'center' → chapter center at viewport horizontal center.
 *                         Ideal for chapters ≈ 1 viewport wide.
 *              'start'  → chapter left edge at viewport left. Ideal for
 *                         chapters wider than a viewport where the title
 *                         sits at chapter-left and should stay visible.
 */
export const CHAPTERS = [
  { id: 'hero',        label: 'Home',        kind: 'scene', widthVW: 1.05, align: 'center' },
  { id: 'intro',       label: 'Who',         kind: 'scene', widthVW: 1.05, align: 'center' },
  { id: 'projects',    label: 'Projects',    kind: 'door',  widthVW: 1.0,  align: 'center' },
  { id: 'experience',  label: 'Experience',  kind: 'door',  widthVW: 1.0,  align: 'center' },
  { id: 'skills',      label: 'Skills',      kind: 'scene', widthVW: 1.6,  align: 'start'  },
  { id: 'experiments', label: 'Experiments', kind: 'door',  widthVW: 1.0,  align: 'center' },
  { id: 'journey',     label: 'Journey',     kind: 'scene', widthVW: 1.9,  align: 'start'  },
  { id: 'resume',      label: 'Resume',      kind: 'scene', widthVW: 1.0,  align: 'center' },
  { id: 'contact',     label: 'Contact',     kind: 'scene', widthVW: 1.0,  align: 'center' },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]['id'];

/** Portuguese chapter labels (the English ones live in CHAPTERS). */
export const CHAPTER_LABELS_PT: Record<ChapterId, string> = {
  hero: 'Início',
  intro: 'Quem',
  projects: 'Projetos',
  experience: 'Experiência',
  skills: 'Habilidades',
  experiments: 'Experimentos',
  journey: 'Trajetória',
  resume: 'Currículo',
  contact: 'Contato',
};
export type ChapterKind = (typeof CHAPTERS)[number]['kind'];
export type ChapterAlign = (typeof CHAPTERS)[number]['align'];

export const TOTAL_WIDTH_VW = CHAPTERS.reduce((s, c) => s + c.widthVW, 0);

/** Chapters that open a room when the door is clicked. */
export type RoomId = 'projects' | 'experience' | 'experiments';
