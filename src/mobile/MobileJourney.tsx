import { MobileSection } from './MobileSection';

interface Stop {
  n: string;
  title: string;
  subtitle: string;
  body: string;
}

const STOPS: Stop[] = [
  { n: '01', title: 'Curiosity',   subtitle: 'Robotics & Automation',       body: 'Technical school at IFES — industrial automation and robotics.' },
  { n: '02', title: 'First IT',    subtitle: 'Learning how things break',    body: 'CREA-ES · users, access, internal systems, day-to-day support.' },
  { n: '03', title: 'Systems',     subtitle: 'Seeing the bigger picture',    body: 'Nexa · Microsoft 365, Active Directory, endpoints.' },
  { n: '04', title: 'Automation',  subtitle: 'Making repetitive work disappear', body: 'Vale · Power Apps, SharePoint, Power BI, Power Query, Power Automate.' },
  { n: '05', title: 'Development', subtitle: 'Building things from scratch', body: 'React, TypeScript, Next.js. Cineza, Bleek, Lenshigor.' },
  { n: '06', title: 'Next',        subtitle: 'More software. Less repetition.', body: 'Building software that solves real problems.' },
];

/**
 * Mobile journey — a vertical dashed road with numbered stops. Portrait-
 * friendly rewrite of the desktop meandering timeline.
 */
export function MobileJourney() {
  return (
    <MobileSection chapterId="journey" className="py-16 px-6" ariaLabel="Journey">
      <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.07</span>
        <span className="h-[1px] w-10 bg-ink/25" />
        <span>road so far</span>
      </div>

      <h2
        className="mt-5 font-display font-black leading-[0.9] tracking-tightest text-ink"
        style={{ fontSize: 'clamp(2rem, 10vw, 3.4rem)' }}
      >
        one foot
        <br />
        <span className="italic font-medium">in front of the other.</span>
      </h2>

      <ol className="mt-10 relative pl-8">
        {/* Dashed road */}
        <span
          className="absolute left-2 top-2 bottom-2 w-[2px]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, #141210 0 6px, transparent 6px 14px)',
          }}
        />
        {STOPS.map((s) => (
          <li key={s.n} className="relative mb-8 last:mb-0">
            {/* Milestone dot */}
            <span
              className="absolute -left-[26px] top-1 w-[14px] h-[14px] rounded-full bg-paper-light border-[2px] border-ink"
              style={{ filter: 'url(#hand-wobble)' }}
            />
            <span
              className="absolute -left-[19px] top-[8px] w-[3px] h-[3px] rounded-full bg-ink"
            />
            <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-mute">
              {s.n}
            </div>
            <div className="font-display font-black text-xl leading-tight tracking-tightest text-ink">
              {s.title}
            </div>
            <div className="font-hand text-base text-ink-soft leading-tight rotate-[-1deg]">
              {s.subtitle}
            </div>
            <p className="mt-1 font-mono text-[11px] leading-snug text-ink-soft">
              {s.body}
            </p>
          </li>
        ))}
      </ol>
    </MobileSection>
  );
}
