import { useEffect, useState } from 'react';
import { useCharacterPreload } from '@/components/character/useCharacterPreload';
import { useLang } from '@/i18n';

/**
 * Loading gate — held up while every character PNG preloads so the
 * first paint of the site is a walking character, not a broken image.
 * Fades out and unmounts once ready.
 */
export function LoadingScreen() {
  const ready = useCharacterPreload();
  const { t } = useLang();
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    if (!ready) return;
    // Small hold so the entry doesn't feel like a flash
    const t1 = setTimeout(() => setVisible(false), 320);
    const t2 = setTimeout(() => setMounted(false), 1000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [ready]);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-paper pointer-events-auto"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 640ms var(--easing-out)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
      aria-hidden={!visible}
    >
      <div className="flex flex-col items-center gap-8 px-6">
        <div className="font-display font-black text-3xl md:text-5xl tracking-tightest text-ink text-center">
          Ricardo Caldara
        </div>
        <div className="relative w-40 h-[1px] bg-ink/15 overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-1/3 bg-ink animate-[slide_1.2s_linear_infinite]" />
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute text-center">
          {t({ en: 'preparing the sketchbook', pt: 'preparando o caderno' })}
        </div>
      </div>
      <style>{`@keyframes slide { 0% { transform: translateX(-100%); } 100% { transform: translateX(400%); } }`}</style>
    </div>
  );
}
