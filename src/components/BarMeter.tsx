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
        <span className="t-label">{label}</span>
        <span className="t-figure text-[13px]">{value}%</span>
      </div>
      {scaleTitle ? <div className="t-label">{scaleTitle}</div> : null}
      <div className="relative h-2 rounded-sm" style={{ background: 'rgba(33, 37, 41, 0.12)' }} role="img" aria-label={`${label}: ${value}% of ${max}`}>
        <motion.div
          className="absolute inset-y-0 left-0 rounded-sm"
          style={{ background: under ? '#7A868E' : '#5A676E' }}
          initial={{ width: 0 }}
          animate={{ width: `${onPct}%` }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {overPct > 0 && markerPct !== undefined ? (
          <motion.div
            className="absolute inset-y-0 rounded-sm"
            style={{ left: `${markerPct}%`, background: '#212529' }}
            initial={{ width: 0 }}
            animate={{ width: `${overPct}%` }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
        ) : null}
        {markerPct !== undefined ? (
          <div className="absolute top-[-4px] bottom-[-4px] w-px" style={{ left: `${markerPct}%`, background: '#F4F4F2' }} />
        ) : null}
      </div>
      <div className="flex justify-between t-figure t-meta">
        <span>0</span>
        {markerPct !== undefined ? <span>100% plan</span> : <span />}
        <span>{max}%</span>
      </div>
      <div className="t-meta">{period} · {source}</div>
    </div>
  );
}
