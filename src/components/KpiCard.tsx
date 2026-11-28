import { Link } from 'react-router-dom';
import { useCountUp } from '../hooks/useCountUp';
import type { Kpi } from '../types/portfolio';

const STEPS = ['Problem', 'Action', 'Outcome'] as const;

export default function KpiCard({ kpi, evidenceHref }: { kpi: Kpi; evidenceHref: string }) {
  const n = useCountUp(kpi.value);
  const lines = kpi.context.split('\n');
  return (
    <div data-testid="kpi-card" className="card p-5 flex flex-col gap-2 hover:border-data/50 transition-colors">
      <div className="audit-label">{kpi.label}</div>
      <div className="audit-figure text-3xl text-white">
        {kpi.prefix ?? ''}{n}{kpi.suffix ?? ''}
      </div>
      {kpi.trend ? <div className="audit-figure text-[13px] text-pos">{kpi.trend}</div> : null}
      <div className="text-sm text-cream/90 border-t border-line/60 pt-2 space-y-1.5">
        {STEPS.map((step, i) => (
          <p key={step}>
            <span className="audit-label">{step}</span>{' '}
            {lines[i] ?? ''}
          </p>
        ))}
      </div>
      <Link to={evidenceHref} className="text-[13px] text-data hover:text-white transition-colors">
        View evidence →
      </Link>
    </div>
  );
}
