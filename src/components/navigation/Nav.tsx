import { useState } from 'react';
import { useWorld, useWorldSubscription } from '@/world/WorldContext';
import { CHAPTERS, CHAPTER_LABELS_PT, TOTAL_WIDTH_VW, type ChapterId } from '@/world/chapters';
import { useLang, LangToggle } from '@/i18n';

const NAV_ITEMS: ChapterId[] = ['projects', 'experience', 'skills', 'resume', 'contact'];

function chapterLabel(id: ChapterId, lang: 'en' | 'pt'): string {
  return lang === 'pt' ? CHAPTER_LABELS_PT[id] : CHAPTERS.find((c) => c.id === id)?.label ?? id;
}

/**
 * Given a chapter id, computes the scroll `progress` (0..1) that puts
 * that chapter at its designed framing (centered or start-aligned).
 */
function chapterProgressTarget(id: ChapterId): number {
  const idx = CHAPTERS.findIndex((c) => c.id === id);
  if (idx < 0) return 0;

  let leftVW = 0;
  for (let i = 0; i < idx; i++) leftVW += CHAPTERS[i].widthVW;
  const ch = CHAPTERS[idx];
  const panVW = TOTAL_WIDTH_VW - 1;

  const raw =
    ch.align === 'start'
      ? leftVW / panVW
      : (leftVW + ch.widthVW / 2 - 0.5) / panVW;

  return Math.max(0, Math.min(1, raw));
}

export function Nav() {
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState<ChapterId>(CHAPTERS[0].id);
  const { openRoom, closeRoom } = useWorld();
  const { lang } = useLang();

  useWorldSubscription((s) => {
    setProgress(s.progress);
    setCurrent(s.currentChapter);
  });

  const goTo = (id: ChapterId) => {
    if (openRoom) closeRoom();
    setTimeout(() => {
      const target = chapterProgressTarget(id);
      const pageH = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: target * pageH, behavior: 'smooth' });
    }, 40);
  };

  const goHome = () => {
    if (openRoom) closeRoom();
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 40);
  };

  const percent = Math.max(0, Math.min(100, Math.round(progress * 100)));

  return (
    <header className="fixed top-0 inset-x-0 z-[80]">
      <div className="mx-auto flex items-center justify-between px-4 md:px-10 py-4 md:py-5">
        <button
          onClick={goHome}
          data-cursor="EXPLORE"
          className="flex items-center gap-2 font-display font-bold text-base md:text-lg tracking-tight text-ink"
        >
          <span className="inline-block h-5 w-5 md:h-6 md:w-6 rounded-full border-[1.5px] border-ink" />
          Ricardo
        </button>

        <nav className="hidden md:flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
          {NAV_ITEMS.map((id) => {
            const isActive = current === id;
            return (
              <button
                key={id}
                onClick={() => goTo(id)}
                data-cursor="VIEW"
                className={`px-3 py-1 transition-colors ${isActive ? 'text-ink' : 'hover:text-ink'}`}
              >
                {isActive && <span className="mr-2 text-ink">·</span>}
                {chapterLabel(id, lang)}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute justify-end">
          <LangToggle />
          <span className="w-8 text-right">{percent.toString().padStart(2, '0')}%</span>
        </div>

        <div className="md:hidden font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
          {chapterLabel(current, lang)}
        </div>
      </div>

      {/* Overall scroll progress hairline */}
      <div className="mx-4 md:mx-10 h-[1px] bg-ink/10 relative">
        <div
          className="absolute left-0 top-0 h-full bg-ink"
          style={{
            width: `${percent}%`,
            transition: 'width 120ms linear',
          }}
        />
      </div>
    </header>
  );
}
