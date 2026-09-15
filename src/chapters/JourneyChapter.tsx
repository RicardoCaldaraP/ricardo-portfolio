import { Chapter } from '@/world/Chapter';

interface Stop {
  n: string;
  title: string;
  subtitle: string;
  body: string;
  x: number;
  y: number;
}

/**
 * Six milestones plotted along a wavy road inside the viewBox. Dots
 * rise toward the end — the "arrival" beat lands at the last stop.
 */
const STOPS: Stop[] = [
  { n: '01', title: 'Curiosity',   subtitle: 'Robotics & Automation',       x: 90,  y: 100, body: 'Technical school at IFES — industrial automation and robotics. Where the "I wonder how this works" started to turn into "I want to build one."' },
  { n: '02', title: 'First IT',    subtitle: 'Learning how things break',    x: 290, y: 90,  body: 'CREA-ES — users, access, internal systems, day-to-day support. First Python automations for repetitive tasks.' },
  { n: '03', title: 'Systems',     subtitle: 'Seeing the bigger picture',    x: 490, y: 78,  body: 'Nexa — Microsoft 365, Active Directory, Exchange, endpoints. A corporate IT environment at scale.' },
  { n: '04', title: 'Automation',  subtitle: 'Making repetitive work disappear', x: 690, y: 65, body: 'Vale — Power Apps, SharePoint, Power BI, Power Query, Power Automate, PHP tools — turning manual workflows into things people actually use.' },
  { n: '05', title: 'Development', subtitle: 'Building things from scratch', x: 890, y: 48, body: 'React, TypeScript, Next.js, REST APIs, databases. Cineza, Bleek, Lenshigor — small products that shipped.' },
  { n: '06', title: 'Next',        subtitle: 'More software. Less repetition.', x: 1090, y: 28, body: 'Building software that solves real problems — with enough curiosity to keep exploring what comes next.' },
];

/**
 * Builds a smooth cubic-spline through the 6 stops with alternating
 * hilltops between them — the road has visible personality, not a
 * stretched hairline.
 */
function buildRoadPath(): string {
  const parts: string[] = [`M ${STOPS[0].x} ${STOPS[0].y}`];
  for (let i = 0; i < STOPS.length - 1; i++) {
    const a = STOPS[i];
    const b = STOPS[i + 1];
    // Between each pair, bulge up (odd) or down (even)
    const bulge = i % 2 === 0 ? -40 : 30;
    const midY = (a.y + b.y) / 2 + bulge;
    const dx = (b.x - a.x) * 0.35;
    parts.push(`C ${a.x + dx} ${midY}, ${b.x - dx} ${midY}, ${b.x} ${b.y}`);
  }
  return parts.join(' ');
}

const ROAD_D = buildRoadPath();

export function JourneyChapter() {
  return (
    <Chapter id="journey" className="relative">
      <div className="absolute top-[9vh] left-[6vw] flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.07</span>
        <span className="h-[1px] w-16 bg-ink/25" />
        <span>the road so far</span>
      </div>

      <h2
        className="absolute top-[14vh] left-[6vw] font-display font-black leading-[0.9] tracking-tightest text-ink"
        style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)' }}
      >
        one foot
        <br />
        <span className="italic font-medium">in front of the other.</span>
      </h2>

      <div
        className="absolute left-[6vw] right-[6vw]"
        style={{ bottom: '14vh' }}
      >
        {/* Road SVG — no preserveAspectRatio="none", so proportions stay honest */}
        <svg
          viewBox="0 0 1200 140"
          className="w-full block"
          style={{ filter: 'url(#hand-wobble-lg)', height: 'auto' }}
          aria-hidden="true"
        >
          <path
            d={ROAD_D}
            stroke="#141210"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="6 8"
          />
          {STOPS.map((s, i) => (
            <g key={i}>
              <circle cx={s.x} cy={s.y} r="7" fill="#faf6ea" stroke="#141210" strokeWidth="2.2" />
              <circle cx={s.x} cy={s.y} r="2.5" fill="#141210" />
            </g>
          ))}
        </svg>

        {/* Columns beneath, one per stop — grid-cols-6 aligns with dot spacing */}
        <div className="grid grid-cols-6 gap-3 md:gap-5 mt-4 md:mt-6">
          {STOPS.map((s) => (
            <div key={s.n} className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute">
                {s.n}
              </span>
              <span
                className="font-display font-black text-ink leading-tight tracking-tightest"
                style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.35rem)' }}
              >
                {s.title}
              </span>
              <span className="font-hand text-base md:text-lg text-ink-soft leading-tight rotate-[-1deg]">
                {s.subtitle}
              </span>
              <p className="font-mono text-[10px] leading-snug text-ink-soft mt-1">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Chapter>
  );
}
