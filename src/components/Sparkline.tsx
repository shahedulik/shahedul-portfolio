const MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];

export default function Sparkline({ points }: { points: number[] }) {
  const indexed = points.map((p) => (p / points[0]) * 100);
  const w = 720;
  const h = 188;
  const padL = 28;
  const padR = 36;
  const padT = 22;
  const padB = 32;
  const min = Math.min(...indexed);
  const max = Math.max(...indexed);
  const yPad = (max - min) * 0.18 || 8;
  const y0 = min - yPad;
  const y1 = max + yPad;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const xAt = (i: number) => padL + (indexed.length === 1 ? innerW / 2 : (i / (indexed.length - 1)) * innerW);
  const yAt = (v: number) => padT + (1 - (v - y0) / (y1 - y0)) * innerH;
  const d = indexed.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(' ');
  const last = indexed[indexed.length - 1];
  const lastIndex = indexed.length - 1;
  const endpoint = points[points.length - 1];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="block w-full h-auto" role="img" aria-label={`Illustrative pipeline index, 100 at month 0, ending at ${endpoint}`}>
      <path d={d} fill="none" stroke="#8fb2c6" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {indexed.map((v, i) => (
        <text key={`${MONTHS[i] ?? i}-${v}`} x={xAt(i)} y={h - 10} textAnchor="middle" fill="#c5d4df" fontSize="11" fontFamily="Fraunces, Georgia, Times New Roman, serif">
          {MONTHS[i] ?? String(i + 1)}
        </text>
      ))}
      <text x={xAt(lastIndex)} y={yAt(last) - 8} textAnchor="end" fill="#e6edf1" fontSize="12" fontFamily="Fraunces, Georgia, Times New Roman, serif">
        {endpoint}
      </text>
    </svg>
  );
}
