import type { ReactNode } from 'react';
import { CHAPTERS, type ChapterId } from './chapters';
import { ChapterDoodles } from '@/components/decorations/ChapterDoodles';

interface Props {
  id: ChapterId;
  children: ReactNode;
  className?: string;
}

/**
 * One horizontal chapter within the world. Its width is set from the
 * chapter registry so the world knows how much space it takes up.
 * Includes a themed background layer of hand-drawn doodles beneath the
 * chapter's content.
 */
export function Chapter({ id, children, className }: Props) {
  const cfg = CHAPTERS.find((c) => c.id === id);
  if (!cfg) throw new Error(`Unknown chapter id: ${id}`);
  return (
    <section
      data-chapter={id}
      className={`relative h-full flex-shrink-0 ${className ?? ''}`}
      style={{ width: `${cfg.widthVW * 100}vw` }}
      aria-label={cfg.label}
    >
      <ChapterDoodles chapterId={id} />
      {children}
    </section>
  );
}
