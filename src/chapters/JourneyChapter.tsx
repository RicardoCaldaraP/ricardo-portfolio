import { Chapter } from '@/world/Chapter';
import { useLang, type L } from '@/i18n';

interface Stop {
  n: string;
  title: L;
  subtitle: L;
  body: L;
  x: number;
  y: number;
}

/**
 * Six milestones plotted along a wavy road inside the viewBox. Dots
 * rise toward the end — the "arrival" beat lands at the last stop.
 */
const STOPS: Stop[] = [
  {
    n: '01', x: 90, y: 100,
    title: { en: 'Curiosity', pt: 'Curiosidade' },
    subtitle: { en: 'Robotics & Automation', pt: 'Robótica e automação' },
    body: {
      en: 'Technical school at IFES — industrial automation and robotics. Where the "I wonder how this works" started to turn into "I want to build one."',
      pt: 'Curso técnico no IFES — automação industrial e robótica. Onde o "como será que isso funciona?" começou a virar "quero construir um".',
    },
  },
  {
    n: '02', x: 290, y: 90,
    title: { en: 'First IT', pt: 'Primeiro emprego em TI' },
    subtitle: { en: 'Learning how things break', pt: 'Aprendendo como as coisas quebram' },
    body: {
      en: 'CREA-ES — users, access, internal systems, day-to-day support. First Python automations for repetitive tasks.',
      pt: 'CREA-ES — usuários, acessos, sistemas internos, suporte no dia a dia. Primeiras automações em Python para tarefas repetitivas.',
    },
  },
  {
    n: '03', x: 490, y: 78,
    title: { en: 'Systems', pt: 'Sistemas' },
    subtitle: { en: 'Seeing the bigger picture', pt: 'Vendo o todo' },
    body: {
      en: 'Nexa — Microsoft 365, Active Directory, Exchange, endpoints. A corporate IT environment at scale.',
      pt: 'Nexa — Microsoft 365, Active Directory, Exchange, estações de trabalho. TI corporativa em escala.',
    },
  },
  {
    n: '04', x: 690, y: 65,
    title: { en: 'Automation', pt: 'Automação' },
    subtitle: { en: 'Making repetitive work disappear', pt: 'Fazendo o trabalho repetitivo sumir' },
    body: {
      en: 'Vale — Power Apps, SharePoint, Power BI, Power Query, Power Automate, PHP tools — turning manual workflows into things people actually use.',
      pt: 'Vale — Power Apps, SharePoint, Power BI, Power Query, Power Automate, ferramentas em PHP — transformando processos manuais em coisas que as pessoas usam de verdade.',
    },
  },
  {
    n: '05', x: 890, y: 48,
    title: { en: 'Development', pt: 'Desenvolvimento' },
    subtitle: { en: 'Building things from scratch', pt: 'Construindo do zero' },
    body: {
      en: 'React, TypeScript, Next.js, REST APIs, databases. Cineza, Bleek, Lenshigor, Concurso Capixaba — small products that shipped.',
      pt: 'React, TypeScript, Next.js, APIs REST, bancos de dados. Cineza, Bleek, Lenshigor, Concurso Capixaba — pequenos produtos que foram pro ar.',
    },
  },
  {
    n: '06', x: 1090, y: 28,
    title: { en: 'Next', pt: 'Próximo' },
    subtitle: { en: 'More software. Less repetition.', pt: 'Mais software. Menos repetição.' },
    body: {
      en: 'Building software that solves real problems — with enough curiosity to keep exploring what comes next.',
      pt: 'Construir software que resolve problemas reais — com curiosidade suficiente pra continuar explorando o que vem depois.',
    },
  },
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
  const { t } = useLang();
  return (
    <Chapter id="journey" className="relative">
      <div className="absolute top-[9vh] left-[6vw] flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.07</span>
        <span className="h-[1px] w-16 bg-ink/25" />
        <span>{t({ en: 'the road so far', pt: 'o caminho até aqui' })}</span>
      </div>

      <h2
        className="absolute top-[14vh] left-[6vw] font-display font-black leading-[0.9] tracking-tightest text-ink"
        style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)' }}
      >
        {t({
          en: <>one foot<br /><span className="italic font-medium">in front of the other.</span></>,
          pt: <>um passo<br /><span className="italic font-medium">de cada vez.</span></>,
        })}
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
                {t(s.title)}
              </span>
              <span className="font-hand text-base md:text-lg text-ink-soft leading-tight rotate-[-1deg]">
                {t(s.subtitle)}
              </span>
              <p className="font-mono text-[10px] leading-snug text-ink-soft mt-1">
                {t(s.body)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Chapter>
  );
}
