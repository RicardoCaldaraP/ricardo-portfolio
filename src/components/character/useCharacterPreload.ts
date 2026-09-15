import { useEffect, useState } from 'react';
import { poses } from './poses';

/**
 * Preloads every character PNG in parallel so the first pose swap after
 * boot is instant. Returns `ready` once every image has decoded.
 */
export function useCharacterPreload() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const urls = Object.values(poses).map((p) => p.url);

    Promise.all(
      urls.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => resolve();
            img.src = src;
          }),
      ),
    ).then(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return ready;
}
