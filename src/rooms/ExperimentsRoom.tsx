import { Room } from './Room';
import { Character } from '@/components/character';
import { DashedLine, Spark } from '@/components/illustrations/HandDrawn';

/**
 * Experiments room — intentionally small. Holds a single Python/Data
 * card today; more entries will slot in as I build them.
 */
export function ExperimentsRoom() {
  return (
    <Room title="Experiments" subtitle="a folder of half-drawn ideas" chapter="VI">
      <div className="relative w-full h-full flex flex-col">
        <div className="px-8 md:px-14 flex items-center gap-4 mt-2">
          <DashedLine style={{ width: 120, height: 4 }} />
          <p className="font-hand text-2xl text-ink-soft rotate-[-1.5deg]">
            small things · one at a time
          </p>
        </div>

        <div className="flex-1 flex items-center justify-center px-8 md:px-14 pb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 w-full max-w-6xl">
            <ExperimentCard
              tag="01 · data"
              title="Python + Pandas"
              body="Small experiments involving data cleaning, transformation and analysis using Python and Pandas — the quiet work that makes the interesting work possible."
              stack={['Python', 'Pandas', 'CSV', 'Jupyter']}
              status="ongoing"
            />
            <ExperimentCard
              tag="02 · ??"
              title="soon"
              body="A slot waiting to be filled — an animation experiment, a small tool, a browser API poke, something worth sharing."
              stack={[]}
              status="planned"
              muted
            />
            <ExperimentCard
              tag="03 · ??"
              title="soon"
              body="Same as above — kept honest. When something is worth showing, it lands here."
              stack={[]}
              status="planned"
              muted
            />
          </div>
        </div>

        <div
          className="absolute pointer-events-none"
          style={{ right: 40, bottom: 0 }}
        >
          <Character state="thinking" facing="left" height={260} />
        </div>
      </div>
    </Room>
  );
}

interface CardProps {
  tag: string;
  title: string;
  body: string;
  stack: readonly string[];
  status: string;
  muted?: boolean;
}

function ExperimentCard({ tag, title, body, stack, status, muted }: CardProps) {
  return (
    <div
      className={`relative border-[2px] ${muted ? 'border-ink/30' : 'border-ink'} bg-paper-light p-6 flex flex-col gap-4`}
      style={{ filter: 'url(#hand-wobble)' }}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute">
          {tag}
        </span>
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.24em] ${muted ? 'text-ink-mute' : 'text-ink'}`}
        >
          {status}
        </span>
      </div>
      <h3
        className={`font-display font-black leading-none tracking-tightest ${muted ? 'text-ink-mute italic' : 'text-ink'}`}
        style={{ fontSize: 32 }}
      >
        {title}
      </h3>
      {stack.length > 0 && (
        <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
          {stack.map((s) => (
            <span key={s} className="border border-ink/25 px-2 py-1 rounded-[2px] text-ink-soft">
              {s}
            </span>
          ))}
        </div>
      )}
      <p className={`font-display text-base leading-snug ${muted ? 'text-ink-mute' : 'text-ink-soft'}`}>
        {body}
      </p>
      {!muted && (
        <div className="mt-auto flex items-center gap-2 font-hand text-lg text-ink-soft rotate-[-1deg]">
          <Spark style={{ width: 16, height: 16 }} />
          <span>the quiet work.</span>
        </div>
      )}
    </div>
  );
}
