import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

/**
 * Tiny i18n layer — two languages, no dependencies.
 *
 * Every piece of copy is written as `{ en, pt }` and picked with `t()`.
 * Initial language: `?lang=` in the URL → saved choice → browser language.
 */
export type Lang = 'en' | 'pt';
export type L<T = string> = { en: T; pt: T };

const STORAGE_KEY = 'rc-lang';

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'pt' || q === 'en') return q;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'pt' || stored === 'en') return stored;
  } catch { /* ignore */ }
  const nav = (navigator.languages?.[0] ?? navigator.language ?? '').toLowerCase();
  return nav.startsWith('pt') ? 'pt' : 'en';
}

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: <T>(v: L<T>) => T;
}

const Ctx = createContext<LangCtx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title =
      lang === 'pt'
        ? 'Ricardo Caldara — Software · Automação · Tecnologia Criativa'
        : 'Ricardo Caldara — Software · Automation · Creative Technology';
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem(STORAGE_KEY, l); } catch { /* ignore */ }
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', l);
        window.history.replaceState(window.history.state, '', url);
      }
    } catch { /* ignore */ }
  }, []);

  const t = useCallback(<T,>(v: L<T>) => v[lang], [lang]);

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useLang must be used within LangProvider');
  return ctx;
}

/** Small EN / PT switch used by both navs. */
export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={`flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.22em] ${className}`}
      role="group"
      aria-label={lang === 'pt' ? 'Idioma' : 'Language'}
    >
      {(['en', 'pt'] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span className="text-ink-mute">/</span>}
          <button
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            data-cursor="VIEW"
            className={`px-1 py-1 transition-colors ${lang === l ? 'text-ink underline underline-offset-4' : 'text-ink-mute hover:text-ink'}`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
