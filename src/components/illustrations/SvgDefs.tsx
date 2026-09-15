/**
 * Global SVG defs — mounted once. Provides hand-drawn wobble filters used
 * across the whole world so clean geometry gets a pencil-like tremor.
 */
export function SvgDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: 'absolute', width: 0, height: 0 }}
    >
      <defs>
        <filter id="hand-wobble" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="1.7" />
        </filter>
        <filter id="hand-wobble-lg" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="2.6" />
        </filter>
        <filter id="rough-ink" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="2" />
          <feDisplacementMap in="SourceGraphic" scale="0.7" />
        </filter>
        {/* Pencil-shadow: a soft warm shadow for lifted paper elements */}
        <filter id="paper-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.2" />
          <feOffset dx="0" dy="4" result="off" />
          <feComponentTransfer in="off">
            <feFuncA type="linear" slope="0.22" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
