import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { CHAPTERS, type ChapterId, type RoomId } from './chapters';

export interface WorldState {
  progress: number;
  cameraX: number;
  worldWidth: number;
  viewportWidth: number;
  viewportHeight: number;
  currentChapter: ChapterId;
  chapterProgress: number;
}

type Subscriber = (s: WorldState) => void;

interface WorldContextValue {
  stateRef: React.MutableRefObject<WorldState>;
  subscribe: (fn: Subscriber) => () => void;
  publish: (state: WorldState) => void;
  chapterOffsets: Record<ChapterId, { start: number; end: number }>;
  ready: boolean;
  setReady: (r: boolean) => void;

  /** Which door is currently being hovered (if any). Character reacts. */
  hoveredDoor: ChapterId | null;
  setHoveredDoor: (id: ChapterId | null) => void;

  /** Which room is currently open. Controlled by URL hash. */
  openRoom: RoomId | null;
  openRoomById: (id: RoomId, origin?: { x: string; y: string }) => void;
  closeRoom: () => void;
  /** Screen origin (x/y in CSS length) for the door transition, if any. */
  transitionOrigin: { x: string; y: string } | null;
}

const WorldContext = createContext<WorldContextValue | null>(null);

const defaultState: WorldState = {
  progress: 0,
  cameraX: 0,
  worldWidth: 0,
  viewportWidth: 0,
  viewportHeight: 0,
  currentChapter: CHAPTERS[0].id,
  chapterProgress: 0,
};

const ROOM_IDS: RoomId[] = ['projects', 'experience', 'experiments'];

function readHashRoom(): RoomId | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.replace(/^#/, '');
  return (ROOM_IDS as string[]).includes(hash) ? (hash as RoomId) : null;
}

export function WorldProvider({ children }: { children: ReactNode }) {
  const stateRef = useRef<WorldState>({ ...defaultState });
  const subscribers = useRef(new Set<Subscriber>());
  const [ready, setReady] = useState(false);
  const [hoveredDoor, setHoveredDoor] = useState<ChapterId | null>(null);
  const [openRoom, setOpenRoom] = useState<RoomId | null>(() => readHashRoom());
  const [transitionOrigin, setTransitionOrigin] = useState<{ x: string; y: string } | null>(null);

  // React to browser hash changes (back/forward, direct links)
  useEffect(() => {
    const onHash = () => setOpenRoom(readHashRoom());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const openRoomById = useCallback((id: RoomId, origin?: { x: string; y: string }) => {
    if (origin) setTransitionOrigin(origin);
    window.location.hash = id;
  }, []);
  const closeRoom = useCallback(() => {
    // Clear hash without triggering a scroll jump.
    history.pushState('', '', window.location.pathname + window.location.search);
    setOpenRoom(null);
  }, []);

  const subscribe = useCallback((fn: Subscriber) => {
    subscribers.current.add(fn);
    fn(stateRef.current);
    return () => {
      subscribers.current.delete(fn);
    };
  }, []);

  const publish = useCallback((state: WorldState) => {
    stateRef.current = state;
    subscribers.current.forEach((fn) => fn(state));
  }, []);

  const chapterOffsets = useMemo(() => {
    const totalWeight = CHAPTERS.reduce((s, c) => s + c.widthVW, 0);
    let acc = 0;
    const result: Record<string, { start: number; end: number }> = {};
    for (const c of CHAPTERS) {
      const start = acc / totalWeight;
      acc += c.widthVW;
      const end = acc / totalWeight;
      result[c.id] = { start, end };
    }
    return result as Record<ChapterId, { start: number; end: number }>;
  }, []);

  return (
    <WorldContext.Provider
      value={{
        stateRef,
        subscribe,
        publish,
        chapterOffsets,
        ready,
        setReady,
        hoveredDoor,
        setHoveredDoor,
        openRoom,
        openRoomById,
        closeRoom,
        transitionOrigin,
      }}
    >
      {children}
    </WorldContext.Provider>
  );
}

export function useWorld() {
  const ctx = useContext(WorldContext);
  if (!ctx) throw new Error('useWorld must be used within WorldProvider');
  return ctx;
}

export function useWorldSubscription(fn: (s: WorldState) => void) {
  const { subscribe } = useWorld();
  const fnRef = useRef(fn);
  fnRef.current = fn;
  useEffect(() => {
    return subscribe((s) => fnRef.current(s));
  }, [subscribe]);
}
