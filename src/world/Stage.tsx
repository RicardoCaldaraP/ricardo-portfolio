import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion, clamp } from '@/animations/utils';
import { useWorld } from './WorldContext';
import { CHAPTERS, TOTAL_WIDTH_VW } from './chapters';

interface Props {
  children: ReactNode;
  foreground?: ReactNode;
  backdrop?: ReactNode;
}

/**
 * The Stage is the whole "camera + world" contraption.
 *
 * Layout model:
 *   - A tall spacer provides vertical scroll distance.
 *   - A fixed-position camera fills the viewport.
 *   - Inside the camera, an absolutely positioned World is laid out
 *     horizontally (very wide) and gets translated on X as scroll
 *     progresses.
 *   - Foreground layers (character, cursor, nav) sit above the World
 *     inside the camera but don't translate.
 *
 * Scroll → progress mapping is scrubbed with GSAP ScrollTrigger and
 * kept in sync with Lenis (via useSmoothScroll on the App level).
 */
export function Stage({ children, foreground, backdrop }: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const { publish, chapterOffsets, setReady } = useWorld();
  const dimsRef = useRef({ vw: 0, vh: 0, worldW: 0, panDistance: 0 });

  // Measure viewport + world width; recompute on resize.
  useLayoutEffect(() => {
    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const worldW = vw * TOTAL_WIDTH_VW;
      const panDistance = worldW - vw;
      dimsRef.current = { vw, vh, worldW, panDistance };
      if (worldRef.current) {
        worldRef.current.style.width = `${worldW}px`;
      }
      ScrollTrigger.refresh();
    };
    measure();
    window.addEventListener('resize', measure);
    setReady(true);
    return () => window.removeEventListener('resize', measure);
  }, [setReady]);

  // Drive world translation from scroll.
  useEffect(() => {
    const outer = outerRef.current;
    const world = worldRef.current;
    if (!outer || !world) return;

    if (prefersReducedMotion()) {
      // Static — center the world so the user can see the hero at least.
      world.style.transform = 'translate3d(0px, 0, 0)';
      publish({
        progress: 0,
        cameraX: 0,
        worldWidth: dimsRef.current.worldW,
        viewportWidth: dimsRef.current.vw,
        viewportHeight: dimsRef.current.vh,
        currentChapter: CHAPTERS[0].id,
        chapterProgress: 0,
      });
      return;
    }

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: outer,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const { vw, vh, worldW, panDistance } = dimsRef.current;
          const progress = self.progress;
          const cameraX = -progress * panDistance;

          // Character sits at ~48% of viewport horizontally.
          const characterWorldX = -cameraX + vw * 0.48;
          const characterProgressInWorld = characterWorldX / worldW;

          // Find current chapter based on character position.
          let currentId = CHAPTERS[0].id as (typeof CHAPTERS)[number]['id'];
          let chProg = 0;
          for (const c of CHAPTERS) {
            const range = chapterOffsets[c.id];
            if (characterProgressInWorld <= range.end) {
              currentId = c.id;
              chProg = clamp(
                (characterProgressInWorld - range.start) / (range.end - range.start),
                0,
                1,
              );
              break;
            }
          }

          world.style.transform = `translate3d(${cameraX.toFixed(2)}px, 0, 0)`;

          publish({
            progress,
            cameraX,
            worldWidth: worldW,
            viewportWidth: vw,
            viewportHeight: vh,
            currentChapter: currentId,
            chapterProgress: chProg,
          });
        },
      });

      return () => st.kill();
    }, outer);

    return () => ctx.revert();
  }, [publish, chapterOffsets]);

  // Total scroll distance in vh. We map each viewport-width of horizontal
  // pan to ~60% of a viewport-height of vertical scroll — feels naturally
  // paced without the user scrolling for an eternity.
  const scrollHeightVh = Math.max(200, Math.round((TOTAL_WIDTH_VW - 1) * 60));

  return (
    <div
      ref={outerRef}
      className="relative w-full"
      style={{ height: `${scrollHeightVh}vh` }}
    >
      {/* Fixed camera */}
      <div
        ref={cameraRef}
        className="fixed inset-0 overflow-hidden"
        style={{ contain: 'strict' }}
      >
        {backdrop}
        <div
          ref={worldRef}
          className="absolute top-0 left-0 h-full flex flex-nowrap items-stretch will-change-transform"
          style={{ width: '100vw' /* real width set imperatively */ }}
        >
          {children}
        </div>
        {foreground}
      </div>
    </div>
  );
}
