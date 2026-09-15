import type { CSSProperties } from 'react';

interface Token {
  text: string;
  kind?: 'keyword' | 'string' | 'comment' | 'fn' | 'symbol';
}

type Line = Token[] | string;

interface Props {
  lines: readonly Line[];
  style?: CSSProperties;
  indentSize?: number;
  fontSize?: number;
  className?: string;
}

/**
 * Small monospaced code snippet — used as a "margin note" doodle in the
 * background of chapters. Tokens can be typed to render with subtle
 * color differences (comments in ink-mute, keywords in slight italic).
 */
export function CodeSnippet({
  lines,
  style,
  indentSize = 12,
  fontSize = 11,
  className,
}: Props) {
  return (
    <pre
      className={`font-mono leading-[1.4] ${className ?? ''}`}
      style={{
        fontSize,
        color: 'currentColor',
        filter: 'url(#hand-wobble)',
        whiteSpace: 'pre',
        ...style,
      }}
    >
      {lines.map((line, li) => {
        // Handle raw string lines (auto-parse for comments starting with # or //)
        const tokens: Token[] = Array.isArray(line)
          ? line
          : parseLine(line);
        // Preserve leading whitespace for indentation
        return (
          <div key={li} style={{ minHeight: fontSize * 1.4 }}>
            {tokens.map((t, ti) => (
              <Span key={ti} token={t} indentSize={indentSize} />
            ))}
          </div>
        );
      })}
    </pre>
  );
}

function Span({ token, indentSize }: { token: Token; indentSize: number }) {
  const { text, kind } = token;
  const style: CSSProperties = {};
  if (kind === 'comment') style.opacity = 0.55;
  if (kind === 'keyword') style.fontStyle = 'italic';
  if (kind === 'string') style.opacity = 0.8;
  if (kind === 'fn') style.fontWeight = 600;

  // Turn leading spaces into padding so it feels indented consistently
  const leading = text.match(/^(\s+)/)?.[1] ?? '';
  const rest = text.slice(leading.length);
  const paddingLeft = leading.length * (indentSize / 4);
  return (
    <span style={{ ...style, paddingLeft: paddingLeft || undefined }}>
      {rest || ' '}
    </span>
  );
}

/**
 * Rough tokenizer for raw strings — splits comments off and marks
 * keyword-like tokens. Not a full parser, just enough for margin flavor.
 */
function parseLine(raw: string): Token[] {
  // Match leading whitespace
  const wsMatch = raw.match(/^(\s*)(.*)$/);
  if (!wsMatch) return [{ text: raw }];
  const [, ws, body] = wsMatch;
  if (!body) return [{ text: ws }];

  // Comments — # for python-ish, // for js-ish
  if (body.startsWith('#') || body.startsWith('//')) {
    return [{ text: ws + body, kind: 'comment' }];
  }

  return [{ text: ws + body }];
}
