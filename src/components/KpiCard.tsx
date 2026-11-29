import { Link } from 'react-router-dom';
import { useCountUp } from '../hooks/useCountUp';
import type { Kpi } from '../types/portfolio';

const STEPS = ['Problem', 'Action', 'Outcome'] as const;

export default function KpiCard({ kpi, evidenceHref }: { kpi: Kpi; evidenceHref: string }) {
  const n = useCountUp(kpi.value);
  const lines = kpi.context.split('\n');
  return (
    <div data-testid="kpi-card" className="card p-5 flex flex-col gap-2">
      <div className="t-label">{kpi.label}</div>
      <div className="t-display t-figure text-3xl">
        {kpi.prefix ?? ''}{n}{kpi.suffix ?? ''}
      </div>
      {kpi.trend ? <div className="t-figure t-meta">{kpi.trend}</div> : null}
      <div className="t-body text-sm t-rule pt-2 space-y-1.5">
        {STEPS.map((step, i) => (
          <p key={step}>
            <span className="t-label">{step}</span>{' '}
            {lines[i] ?? ''}
          </p>
        ))}
      </div>
      <Link to={evidenceHref} className="text-[13px]">
        View evidence →
      </Link>
    </div>
  );
}
