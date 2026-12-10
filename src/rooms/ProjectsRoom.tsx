import { useState } from 'react';
import { Room } from './Room';
import { projects, statusLabel, type Project } from '@/data/projects';
import { useLang } from '@/i18n';
import { Character } from '@/components/character';
import { Arrow, DashedLine } from '@/components/illustrations/HandDrawn';

/**
 * The Projects room. Each station uses the project's real screenshot
 * mounted inside a hand-drawn "device" frame (CRT / drafting sheet /
 * camera viewfinder). Clicking a card opens a detail modal with
 * description, tech, features and the same screenshot at full size.
 */
export function ProjectsRoom() {
  const [expanded, setExpanded] = useState<Project['slug'] | null>(null);
  const currentProject = expanded ? projects.find((p) => p.slug === expanded) ?? null : null;
  const { t } = useLang();

  return (
    <Room
      title={t({ en: 'Projects', pt: 'Projetos' })}
      subtitle={t({ en: 'four small products', pt: 'quatro pequenos produtos' })}
      chapter="III"
    >
      <div data-lenis-prevent className="relative w-full h-full flex flex-col overflow-y-auto">
        <div className="px-6 md:px-14 flex items-center gap-4 mt-2">
          <DashedLine style={{ width: 120, height: 4 }} />
          <p className="font-hand text-xl md:text-2xl text-ink-soft rotate-[-1.5deg]">
            {t({ en: 'hover · click · open', pt: 'passe o mouse · clique · abra' })}
          </p>
        </div>

        <div className="flex-1 flex flex-col md:flex-row items-center md:items-end justify-around gap-12 md:gap-6 px-6 md:pl-14 md:pr-48 pt-8 md:pt-0 pb-24 md:pb-32">
          {projects.map((p, i) => (
            <Station
              key={p.slug}
              project={p}
              index={i}
              onOpen={() => setExpanded(p.slug)}
            />
          ))}
        </div>

        <div
          className="hidden md:block absolute pointer-events-none"
          style={{ right: 40, bottom: 0 }}
        >
          <Character state="pointing" facing="left" height={280} />
        </div>
      </div>

      {currentProject && <DetailPanel project={currentProject} onClose={() => setExpanded(null)} />}
    </Room>
  );
}

interface StationProps {
  project: Project;
  index: number;
  onOpen: () => void;
}

function Station({ project, index, onOpen }: StationProps) {
  const { t } = useLang();
  return (
    <div className="relative flex flex-col items-center max-w-[380px] md:max-w-[300px] w-full">
      <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute mb-3 text-center">
        · 0{index + 1} · {t(project.category)}
      </div>

      <button
        onClick={onOpen}
        data-cursor="OPEN"
        className="relative group focus:outline-none w-full"
      >
        {project.slug === 'cineza' && <CrtFrame image={project.image} />}
        {project.slug === 'bleek' && <SheetFrame image={project.image} />}
        {project.slug === 'lenshigor' && <ViewfinderFrame image={project.image} />}
        {project.slug === 'concurso-capixaba' && <BoardFrame image={project.image} />}
      </button>

      <h3
        className="mt-4 font-display font-black text-ink leading-none tracking-tightest text-center"
        style={{ fontSize: 'clamp(1.8rem, 2.6vw, 2.5rem)' }}
      >
        {project.title}
      </h3>
      <p className="mt-2 font-hand text-2xl text-ink-soft rotate-[-1.5deg] text-center">
        {t(project.tagline)}
      </p>

      <ul className="mt-4 flex flex-wrap justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
        {project.technologies.slice(0, 4).map((t) => (
          <li key={t} className="border border-ink/25 px-2 py-0.5 rounded-[2px]">
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-ink-mute">
        <Arrow style={{ width: 32, height: 12 }} />
        <button
          onClick={onOpen}
          data-cursor="OPEN"
          className="pointer-events-auto hover:text-ink transition-colors"
        >
          {t({ en: 'open details', pt: 'ver detalhes' })}
        </button>
      </div>
    </div>
  );
}

/* ------ Frames — each holds the real screenshot inside a hand-drawn device ------ */

function CrtFrame({ image }: { image: string | null }) {
  return (
    <div
      className="relative aspect-[4/3] w-full transition-transform duration-300 group-hover:-translate-y-1"
      style={{ filter: 'url(#hand-wobble)' }}
    >
      {/* CRT body */}
      <svg viewBox="0 0 340 260" className="absolute inset-0 w-full h-full">
        <rect x="20" y="206" width="300" height="20" fill="#faf6ea" stroke="#141210" strokeWidth="2" />
        <rect x="60" y="20" width="220" height="180" rx="8" fill="#faf6ea" stroke="#141210" strokeWidth="2.5" />
        <circle cx="272" cy="188" r="4" stroke="#141210" strokeWidth="1.4" fill="none" />
        <circle cx="256" cy="188" r="4" stroke="#141210" strokeWidth="1.4" fill="none" />
        <circle cx="80" cy="188" r="2.5" fill="#c94a3b" />
        <text x="170" y="196" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="8" letterSpacing="1" fill="#141210">
          CINEZA
        </text>
      </svg>
      {/* Screen — where the screenshot lives */}
      {image && (
        <div
          className="absolute overflow-hidden bg-[#0a0a0a]"
          style={{
            top: '12.3%',
            left: '21.2%',
            width: '57.6%',
            height: '53.9%',
            border: '1.2px solid #141210',
            borderRadius: 2,
          }}
        >
          <img
            src={image}
            alt="Cineza screenshot"
            className="w-full h-full object-cover object-left-top"
            draggable={false}
          />
        </div>
      )}
    </div>
  );
}

function SheetFrame({ image }: { image: string | null }) {
  return (
    <div
      className="relative aspect-[4/3] w-full transition-transform duration-300 group-hover:-translate-y-1"
      style={{ filter: 'url(#hand-wobble)' }}
    >
      <svg viewBox="0 0 360 260" className="absolute inset-0 w-full h-full">
        {/* Easel legs */}
        <path d="M 60 240 L 30 260" stroke="#141210" strokeWidth="2" strokeLinecap="round" />
        <path d="M 300 240 L 330 260" stroke="#141210" strokeWidth="2" strokeLinecap="round" />
        {/* Board frame */}
        <rect x="30" y="20" width="300" height="220" fill="#faf6ea" stroke="#141210" strokeWidth="2.5" />
        {/* Tape */}
        <rect x="150" y="12" width="60" height="14" fill="#e8c85b" opacity="0.85" stroke="#141210" strokeWidth="0.6" />
      </svg>
      {image && (
        <div
          className="absolute overflow-hidden bg-[#0a0a0a]"
          style={{
            top: '11.5%',
            left: '10.2%',
            width: '79.6%',
            height: '77%',
            border: '1.5px solid #141210',
          }}
        >
          <img
            src={image}
            alt="Bleek screenshot"
            className="w-full h-full object-cover object-left-top"
            draggable={false}
          />
        </div>
      )}
    </div>
  );
}

function ViewfinderFrame({ image }: { image: string | null }) {
  return (
    <div
      className="relative aspect-[4/3] w-full transition-transform duration-300 group-hover:-translate-y-1"
      style={{ filter: 'url(#hand-wobble)' }}
    >
      {/* Camera body */}
      <svg viewBox="0 0 340 260" className="absolute inset-0 w-full h-full">
        {/* Body */}
        <rect x="10" y="14" width="320" height="232" rx="10" fill="#faf6ea" stroke="#141210" strokeWidth="2.5" />
        {/* Top dial */}
        <circle cx="46" cy="6" r="12" fill="#faf6ea" stroke="#141210" strokeWidth="2" />
        {/* Viewfinder eyepiece bump */}
        <rect x="130" y="0" width="80" height="16" rx="3" fill="#faf6ea" stroke="#141210" strokeWidth="2" />
        {/* Screen bezel */}
        <rect x="20" y="26" width="236" height="208" rx="4" fill="#141210" stroke="#141210" strokeWidth="2" />
        {/* Right control column */}
        <g stroke="#141210" strokeWidth="1.5" fill="#faf6ea">
          <circle cx="292" cy="46" r="12" />
          <text x="292" y="50" fontFamily="JetBrains Mono" fontSize="9" fill="#141210" textAnchor="middle">M</text>
          <rect x="278" y="72" width="28" height="18" rx="2" />
          <text x="292" y="85" fontFamily="JetBrains Mono" fontSize="7" fill="#141210" textAnchor="middle">MENU</text>
          {/* D-pad */}
          <circle cx="292" cy="130" r="20" />
          <path d="M 292 116 L 288 122 L 296 122 Z" fill="#141210" stroke="none" />
          <path d="M 292 144 L 288 138 L 296 138 Z" fill="#141210" stroke="none" />
          <path d="M 278 130 L 284 126 L 284 134 Z" fill="#141210" stroke="none" />
          <path d="M 306 130 L 300 126 L 300 134 Z" fill="#141210" stroke="none" />
          <circle cx="292" cy="130" r="4" fill="#141210" stroke="none" />
          <rect x="278" y="164" width="28" height="16" rx="2" />
          <text x="292" y="176" fontFamily="JetBrains Mono" fontSize="7" fill="#141210" textAnchor="middle">DEL</text>
          <rect x="278" y="188" width="28" height="16" rx="2" />
          <text x="292" y="200" fontFamily="JetBrains Mono" fontSize="7" fill="#141210" textAnchor="middle">▶</text>
        </g>
        {/* REC LED */}
        <circle cx="292" cy="222" r="3" fill="#c94a3b" />
        <text x="300" y="226" fontFamily="JetBrains Mono" fontSize="7" fill="#141210">REC</text>
      </svg>

      {/* Actual LCD content — the photo inside the bezel */}
      {image && (
        <div
          className="absolute overflow-hidden bg-[#0a0a0a]"
          style={{
            top: '10%',
            left: '5.9%',
            width: '69.4%',
            height: '80%',
            border: '1.5px solid #141210',
          }}
        >
          <img
            src={image}
            alt="Lenshigor screenshot"
            className="w-full h-full object-cover"
            draggable={false}
          />
          {/* Faint LCD overlay — camera HUD */}
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-2 md:p-3 text-paper-light">
            <div className="flex justify-between font-mono text-[7px] md:text-[8px] uppercase tracking-widest opacity-90">
              <span>f/1.8 · 1/250</span>
              <span>iso 400</span>
            </div>
            <div className="flex justify-between font-mono text-[7px] md:text-[8px] uppercase tracking-widest opacity-90">
              <span>1/1</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-red inline-block" />
                REC
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BoardFrame({ image }: { image: string | null }) {
  return (
    <div
      className="relative aspect-[4/3] w-full transition-transform duration-300 group-hover:-translate-y-1"
      style={{ filter: 'url(#hand-wobble)' }}
    >
      {/* Notice board — a cork board with a pinned "edital" */}
      <svg viewBox="0 0 340 260" className="absolute inset-0 w-full h-full">
        {/* Wall hook + string */}
        <path d="M 120 28 L 170 4 L 220 28" stroke="#141210" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <circle cx="170" cy="4" r="3" fill="#141210" />
        {/* Wooden frame */}
        <rect x="10" y="26" width="320" height="226" rx="4" fill="#faf6ea" stroke="#141210" strokeWidth="2.5" />
        <rect x="20" y="36" width="300" height="206" fill="#e9dcc0" stroke="#141210" strokeWidth="1.2" />
        {/* Little notes pinned around the main sheet */}
        <rect x="262" y="176" width="46" height="34" fill="#faf6ea" stroke="#141210" strokeWidth="1" transform="rotate(6 285 193)" />
        <line x1="268" y1="188" x2="300" y2="190" stroke="#141210" strokeOpacity="0.4" strokeWidth="1" />
        <line x1="268" y1="196" x2="294" y2="198" stroke="#141210" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="262" y="50" width="44" height="40" fill="#e8c85b" opacity="0.9" stroke="#141210" strokeWidth="1" transform="rotate(-5 284 70)" />
        <text x="284" y="74" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="8" fill="#141210" transform="rotate(-5 284 70)">ES</text>
        {/* Pins */}
        <circle cx="140" cy="44" r="4.5" fill="#c94a3b" stroke="#141210" strokeWidth="1" />
        <circle cx="285" cy="52" r="3.5" fill="#c94a3b" stroke="#141210" strokeWidth="1" />
      </svg>
      {image && (
        <div
          className="absolute overflow-hidden bg-white"
          style={{
            top: '17%',
            left: '9%',
            width: '66%',
            height: '72%',
            border: '1.5px solid #141210',
            transform: 'rotate(-1.2deg)',
          }}
        >
          <img
            src={image}
            alt="Concurso Capixaba screenshot"
            className="w-full h-full object-cover object-left-top"
            draggable={false}
          />
        </div>
      )}
    </div>
  );
}

function DetailPanel({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useLang();
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-12">
      <button
        aria-label={t({ en: 'Close detail', pt: 'Fechar detalhes' })}
        onClick={onClose}
        data-cursor="EXPLORE"
        className="absolute inset-0 bg-paper/90 backdrop-blur-sm animate-[fade_240ms_var(--easing-out)]"
      />
      <div
        data-lenis-prevent
        className="relative bg-paper-light border-[2.5px] border-ink w-full max-w-5xl max-h-[86vh] overflow-y-auto animate-[panel-in_360ms_var(--easing-out)]"
        style={{ filter: 'url(#hand-wobble)' }}
      >
        <div className="p-6 md:p-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute">
                {t(project.category)} · {project.year} · {t(statusLabel[project.status])}
              </div>
              <h3
                className="font-display font-black text-ink leading-none tracking-tightest mt-3"
                style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}
              >
                {project.title}
              </h3>
              <p className="font-hand text-2xl md:text-3xl text-ink-soft rotate-[-1.5deg] mt-3">
                {t(project.tagline)}
              </p>
            </div>
            <button
              onClick={onClose}
              data-cursor="EXPLORE"
              className="text-3xl font-display leading-none w-10 h-10 border border-ink flex items-center justify-center shrink-0"
              aria-label={t({ en: 'Close', pt: 'Fechar' })}
            >
              ×
            </button>
          </div>

          {/* Big screenshot */}
          {project.image && (
            <div
              className="mt-6 relative border border-ink/60 bg-[#0a0a0a] overflow-hidden"
              style={{ aspectRatio: '16 / 9' }}
            >
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                className="w-full h-full object-cover object-top"
                draggable={false}
              />
            </div>
          )}

          <p className="mt-6 font-display text-base md:text-lg text-ink-soft max-w-3xl leading-snug">
            {t(project.description)}
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute mb-2">
                {t({ en: 'technologies', pt: 'tecnologias' })}
              </div>
              <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
                {project.technologies.length ? (
                  project.technologies.map((t) => (
                    <span key={t} className="border border-ink/25 px-2 py-1 rounded-[2px] text-ink-soft">
                      {t}
                    </span>
                  ))
                ) : (
                  <span className="font-hand text-lg text-ink-mute rotate-[-1deg]">
                    {t({ en: 'stack not disclosed', pt: 'tecnologias não divulgadas' })}
                  </span>
                )}
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute mb-2">
                {t({ en: 'features', pt: 'funcionalidades' })}
              </div>
              <ul className="space-y-1 font-mono text-[11px] text-ink-soft">
                {t(project.features).map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-ink">·</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 items-center font-mono text-[11px] uppercase tracking-[0.22em]">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="border border-ink text-ink px-4 py-2 hover:bg-ink hover:text-paper-light transition-colors"
              >
                GitHub ↗
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="bg-ink text-paper-light px-4 py-2 hover:bg-ink-soft transition-colors"
              >
                {t({ en: 'Live', pt: 'Ver no ar' })} ↗
              </a>
            )}
            {!project.live && project.status === 'archived' && (
              <span className="font-hand text-lg text-ink-mute rotate-[-1deg]">
                {t({ en: '(no longer live)', pt: '(não está mais no ar)' })}
              </span>
            )}
            {!project.github && project.live && (
              <span className="font-hand text-lg text-ink-mute rotate-[-1deg] normal-case tracking-normal">
                {t({ en: '(code in a private repo)', pt: '(código em repositório privado)' })}
              </span>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes panel-in {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
