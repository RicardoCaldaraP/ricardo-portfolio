import { Chapter } from '@/world/Chapter';
import { StraightArrow, Spark } from '@/components/illustrations/HandDrawn';
import { useLang } from '@/i18n';

/**
 * Chapter 02 — a pause. A "note page" pinned in the world with the
 * short human introduction copy.
 */
export function IntroChapter() {
  const { t } = useLang();
  return (
    <Chapter id="intro" className="relative">
      <div className="absolute inset-0 flex flex-col justify-start pt-[9vh] px-[6vw] md:px-[8vw]">
        <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
          <span className="text-ink">Ch.02</span>
          <span className="h-[1px] w-16 bg-ink/25" />
          <span>{t({ en: 'who', pt: 'quem' })}</span>
        </div>

        <div className="relative mt-[3vh] md:mt-[4vh] max-w-[560px]">
          <div
            className="relative bg-paper-light border border-ink/25 p-5 md:p-8 pb-8 md:pb-10"
            style={{ filter: 'url(#paper-shadow)', transform: 'rotate(-1.3deg)' }}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute">
              {t({ en: 'a note to the reader', pt: 'um bilhete pra quem lê' })}
            </div>
            <h2
              className="mt-3 font-display font-bold leading-[0.95] tracking-tight text-ink"
              style={{ fontSize: 'clamp(1.6rem, 3.4vw, 3rem)' }}
            >
              {t({ en: <>I like building<br /> things.</>, pt: <>Eu gosto de<br /> construir coisas.</> })}
            </h2>
            <p className="mt-4 md:mt-5 font-display text-base md:text-lg text-ink-soft leading-snug">
              {t({
                en: "Not necessarily huge things, or things that need to change the world. Sometimes it's a small interface, a weird experiment, a script that saves someone a few minutes, or a tool that turns a frustrating routine into a simple one.",
                pt: 'Não necessariamente coisas enormes, nem que precisem mudar o mundo. Às vezes é uma interface pequena, um experimento estranho, um script que economiza alguns minutos de alguém ou uma ferramenta que transforma uma rotina chata numa simples.',
              })}
            </p>
            <p className="mt-3 md:mt-4 font-display text-sm md:text-lg text-ink-soft leading-snug">
              {t({
                en: "I'm studying Computer Science and learning by building — moving between software development, automation, data and whatever problem happens to be interesting enough to solve.",
                pt: 'Estudo Ciência da Computação e aprendo construindo — passando por desenvolvimento de software, automação, dados e qualquer problema que seja interessante o bastante pra resolver.',
              })}
            </p>
            <p className="mt-3 md:mt-4 font-display text-sm md:text-base text-ink-mute leading-snug italic">
              {t({ en: 'I care about how things work, but also about how they feel to use.', pt: 'Me importo com como as coisas funcionam, mas também com como é usá-las.' })}
            </p>

            <div className="mt-5 md:mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ink">
              <Spark style={{ width: 18, height: 18 }} />
              <span>Ricardo Caldara Pinto</span>
              <span className="text-ink-mute hidden md:inline">— Vila Velha, ES</span>
            </div>
          </div>

          <div className="hidden md:block absolute -right-[80px] top-6 rotate-[8deg] text-right w-40">
            <p className="font-hand text-2xl text-ink-soft">{t({ en: 'this note', pt: 'esse bilhete' })}</p>
            <p className="font-hand text-2xl text-ink-soft">{t({ en: 'is the whole pitch.', pt: 'é a apresentação toda.' })}</p>
            <StraightArrow
              className="ml-auto mt-1"
              style={{ width: 90, height: 24, transform: 'rotate(180deg)' }}
            />
          </div>
        </div>

        <div className="hidden md:block absolute right-[8vw] bottom-[16vh] rotate-[-2.5deg] max-w-[280px]">
          <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute mb-1">
            {t({ en: 'outside the code', pt: 'fora do código' })}
          </div>
          <p className="font-hand text-2xl text-ink-soft leading-tight">
            {t({
              en: 'usually somewhere between music, games, side projects and an unnecessarily detailed attempt to make something work.',
              pt: 'geralmente entre música, jogos, projetos paralelos e uma tentativa detalhada demais de fazer algo funcionar.',
            })}
          </p>
        </div>
      </div>
    </Chapter>
  );
}
