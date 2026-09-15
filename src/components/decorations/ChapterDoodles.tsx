import type { CSSProperties, ReactNode } from 'react';
import type { ChapterId } from '@/world/chapters';
import { CodeSnippet } from './CodeSnippet';
import {
  CurlyBraces,
  AngleBrackets,
  TodoComment,
  ConsoleLog,
  TerminalPrompt,
  Semicolon,
  CursorClick,
  MonitorMini,
  CoffeeMug,
  MusicNote,
  Gamepad,
  HeartDoodle,
  QuestionCluster,
  StarSpark,
  Gear,
  Wrench,
  Flask,
  Bulb,
  CommandKey,
  CalendarMini,
  ClockDoodle,
  Compass,
  Mountains,
  Paperclip,
  Signature,
  EnvelopeMini,
  AtSymbol,
  Ruler,
  Folder,
} from './Doodles';

interface DoodleEntry {
  el: ReactNode;
  pos: CSSProperties;
  r?: number;
  o?: number;
  w?: number;
}

/** Higher opacity for code snippets so they read as margin notes. */
const CODE_OPACITY = 0.28;

/** Themed code jokes, in English — meant to feel like scribbles in the margins. */

const helloJoke = (
  <CodeSnippet
    lines={[
      '// coffee.first()',
      'console.log("hello, world");',
    ]}
    fontSize={11}
  />
);

const studyLoop = (
  <CodeSnippet
    lines={[
      'while True:',
      '    study()',
      '    procrastinate()',
      '    study()',
      '    procrastinate()',
      '',
      '    if graduation:',
      '        break',
    ]}
    fontSize={11}
  />
);

const projectsGitJoke = (
  <CodeSnippet
    lines={[
      'git commit -m "final"',
      'git commit -m "final v2"',
      'git commit -m "final FINAL"',
      '// (this is a lie)',
    ]}
    fontSize={11}
  />
);

const experienceJoke = (
  <CodeSnippet
    lines={[
      '// works on my machine',
      'try {',
      '    work()',
      '} finally {',
      '    coffee()',
      '}',
    ]}
    fontSize={11}
  />
);

const skillsJoke = (
  <CodeSnippet
    lines={[
      '$ npm run dev',
      '$ npm run build',
      '$ npm run cry',
    ]}
    fontSize={11}
  />
);

const experimentsJoke = (
  <CodeSnippet
    lines={[
      'if random() > 0.5:',
      '    it_works()',
      'else:',
      "    # don't ask",
      '    pass',
    ]}
    fontSize={11}
  />
);

const journeyJoke = (
  <CodeSnippet
    lines={[
      'while learning:',
      '    grow()',
    ]}
    fontSize={11}
  />
);

const resumeJoke = (
  <CodeSnippet
    lines={[
      '// senior developer',
      '// (in progress)',
    ]}
    fontSize={11}
  />
);

const contactJoke = (
  <CodeSnippet
    lines={[
      '// stackoverflow says hi',
      'sendEmail(you, me)',
    ]}
    fontSize={11}
  />
);

const bonusJokes = {
  onMyMachine: (
    <CodeSnippet lines={['// it worked five minutes ago']} fontSize={11} />
  ),
  ninetyNineBugs: (
    <CodeSnippet
      lines={[
        '# 99 bugs in the code',
        '# take one down, patch it',
        '# 127 bugs in the code',
      ]}
      fontSize={10}
    />
  ),
  sleep: (
    <CodeSnippet
      lines={[
        'def sleep():',
        "    raise NotImplementedError",
      ]}
      fontSize={11}
    />
  ),
  forcePush: <CodeSnippet lines={['$ git push --force  # oops']} fontSize={11} />,
  askChatGPT: (
    <CodeSnippet
      lines={[
        'if i_understand_this:',
        '    print("wow")',
        'else:',
        '    ask_chatgpt()',
      ]}
      fontSize={11}
    />
  ),
};

/**
 * Per-chapter doodle sets. Positions use vw/vh so they scale across
 * viewport sizes. Everything renders behind chapter content at low
 * opacity so it never competes.
 */
const SETS: Record<ChapterId, DoodleEntry[]> = {
  hero: [
    // CoffeeMug moved out of the "this is not a page" annotation zone
    { el: <CoffeeMug />,       pos: { top: '20%', left: '44vw' },  r: 8,  w: 68 },
    { el: <StarSpark />,       pos: { top: '18%', right: '22vw' }, r: -12, w: 44, o: 0.12 },
    { el: <TerminalPrompt />,  pos: { bottom: '32vh', right: '22vw' }, r: -4,  w: 90 },
    { el: <ConsoleLog />,      pos: { top: '36%', left: '38vw' },  r: -2,  w: 100, o: 0.08 },
    { el: <Semicolon />,       pos: { top: '32%', right: '4vw' },  r: 12, w: 22 },
    // Code joke — lower middle-right, empty area
    { el: helloJoke,           pos: { top: '72%', right: '26vw' }, r: -3, w: 210, o: CODE_OPACITY },
  ],

  intro: [
    { el: <QuestionCluster />, pos: { top: '14%', right: '30vw' }, r: -4, w: 76 },
    // MusicNote lowered to avoid brushing studyLoop's left edge in the top-right corner
    { el: <MusicNote />,       pos: { top: '34%', right: '12vw' }, r: 8,  w: 50 },
    { el: <Gamepad />,         pos: { top: '44%', right: '38vw' }, r: -6, w: 82 },
    { el: <HeartDoodle />,     pos: { top: '62%', left: '3vw' }, r: -14, w: 44 },
    { el: <Semicolon />,       pos: { top: '20%', left: '46vw' }, r: 6,  w: 22 },
    // The main study loop joke — Ricardo IS a CS student
    { el: studyLoop,           pos: { top: '18%', right: '4vw' }, r: -2, w: 210, o: CODE_OPACITY },
    { el: bonusJokes.askChatGPT, pos: { bottom: '6vh', left: '6vw' }, r: 2, w: 220, o: CODE_OPACITY },
  ],

  projects: [
    { el: <MonitorMini />,     pos: { top: '18%', right: '10vw' }, r: -6, w: 78 },
    { el: <CursorClick />,     pos: { top: '52%', right: '22vw' }, r: 8, w: 54 },
    { el: <CurlyBraces />,     pos: { top: '30%', left: '48vw' }, r: -8, w: 72, o: 0.11 },
    { el: <TodoComment />,     pos: { bottom: '34vh', left: '8vw' }, r: -3, w: 130 },
    // AngleBrackets moved from center-bottom (was hugging the door) to upper-mid
    { el: <AngleBrackets />,   pos: { top: '22%', left: '42vw' }, r: 4, w: 80, o: 0.08 },
    { el: projectsGitJoke,     pos: { top: '60%', right: '6vw' }, r: 2, w: 220, o: CODE_OPACITY },
    { el: bonusJokes.forcePush, pos: { bottom: '18vh', right: '30vw' }, r: -2, w: 210, o: CODE_OPACITY },
  ],

  experience: [
    { el: <CalendarMini />,    pos: { top: '20%', right: '10vw' }, r: -6, w: 74 },
    { el: <ClockDoodle />,     pos: { top: '52%', right: '28vw' }, r: 10, w: 62 },
    { el: <Folder />,          pos: { top: '30%', left: '42vw' }, r: -8, w: 78 },
    // Compass moved from the right side (was being drawn over by the "// works on my machine" snippet)
    { el: <Compass />,         pos: { top: '24%', right: '34vw' }, r: 6, w: 66, o: 0.10 },
    { el: experienceJoke,      pos: { top: '62%', right: '4vw' }, r: 2, w: 210, o: CODE_OPACITY },
    { el: bonusJokes.onMyMachine, pos: { bottom: '10vh', left: '10vw' }, r: -3, w: 240, o: CODE_OPACITY },
  ],

  skills: [
    { el: <Gear />,            pos: { top: '18%', right: '12vw' }, r: 0,  w: 74 },
    { el: <Wrench />,          pos: { top: '46%', right: '28vw' }, r: 42, w: 66 },
    { el: <CurlyBraces />,     pos: { top: '32%', right: '46vw' }, r: 8,  w: 60, o: 0.10 },
    { el: <CommandKey />,      pos: { bottom: '22vh', right: '10vw' }, r: -6, w: 62 },
    { el: <AngleBrackets />,   pos: { bottom: '18vh', left: '20vw' }, r: -3, w: 90, o: 0.08 },
    { el: <Semicolon />,       pos: { top: '22%', left: '40vw' }, r: 12, w: 20 },
    // skillsJoke moved from top 4vh (behind nav) to bottom, safely below the post-its grid
    { el: skillsJoke,          pos: { bottom: '6vh', right: '6vw' }, r: -1, w: 180, o: CODE_OPACITY },
  ],

  experiments: [
    { el: <Flask />,           pos: { top: '16%', right: '10vw' }, r: -8, w: 66 },
    { el: <Bulb />,            pos: { top: '48%', right: '24vw' }, r: 10, w: 58 },
    { el: <QuestionCluster />, pos: { bottom: '30vh', right: '12vw' }, r: -4, w: 80 },
    { el: <StarSpark />,       pos: { top: '28%', left: '44vw' }, r: 14, w: 36, o: 0.12 },
    { el: <Gear />,            pos: { top: '58%', left: '8vw' }, r: -12, w: 54, o: 0.08 },
    { el: experimentsJoke,     pos: { bottom: '12vh', left: '8vw' }, r: -2, w: 220, o: CODE_OPACITY },
    // "99 bugs" bumped left so it doesn't sit under the question-mark cluster on the right
    { el: bonusJokes.ninetyNineBugs, pos: { top: '62%', right: '34vw' }, r: 3, w: 200, o: CODE_OPACITY },
  ],

  journey: [
    { el: <Compass />,         pos: { top: '18%', right: '10vw' }, r: -8, w: 78 },
    { el: <Mountains />,       pos: { top: '24%', right: '26vw' }, r: 0, w: 130, o: 0.10 },
    { el: <StarSpark />,       pos: { top: '14%', left: '52vw' }, r: 12, w: 34, o: 0.13 },
    { el: <ClockDoodle />,     pos: { top: '50%', right: '38vw' }, r: -6, w: 58, o: 0.08 },
    { el: journeyJoke,         pos: { top: '10vh', right: '6vw' }, r: 2, w: 160, o: CODE_OPACITY },
    { el: bonusJokes.sleep,    pos: { bottom: '10vh', right: '30vw' }, r: -3, w: 240, o: CODE_OPACITY },
  ],

  resume: [
    { el: <Paperclip />,       pos: { top: '20%', right: '12vw' }, r: -18, w: 32 },
    { el: <Signature />,       pos: { bottom: '10vh', left: '18vw' }, r: -3, w: 140, o: 0.11 },
    { el: <Folder />,          pos: { top: '58%', right: '10vw' }, r: 8, w: 78 },
    { el: <Ruler />,           pos: { top: '30%', left: '30vw' }, r: 4, w: 130, o: 0.08 },
    { el: resumeJoke,          pos: { top: '10vh', right: '8vw' }, r: -2, w: 170, o: CODE_OPACITY },
  ],

  contact: [
    { el: <EnvelopeMini />,    pos: { top: '18%', right: '46vw' }, r: -8, w: 76 },
    // AtSymbol moved out of the contact card zone (right 6vw, max-w 380px)
    { el: <AtSymbol />,        pos: { top: '62%', left: '28vw' }, r: 6, w: 66, o: 0.11 },
    { el: <HeartDoodle />,     pos: { bottom: '30vh', left: '50vw' }, r: 10, w: 42 },
    { el: <Signature />,       pos: { top: '42%', left: '4vw' }, r: -2, w: 120, o: 0.08 },
    { el: <StarSpark />,       pos: { bottom: '38vh', right: '40vw' }, r: 14, w: 30, o: 0.13 },
    // Joke lifted well above the footer strip
    { el: contactJoke,         pos: { bottom: '22vh', right: '8vw' }, r: -3, w: 230, o: CODE_OPACITY },
  ],
};

interface Props {
  chapterId: ChapterId;
}

/**
 * Background layer of thematic doodles for a chapter. Renders behind
 * content at deliberately low opacity so nothing competes for attention.
 * Doodles are hand-drawn SVG marks; code snippets are monospace jokes
 * played at slightly higher opacity so they read as margin notes.
 */
export function ChapterDoodles({ chapterId }: Props) {
  const set = SETS[chapterId] ?? [];
  return (
    <div
      className="pointer-events-none absolute inset-0 text-ink"
      aria-hidden="true"
      style={{ zIndex: 0 }}
    >
      {set.map((d, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: d.w ?? 60,
            opacity: d.o ?? 0.09,
            transform: `rotate(${d.r ?? 0}deg)`,
            ...d.pos,
          }}
        >
          {d.el}
        </div>
      ))}
    </div>
  );
}
