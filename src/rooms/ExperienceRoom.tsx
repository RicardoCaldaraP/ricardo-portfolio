import { useEffect, useRef, useState } from 'react';
import { Room } from './Room';
import { experience, type Experience } from '@/data/experience';
import { Character } from '@/components/character';
import { StraightArrow, DashedLine } from '@/components/illustrations/HandDrawn';
import { clamp } from '@/animations/utils';
import { useLang } from '@/i18n';

/**
 * The Experience room. A long horizontal timeline. The character walks
 * left-to-right along it while the wheel/arrow keys/dots drive the pan.
 * Each milestone unfolds its own info card as the character arrives.
 */
export function ExperienceRoom() {
  const [progress, setProgress] = useState(0); // 0 = CREA, 1 = VALE
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const { t } = useLang();
  const facingRef = useRef<'left' | 'right'>('right');

  const setP = (p: number) => {
    const clamped = clamp(p, 0, 1);
    const dx = clamped - progressRef.current;
    progressRef.current = clamped;
    setProgress(clamped);

    if (Math.abs(dx) < 0.0005) return;
    const newFacing: 'left' | 'right' = dx > 0 ? 'right' : 'left';
    if (newFacing !== facingRef.current) {
      facingRef.current = newFacing;
      setFacing(newFacing);
    }
  };

  // Wheel + touch + keys — all drive progress
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const dx = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) / 3200;
      setP(progressRef.current + dx);
    };
    const onKey = (e: KeyboardEvent) => {
      const stops = experience.length;
      const step = 1 / (stops - 1);
      // Snap to the next / previous stop instead of jumping by half-distance.
      if (e.key === 'ArrowRight') {
        const currentIdx = Math.round(progressRef.current * (stops - 1));
        const nextIdx = Math.min(stops - 1, currentIdx + 1);
        setP(nextIdx * step);
      }
      if (e.key === 'ArrowLeft') {
        const currentIdx = Math.round(progressRef.current * (stops - 1));
        const prevIdx = Math.max(0, currentIdx - 1);
        setP(prevIdx * step);
      }
    };

    // Touch — swipe left/right walks the timeline
    let touchStartX = 0;
    let touchStartProgress = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartProgress = progressRef.current;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      e.preventDefault();
      const dx = e.touches[0].clientX - touchStartX;
      // Swipe left → progress forward (positive dx toward left = negative dx toward right)
      // We want swipe LEFT (finger moves left) to advance forward.
      const advance = -dx / window.innerWidth;
      setP(touchStartProgress + advance);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  // Timeline geometry
  const totalStops = experience.length;
  const trackLength = totalStops - 1; // 0..1..2 with 3 stops → length 2 units
  const currentStopFloat = progress * trackLength; // e.g., 0.5 = halfway CREA→NEXA
  const currentStopIdx = Math.round(currentStopFloat);

  return (
    <Room
      title={t({ en: 'Experience', pt: 'Experiência' })}
      subtitle={t({ en: 'a short walking timeline', pt: 'uma linha do tempo pra percorrer' })}
      chapter="IV"
    >
      <div ref={trackRef} className="relative w-full h-full overflow-hidden">
        {/* Ground line — rendered first so cards / badges paint over it */}
        <div className="pointer-events-none absolute inset-x-0 top-[78%] h-[2px] bg-ink/25 z-0" />

        {/* Track — a wide horizontal strip that translates */}
        <div
          className="absolute top-0 left-0 h-full flex items-stretch z-10"
          style={{
            width: `${totalStops * 100}vw`,
            transform: `translateX(${-progress * (totalStops - 1) * 100}vw)`,
            transition: 'transform 620ms var(--easing-out)',
          }}
        >
          {experience.map((exp, i) => {
            // Card opacity peaks at 1 when centered on this stop, drops to 0
            // as the character walks a full step away in either direction.
            const distance = Math.abs(currentStopFloat - i);
            const localProgress = Math.max(0, 1 - distance);
            return (
              <TimelineStop
                key={exp.slug}
                exp={exp}
                index={i}
                total={totalStops}
                localProgress={localProgress}
                isCurrent={currentStopIdx === i}
              />
            );
          })}
        </div>

        {/* Character — fixed at viewport ~48%, walks in place while track moves */}
        <div
          className="absolute pointer-events-none z-30"
          style={{
            left: '48%',
            bottom: '11%',
            transform: 'translateX(-50%)',
          }}
        >
          <Character
            state="walking"
            facing={facing}
            animate
            height={260}
          />
        </div>

        {/* Bottom navigation — dots per stop */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-8">
          <button
            onClick={() => {
              const prev = Math.max(0, currentStopIdx - 1);
              setP(prev / trackLength);
            }}
            data-cursor="EXPLORE"
            className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute hover:text-ink transition-colors"
            aria-label={t({ en: 'Previous', pt: 'Anterior' })}
          >
            ← {t({ en: 'prev', pt: 'voltar' })}
          </button>
          <div className="flex items-center gap-3">
            {experience.map((exp, i) => (
              <button
                key={exp.slug}
                onClick={() => setP(i / trackLength)}
                data-cursor="VIEW"
                className="group flex flex-col items-center gap-2"
                aria-label={`${t({ en: 'Go to', pt: 'Ir para' })} ${exp.company}`}
              >
                <div
                  className={`w-3 h-3 rounded-full border border-ink transition-all ${
                    currentStopIdx === i ? 'bg-ink scale-110' : 'bg-paper-light group-hover:bg-ink/40'
                  }`}
                />
                <span
                  className={`font-mono text-[9px] uppercase tracking-[0.22em] transition-colors ${
                    currentStopIdx === i ? 'text-ink' : 'text-ink-mute'
                  }`}
                >
                  {exp.company}
                </span>
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              const next = Math.min(totalStops - 1, currentStopIdx + 1);
              setP(next / trackLength);
            }}
            data-cursor="EXPLORE"
            className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute hover:text-ink transition-colors"
            aria-label={t({ en: 'Next', pt: 'Próximo' })}
          >
            {t({ en: 'next', pt: 'avançar' })} →
          </button>
        </div>

        {/* Instructions bottom-right */}
        <div className="absolute bottom-8 right-10 font-hand text-lg text-ink-mute rotate-[-1deg] hidden md:block">
          {t({ en: 'wheel or arrows to walk →', pt: 'role ou use as setas pra andar →' })}
        </div>

        {/* Progress hairline top */}
        <div className="absolute top-24 left-10 right-10 h-[1px] bg-ink/10">
          <div
            className="absolute left-0 top-0 h-full bg-ink"
            style={{ width: `${progress * 100}%`, transition: 'width 240ms var(--easing-out)' }}
          />
        </div>
      </div>
    </Room>
  );
}

interface StopProps {
  exp: Experience;
  index: number;
  total: number;
  localProgress: number;
  isCurrent: boolean;
}

function TimelineStop({ exp, localProgress, isCurrent }: StopProps) {
  const { t } = useLang();
  const highlights = exp.highlights ? t(exp.highlights) : null;
  return (
    <div
      className="relative flex-shrink-0 flex flex-col justify-center px-6 md:px-24"
      style={{ width: '100vw' }}
    >
      {/* Chapter tick — the "landmark" on the track */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{ top: '78%', transform: 'translate(-50%, -50%)' }}
      >
        <div
          className={`w-5 h-5 rounded-full border-[2.5px] border-ink transition-all duration-500 ${
            isCurrent ? 'bg-ink' : 'bg-paper-light'
          }`}
          style={{ filter: 'url(#hand-wobble)' }}
        />
      </div>

      {/* Content card — appears above the track, centered on the stop.
          Stops with highlights get a second column so the card stays short
          and the walking character passes through the gap between them. */}
      <div
        className={`mx-auto w-full pointer-events-auto ${
          highlights ? 'max-w-md md:max-w-[1040px] md:grid md:grid-cols-2 md:gap-x-44' : 'max-w-md'
        }`}
        style={{
          opacity: localProgress,
          transform: `translateY(${(1 - localProgress) * 20}px)`,
          transition: 'opacity 500ms var(--easing-out), transform 500ms var(--easing-out)',
        }}
      >
        <div>
          <div className="flex items-baseline gap-4 mb-2 md:mb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute">
              {t(exp.period)}
            </span>
            <DashedLine style={{ width: 60, height: 4 }} />
          </div>
          <h3
            className="font-display font-black leading-[0.9] tracking-tightest text-ink"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)' }}
          >
            {exp.company}
          </h3>
          <div className="font-hand text-2xl text-ink-soft rotate-[-1deg] mt-2">
            {t(exp.role)}
          </div>
          <p className="mt-5 font-display text-lg text-ink-soft leading-snug max-w-md">
            {t(exp.context)}
          </p>

          {exp.quote && !highlights && (
            <p className="mt-3 font-hand text-2xl text-ink leading-snug rotate-[-1deg] max-w-md">
              "{t(exp.quote)}"
            </p>
          )}

          {exp.tools.length > 0 && (
            <div className="mt-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute mb-2">
                {t({ en: 'tools & tech', pt: 'ferramentas e tecnologias' })}
              </div>
              <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
                {exp.tools.map((tool) => (
                  <span key={tool} className="border border-ink/25 px-2 py-1 rounded-[2px] text-ink-soft">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Company badge — the logo pinned to the sketchbook page */}
          {exp.logo && !highlights && (
            <div
              className="hidden md:block mt-6 max-w-md relative z-20"
              style={{ transform: 'rotate(-1.4deg)' }}
            >
              <div
                className="border border-ink/25 p-6 flex items-center justify-center"
                style={{
                  filter: 'url(#paper-shadow)',
                  minHeight: 120,
                  // Opaque paper background so transparent logos never let
                  // the world ground line show through.
                  backgroundColor: 'var(--paper-light)',
                }}
              >
                <img
                  src={exp.logo}
                  alt={`${exp.company} logo`}
                  className="max-h-20 w-auto object-contain"
                  draggable={false}
                />
              </div>
              {/* Piece of tape holding the badge to the page */}
              <div
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 border border-ink/40"
                style={{
                  filter: 'url(#hand-wobble)',
                  backgroundColor: 'rgba(232, 200, 91, 0.7)',
                }}
                aria-hidden="true"
              />
            </div>
          )}
        </div>

        {highlights && (
          <div className="hidden md:block md:self-center">
            {exp.logo && (
              <img
                src={exp.logo}
                alt={`${exp.company} logo`}
                className="hidden md:block h-10 w-auto object-contain mb-5"
                draggable={false}
              />
            )}
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute mb-3">
              {t({ en: 'some of what I built', pt: 'algumas coisas que eu fiz' })}
            </div>
            <ul className="space-y-2 font-display text-[15px] leading-snug text-ink-soft">
              {highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="text-ink font-mono">·</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Small "next stop" arrow between stops */}
      <div className="absolute right-6 top-[74%] pointer-events-none opacity-30">
        <StraightArrow style={{ width: 60, height: 20 }} />
      </div>
    </div>
  );
}
