import { useEffect, useState, type ReactNode } from 'react';
import { useWorld } from '@/world/WorldContext';
import { sound } from '@/lib/sound';
import { useLang } from '@/i18n';

interface Props {
  title: string;
  subtitle?: string;
  chapter: string;   // e.g., "III"
  children: ReactNode;
  tone?: 'paper' | 'dark';
}

/**
 * The shell every room uses. Covers the whole viewport above the walk,
 * plays a cinematic title card on mount then unmounts it, and gives a
 * back button + ESC handling to return to the exact scroll position.
 *
 * The title card is real DOM only during its animation. Once it fades,
 * it unmounts so nothing (not even at z-100 with pointer-events-none)
 * can shadow the interactive controls.
 */
export function Room({ title, subtitle, chapter, children, tone = 'paper' }: Props) {
  const { closeRoom } = useWorld();
  const { t } = useLang();
  const [titleCardVisible, setTitleCardVisible] = useState(true);

  // Lock body scroll while room is open
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  // ESC to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRoom();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeRoom]);

  // Title card lifespan — fade begins at 1650ms, unmount at 2400ms.
  useEffect(() => {
    const t = setTimeout(() => setTitleCardVisible(false), 2400);
    return () => clearTimeout(t);
  }, []);

  const bg = tone === 'dark' ? '#141210' : 'var(--paper-light)';
  const fg = tone === 'dark' ? 'var(--paper-light)' : 'var(--ink)';

  const handleClose = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    e.preventDefault();
    sound.playPaperFlip();
    closeRoom();
  };

  return (
    <div
      className="fixed inset-0 z-[90] animate-[room-enter_600ms_var(--easing-out)_backwards]"
      style={{ background: bg, color: fg }}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Top-left chapter mark */}
      <div
        className="absolute top-6 left-6 md:top-10 md:left-10 flex items-center gap-3 md:gap-4 font-mono text-[10px] uppercase tracking-[0.3em] z-[92]"
        style={{ color: 'currentColor', opacity: 0.75 }}
      >
        <span>Room {chapter}</span>
        <span className="h-[1px] w-10 md:w-16" style={{ background: 'currentColor', opacity: 0.4 }} />
        <span className="hidden md:inline">{subtitle}</span>
      </div>

      {/* Top-right close button (z above title card even while visible) */}
      <button
        type="button"
        onClick={handleClose}
        data-cursor="EXPLORE"
        className="absolute top-6 right-6 md:top-10 md:right-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] z-[95] group"
        style={{ color: 'currentColor' }}
        aria-label={t({ en: 'Back to the walk', pt: 'Voltar pra caminhada' })}
      >
        <span className="hidden md:inline opacity-70 group-hover:opacity-100 transition-opacity">
          {t({ en: 'back to the walk', pt: 'voltar pra caminhada' })}
        </span>
        <span
          className="inline-flex items-center justify-center w-9 h-9 border rounded-full text-lg leading-none transition-colors group-hover:bg-current group-hover:text-paper-light"
          style={{ borderColor: 'currentColor' }}
        >
          <span className="group-hover:text-inherit" style={{ color: 'currentColor' }}>×</span>
        </span>
      </button>

      {/* Room content */}
      <div className="absolute inset-0 pt-20 md:pt-28 pb-8">{children}</div>

      {/* Title card — mounted only while animating, then removed */}
      {titleCardVisible && (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-700 z-[93]"
          style={{
            opacity: 1,
            background: tone === 'dark' ? 'rgba(20,18,16,0.85)' : 'rgba(242,237,225,0.9)',
            animation: 'card-fadeout 750ms ease-out 1650ms forwards',
          }}
        >
          <div className="text-center animate-[title-in_900ms_var(--easing-out)] px-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.4em] mb-3 md:mb-4" style={{ color: 'currentColor', opacity: 0.65 }}>
              {t({ en: 'Room', pt: 'Sala' })} {chapter}
            </div>
            <div
              className="font-display font-black tracking-tightest leading-none"
              style={{ fontSize: 'clamp(2.5rem, 12vw, 10rem)', color: 'currentColor' }}
            >
              {title}
            </div>
            {subtitle && (
              <div className="font-hand text-xl md:text-2xl mt-4 rotate-[-2deg]" style={{ color: 'currentColor', opacity: 0.75 }}>
                {subtitle}
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes room-enter {
          from { opacity: 0; transform: scale(0.98); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes title-in {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes card-fadeout {
          to { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
