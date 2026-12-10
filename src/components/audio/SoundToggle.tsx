import { useEffect, useRef, useState } from 'react';
import { sound, installAudioUnlock } from '@/lib/sound';
import { useLang } from '@/i18n';

const SFX_KEY = 'rc-sound-enabled';
const MUSIC_KEY = 'rc-music-enabled';
const VOLUME_KEY = 'rc-music-volume';

function readInitialSfx(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const stored = localStorage.getItem(SFX_KEY);
    if (stored === 'false') return false;
    if (stored === 'true') return true;
  } catch { /* ignore */ }
  return true;
}

function readInitialMusic(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const stored = localStorage.getItem(MUSIC_KEY);
    if (stored === 'true') return true;
    if (stored === 'false') return false;
  } catch { /* ignore */ }
  return false;
}

function readInitialVolume(): number {
  if (typeof window === 'undefined') return 0.2;
  try {
    const stored = localStorage.getItem(VOLUME_KEY);
    if (stored !== null) {
      const v = Number(stored);
      if (!Number.isNaN(v)) return Math.max(0, Math.min(1, v));
    }
  } catch { /* ignore */ }
  // Music defaults to 20% — comfortable background level
  return 0.2;
}

/**
 * Bottom-right audio controls.
 *
 * The music button is a pill that expands leftward on hover to reveal a
 * volume slider inside. The music icon stays anchored to the right so its
 * position is stable; only the pill's width and the slider's opacity
 * animate. A short hide buffer prevents the pill from collapsing while
 * the pointer travels from icon to slider.
 */
export function SoundToggle() {
  const [sfxOn, setSfxOn] = useState(readInitialSfx);
  const [musicOn, setMusicOn] = useState(readInitialMusic);
  const [volume, setVolume] = useState(readInitialVolume);
  const [hovered, setHovered] = useState(false);
  const { t } = useLang();
  const sfxMounted = useRef(false);
  const musicMounted = useRef(false);
  const volumeMounted = useRef(false);
  const hideTimerRef = useRef<number | null>(null);

  const enter = () => {
    if (hideTimerRef.current !== null) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    setHovered(true);
  };
  const leave = () => {
    if (hideTimerRef.current !== null) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => {
      setHovered(false);
      hideTimerRef.current = null;
    }, 220);
  };

  // Boot: unlock audio + apply stored preferences + register music URL
  useEffect(() => {
    installAudioUnlock();
    // If a music file exists at /audio/music.mp3, sound will use it; otherwise
    // it falls back to the built-in synthesized loop.
    sound.setPreferredMusicUrl('/audio/music.mp3');
    sound.setEnabled(readInitialSfx());
    sound.setMusicVolume(readInitialVolume());
    sound.setMusicEnabled(readInitialMusic());
  }, []);

  useEffect(() => {
    if (!sfxMounted.current) { sfxMounted.current = true; return; }
    sound.setEnabled(sfxOn);
    if (sfxOn) sound.playToggleClick();
    try { localStorage.setItem(SFX_KEY, sfxOn ? 'true' : 'false'); } catch { /* ignore */ }
  }, [sfxOn]);

  useEffect(() => {
    if (!musicMounted.current) { musicMounted.current = true; return; }
    sound.setMusicEnabled(musicOn);
    if (musicOn && sfxOn) sound.playToggleClick();
    try { localStorage.setItem(MUSIC_KEY, musicOn ? 'true' : 'false'); } catch { /* ignore */ }
  }, [musicOn, sfxOn]);

  useEffect(() => {
    if (!volumeMounted.current) { volumeMounted.current = true; return; }
    sound.setMusicVolume(volume);
    try { localStorage.setItem(VOLUME_KEY, String(volume)); } catch { /* ignore */ }
  }, [volume]);

  const expanded = musicOn && hovered;

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[75] flex flex-col gap-2 items-end">
      {/* Credits — always mounted, expands in sync with the pill via
          max-height + opacity transition. The pill itself stays put (its Y
          position is anchored via the SFX button at the bottom), so the
          credits appear to grow upward without shifting anything. */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-out ${
          expanded ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'
        }`}
        onMouseEnter={enter}
        onMouseLeave={leave}
      >
        <div className="max-w-[260px] text-right font-mono text-[9px] uppercase tracking-[0.18em] text-ink-mute leading-relaxed pb-1">
          <span className="normal-case tracking-normal font-hand text-sm">"Cabin Retreat"</span>
          <br />
          {t({ en: 'Music by', pt: 'Música de' })}{' '}
          <a
            href="https://pixabay.com/users/turning_pages-50915814/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=487558"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-ink/30 hover:decoration-ink text-ink transition-colors"
            tabIndex={expanded ? 0 : -1}
          >
            Turning Pages
          </a>
          {t({ en: ' from ', pt: ' no ' })}
          <a
            href="https://pixabay.com/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=487558"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-ink/30 hover:decoration-ink text-ink transition-colors"
            tabIndex={expanded ? 0 : -1}
          >
            Pixabay
          </a>
        </div>
      </div>

      {/* Music pill — collapsed = 44x44 circle around the button; expanded =
          the same button at the right + slider content absolutely positioned
          to its left. Absolute positioning avoids the flex-padding trap that
          was preventing the collapsed state from being exactly 44px. */}
      <div
        className="relative bg-paper-light/85 backdrop-blur-sm rounded-full overflow-hidden transition-[width] duration-300 ease-out"
        style={{
          height: 44,
          width: expanded ? 260 : 44,
          boxShadow: 'inset 0 0 0 1px rgba(20, 18, 16, 0.3)',
          filter: 'url(#hand-wobble)',
        }}
        onMouseEnter={enter}
        onMouseLeave={leave}
      >
        {/* Slider content — sits to the LEFT of the 44px-wide button area */}
        <div
          className={`absolute top-0 bottom-0 left-0 flex items-center gap-3 pl-4 pr-1 transition-opacity duration-200 ${
            expanded ? 'opacity-100 delay-100' : 'opacity-0'
          }`}
          style={{ right: 44 }}
        >
          <SmallMusicIcon />
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(volume * 100)}
            onChange={(e) => setVolume(Number(e.target.value) / 100)}
            aria-label={t({ en: 'Music volume', pt: 'Volume da música' })}
            className="volume-slider flex-1 h-1 rounded-full appearance-none cursor-none"
            tabIndex={expanded ? 0 : -1}
          />
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink-mute w-6 text-right shrink-0">
            {Math.round(volume * 100)}
          </span>
        </div>

        {/* Music icon button — always at right:0, always 44x44 */}
        <button
          type="button"
          onClick={() => setMusicOn((v) => !v)}
          aria-label={musicOn ? t({ en: 'Music on — click to stop', pt: 'Música ligada — clique para parar' }) : t({ en: 'Music off — click to play', pt: 'Música desligada — clique para tocar' })}
          aria-pressed={musicOn}
          data-cursor="EXPLORE"
          title={t({ en: 'Ambient music', pt: 'Música ambiente' })}
          className="absolute top-0 right-0 w-11 h-11 flex items-center justify-center text-ink hover:bg-paper-light rounded-full transition-colors"
        >
          {musicOn ? <MusicOnIcon /> : <MusicOffIcon />}
        </button>
      </div>

      {/* SFX button — separate below */}
      <button
        type="button"
        onClick={() => setSfxOn((v) => !v)}
        aria-label={sfxOn ? t({ en: 'Sound effects on — click to mute', pt: 'Efeitos sonoros ligados — clique para silenciar' }) : t({ en: 'Sound effects off — click to enable', pt: 'Efeitos sonoros desligados — clique para ligar' })}
        aria-pressed={sfxOn}
        data-cursor="EXPLORE"
        title={t({ en: 'Sound effects', pt: 'Efeitos sonoros' })}
        className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center bg-paper-light/80 backdrop-blur-sm border border-ink/30 rounded-full text-ink hover:bg-paper-light hover:border-ink transition-colors"
        style={{ filter: 'url(#hand-wobble)' }}
      >
        {sfxOn ? <SoundOnIcon /> : <SoundOffIcon />}
      </button>

      <style>{`
        .volume-slider::-webkit-slider-thumb {
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #141210;
          cursor: pointer;
          margin-top: -6px;
        }
        .volume-slider::-moz-range-thumb {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #141210;
          border: none;
          cursor: pointer;
        }
        .volume-slider::-webkit-slider-runnable-track {
          height: 2px;
          background: rgba(20, 18, 16, 0.25);
          border-radius: 2px;
        }
        .volume-slider::-moz-range-track {
          height: 2px;
          background: rgba(20, 18, 16, 0.25);
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
}

function SmallMusicIcon() {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  );
}

function SoundOnIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9v6h4l5 5V4L8 9H4z" />
      <path d="M16 8a5 5 0 0 1 0 8" />
      <path d="M19 5a9 9 0 0 1 0 14" />
    </svg>
  );
}

function SoundOffIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9v6h4l5 5V4L8 9H4z" />
      <line x1="17" y1="8" x2="22" y2="16" />
      <line x1="22" y1="8" x2="17" y2="16" />
    </svg>
  );
}

function MusicOnIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  );
}

function MusicOffIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
      <line x1="3" y1="3" x2="21" y2="21" />
    </svg>
  );
}
