import { SvgDefs } from './components/illustrations/SvgDefs';
import { Character } from './components/character';
import { Arrow, DashedLine } from './components/illustrations/HandDrawn';
import { useLang } from './i18n';

/**
 * 404 page — a torn sketchbook page. Same paper aesthetic, same character.
 * Renders when window.location.pathname is not "/" (see App.tsx).
 */
export function NotFoundPage() {
  const { t } = useLang();
  return (
    <>
      <SvgDefs />
      <main className="relative min-h-[100svh] flex items-center justify-center px-6 py-16">
        <div className="max-w-2xl w-full text-center flex flex-col items-center gap-6">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
            <span className="text-ink">Ch.??</span>
            <span className="h-[1px] w-16 bg-ink/25" />
            <span>{t({ en: 'a torn page', pt: 'uma página rasgada' })}</span>
          </div>

          {/* Torn page illustration */}
          <div className="relative w-full max-w-md">
            <svg
              viewBox="0 0 400 260"
              className="w-full h-auto"
              style={{ filter: 'url(#hand-wobble-lg)' }}
              aria-hidden="true"
            >
              {/* Ripped paper — jagged top edge */}
              <path
                d="M 20 40 L 40 30 L 60 42 L 80 28 L 108 36 L 130 26 L 150 42 L 176 30 L 202 40 L 230 26 L 258 42 L 286 30 L 310 40 L 336 28 L 358 42 L 380 30
                   L 380 240 L 20 240 Z"
                fill="#faf6ea"
                stroke="#141210"
                strokeWidth="2"
              />
              {/* Ruled lines like a notebook */}
              <line x1="40" y1="80" x2="360" y2="80" stroke="#141210" strokeOpacity="0.15" strokeWidth="1" />
              <line x1="40" y1="110" x2="360" y2="110" stroke="#141210" strokeOpacity="0.15" strokeWidth="1" />
              <line x1="40" y1="140" x2="360" y2="140" stroke="#141210" strokeOpacity="0.15" strokeWidth="1" />
              <line x1="40" y1="170" x2="360" y2="170" stroke="#141210" strokeOpacity="0.15" strokeWidth="1" />
              <line x1="40" y1="200" x2="360" y2="200" stroke="#141210" strokeOpacity="0.15" strokeWidth="1" />
              {/* Big 404 */}
              <text
                x="200"
                y="180"
                textAnchor="middle"
                fontFamily="'Fraunces', Georgia, serif"
                fontSize="130"
                fontWeight="900"
                fill="#141210"
              >
                404
              </text>
            </svg>
          </div>

          <h1
            className="font-display font-black leading-[0.95] tracking-tightest text-ink"
            style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)' }}
          >
            {t({ en: 'This page was torn out of the sketchbook.', pt: 'Esta página foi arrancada do caderno.' })}
          </h1>

          <p className="font-hand text-2xl text-ink-soft rotate-[-1deg] max-w-md">
            {t({ en: "Nothing to see here — but there's a whole walk waiting on the front page.", pt: 'Nada pra ver aqui — mas tem uma caminhada inteira esperando na página inicial.' })}
          </p>

          <a
            href="/"
            className="mt-2 inline-flex items-center gap-3 border-[2px] border-ink bg-paper-light px-6 py-3 font-display text-lg text-ink hover:bg-ink hover:text-paper-light transition-colors"
            style={{ filter: 'url(#hand-wobble)' }}
          >
            <span>{t({ en: 'Back to the walk', pt: 'Voltar pra caminhada' })}</span>
            <Arrow style={{ width: 40, height: 16 }} />
          </a>

          <div className="mt-8 flex items-end justify-center">
            <Character state="thinking" facing="right" height={200} />
          </div>

          <DashedLine style={{ width: '60%', height: 4 }} className="mt-2" />
        </div>
      </main>
    </>
  );
}
