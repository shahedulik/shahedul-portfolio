import { motion } from 'framer-motion';

export default function BarMeter({
  label,
  value,
  max,
  marker,
  period,
  source,
  mode,
  scaleTitle,
}: {
  label: string;
  value: number;
  max: number;
  marker?: number;
  period: string;
  source: string;
  mode: 'attainment' | 'growth';
  scaleTitle?: string;
}) {
  const markerPct = marker === undefined ? undefined : (marker / max) * 100;
  const under = mode === 'attainment' && marker !== undefined && value < marker;
  const onPct = mode === 'attainment' && marker !== undefined
    ? (Math.min(value, marker) / max) * 100
    : (Math.min(value, max) / max) * 100;
  const overPct = mode === 'attainment' && marker !== undefined && value > marker
    ? ((Math.min(value, max) - marker) / max) * 100
    : 0;

  return (
    <div className="space-y-1">
      <div className="flex justify-between gap-3">
        <span className="audit-label">{label}</span>
        <span className="audit-figure text-[13px] text-cream">{value}%</span>
      </div>
      {scaleTitle ? <div className="audit-label">{scaleTitle}</div> : null}
      <div className="relative h-2 rounded-sm bg-ink-700" role="img" aria-label={`${label}: ${value}% of ${max}`}>
        <motion.div
          className="absolute inset-y-0 left-0 rounded-sm"
          style={{ background: under ? '#6e8494' : '#8fb2c6' }}
          initial={{ width: 0 }}
          animate={{ width: `${onPct}%` }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {overPct > 0 && markerPct !== undefined ? (
          <motion.div
            className="absolute inset-y-0 rounded-sm"
            style={{ left: `${markerPct}%`, background: '#dceaf2' }}
            initial={{ width: 0 }}
            animate={{ width: `${overPct}%` }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
        ) : null}
        {markerPct !== undefined ? (
          <div className="absolute top-[-4px] bottom-[-4px] w-px bg-cream" style={{ left: `${markerPct}%` }} />
        ) : null}
      </div>
      <div className="flex justify-between audit-figure text-[12px] text-mut">
        <span>0</span>
        {markerPct !== undefined ? <span>100% plan</span> : <span />}
        <span>{max}%</span>
      </div>
      <div className="text-[12px] text-mut">{period} · {source}</div>
    </div>
  );
}
