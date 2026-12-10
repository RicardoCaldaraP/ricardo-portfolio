import { MobileSection } from './MobileSection';
import { useLang, type L } from '@/i18n';

interface Stop {
  n: string;
  title: L;
  subtitle: L;
  body: L;
}

const STOPS: Stop[] = [
  { n: '01', title: { en: 'Curiosity', pt: 'Curiosidade' }, subtitle: { en: 'Robotics & Automation', pt: 'Robótica e automação' }, body: { en: 'Technical school at IFES — industrial automation and robotics.', pt: 'Curso técnico no IFES — automação industrial e robótica.' } },
  { n: '02', title: { en: 'First IT', pt: 'Primeiro emprego em TI' }, subtitle: { en: 'Learning how things break', pt: 'Aprendendo como as coisas quebram' }, body: { en: 'CREA-ES · users, access, internal systems, day-to-day support.', pt: 'CREA-ES · usuários, acessos, sistemas internos, suporte no dia a dia.' } },
  { n: '03', title: { en: 'Systems', pt: 'Sistemas' }, subtitle: { en: 'Seeing the bigger picture', pt: 'Vendo o todo' }, body: { en: 'Nexa · Microsoft 365, Active Directory, endpoints.', pt: 'Nexa · Microsoft 365, Active Directory, estações de trabalho.' } },
  { n: '04', title: { en: 'Automation', pt: 'Automação' }, subtitle: { en: 'Making repetitive work disappear', pt: 'Fazendo o trabalho repetitivo sumir' }, body: { en: 'Vale · Power Apps, SharePoint, Power BI, Power Query, Power Automate.', pt: 'Vale · Power Apps, SharePoint, Power BI, Power Query, Power Automate.' } },
  { n: '05', title: { en: 'Development', pt: 'Desenvolvimento' }, subtitle: { en: 'Building things from scratch', pt: 'Construindo do zero' }, body: { en: 'React, TypeScript, Next.js. Cineza, Bleek, Lenshigor, Concurso Capixaba.', pt: 'React, TypeScript, Next.js. Cineza, Bleek, Lenshigor, Concurso Capixaba.' } },
  { n: '06', title: { en: 'Next', pt: 'Próximo' }, subtitle: { en: 'More software. Less repetition.', pt: 'Mais software. Menos repetição.' }, body: { en: 'Building software that solves real problems.', pt: 'Construir software que resolve problemas reais.' } },
];

/**
 * Mobile journey — a vertical dashed road with numbered stops. Portrait-
 * friendly rewrite of the desktop meandering timeline.
 */
export function MobileJourney() {
  const { t } = useLang();
  return (
    <MobileSection chapterId="journey" className="py-16 px-6" ariaLabel={t({ en: 'Journey', pt: 'Trajetória' })}>
      <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.07</span>
        <span className="h-[1px] w-10 bg-ink/25" />
        <span>{t({ en: 'road so far', pt: 'caminho até aqui' })}</span>
      </div>

      <h2
        className="mt-5 font-display font-black leading-[0.9] tracking-tightest text-ink"
        style={{ fontSize: 'clamp(2rem, 10vw, 3.4rem)' }}
      >
        {t({
          en: <>one foot<br /><span className="italic font-medium">in front of the other.</span></>,
          pt: <>um passo<br /><span className="italic font-medium">de cada vez.</span></>,
        })}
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
              {t(s.title)}
            </div>
            <div className="font-hand text-base text-ink-soft leading-tight rotate-[-1deg]">
              {t(s.subtitle)}
            </div>
            <p className="mt-1 font-mono text-[11px] leading-snug text-ink-soft">
              {t(s.body)}
            </p>
          </li>
        ))}
      </ol>
    </MobileSection>
  );
}
