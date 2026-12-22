import { useId } from 'react';

// The exact 16 × 10 stitch repeat from the supplied design.
const stitches = Array.from({ length: 160 }, (_, k) => {
  const i = k % 16;
  const j = Math.floor(k / 16);
  const m = Math.abs(i - 8);
  const n = Math.abs(j - 4.5);
  const d = m + n;
  let tone = 'red';
  if (j === 0 || j === 9) tone = 'gold';
  else if ((d > 3.4 && d < 5.6) || (m > 6 && n > 2 && (i + j) % 2 === 0)) tone = 'cream';
  else if (d < 1.6) tone = 'white';
  return { x: i * 3, y: j * 3, tone };
});

export default function Tilet({ className = '' }: { className?: string }) {
  const id = `tilet-${useId().replace(/:/g, '')}`;
  return (
    <svg aria-hidden="true" focusable="false" width="100%" height="30" className={`tilet-border ${className}`}>
      <defs>
        <pattern id={id} width="48" height="30" patternUnits="userSpaceOnUse">
          {stitches.map((s) => <rect key={`${s.x}-${s.y}`} x={s.x} y={s.y} width="2.75" height="2.75" className={`tilet-${s.tone}`} />)}
        </pattern>
      </defs>
      <rect width="100%" height="30" className="tilet-gap" />
      <rect width="100%" height="30" fill={`url(#${id})`} />
    </svg>
  );
}