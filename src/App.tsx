import { useEffect, useState } from 'react';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useIsMobile } from './hooks/useIsMobile';
import { SvgDefs } from './components/illustrations/SvgDefs';
import { Cursor } from './components/cursor/Cursor';
import { LoadingScreen } from './components/navigation/LoadingScreen';
import { DoorTransition } from './components/door/DoorTransition';
import { SoundToggle } from './components/audio/SoundToggle';
import { WorldProvider } from './world/WorldContext';
import { Rooms } from './rooms/Rooms';
import { DesktopApp } from './DesktopApp';
import { MobileApp } from './MobileApp';
import { NotFoundPage } from './NotFoundPage';

/** Any path other than these renders the 404 screen. */
const VALID_PATHS = new Set(['/', '/index.html']);

function isValidPath(): boolean {
  if (typeof window === 'undefined') return true;
  return VALID_PATHS.has(window.location.pathname);
}

export default function App() {
  useSmoothScroll();
  const isMobile = useIsMobile();
  const [valid, setValid] = useState(isValidPath);

  // Update on back/forward — with vercel.json SPA rewrite, all URLs serve
  // this app, so browser navigation between /foo and / needs a re-check.
  useEffect(() => {
    const onPop = () => setValid(isValidPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  if (!valid) return <NotFoundPage />;

  return (
    <WorldProvider>
      <SvgDefs />
      <LoadingScreen />
      {!isMobile && <Cursor />}
      <SoundToggle />
      {isMobile ? <MobileApp /> : <DesktopApp />}
      <Rooms />
      <DoorTransition />
    </WorldProvider>
  );
}
