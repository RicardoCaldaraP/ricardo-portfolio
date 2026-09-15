import type { ReactNode } from 'react';
import { ChapterDoodles } from '@/components/decorations/ChapterDoodles';
import type { ChapterId } from '@/world/chapters';

interface Props {
  id?: string;
  chapterId: ChapterId;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

/**
 * Wrapper for mobile chapter sections — provides the same themed doodle
 * background used on desktop. Content renders above the doodles.
 */
export function MobileSection({ id, chapterId, children, className, ariaLabel }: Props) {
  return (
    <section
      id={id}
      className={`relative ${className ?? ''}`}
      aria-label={ariaLabel}
    >
      <ChapterDoodles chapterId={chapterId} />
      <div className="relative" style={{ zIndex: 1 }}>
        {children}
      </div>
    </section>
  );
}
