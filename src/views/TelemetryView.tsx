import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import BarMeter from '../components/BarMeter';
import KpiCard from '../components/KpiCard';
import SectionTitle from '../components/SectionTitle';
import Sparkline from '../components/Sparkline';
import { PROFILE } from '../data/portfolioData';
import {
  getAttainmentSeries, getCompetencies, getKpis, getPipelineSeries,
} from '../engine/metrics';

const EVIDENCE: Record<string, string> = {
  'Public-sector RFP submissions': '/career#upskill-nyc',
  'Client base expansion in 60 days': '/career#upskill-nyc',
  'Strategic joint ventures structured': '/career#upskill-nyc',
  'Monthly sales target attained 120%': '/career#prezio-au',
  'Daily cold-outreach capacity': '/career#skytech',
  'Ventures incubated': '/career#upskill-nyc',
};

const TOOLS = ['HubSpot', 'Salesforce', 'Apollo', 'LinkedIn Sales Navigator'];

export default function TelemetryView() {
  const kpis = getKpis();
  const bars = getAttainmentSeries();
  return (
    <div className="space-y-8">
      <div>
        <SectionTitle index="01" title="I Build & Ship Data Systems" />
        <div className="max-w-[66ch] leading-relaxed">
          <p data-testid="hero-summary" className="text-sm text-mut">
            Certified Data Analyst with 150+ US public-sector RFP submissions and 5 strategic joint ventures (MOBE & SBE) that widen bidding capacity and contract eligibility. I combine predictive analytics, market research, and sales engineering to unlock enterprise profitability for clients across US, AU, UK, and BD.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="audit-chip">{kpis.length} KPIs</span>
        <span className="audit-chip">{bars.length} tracked metrics</span>
        <span className="audit-chip">US · AU · UK · BD</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="flex flex-col [&>:first-child]:flex-1">
            <KpiCard kpi={k} evidenceHref={EVIDENCE[k.label] ?? '/career'} />
            <div className="kpi-card-footer px-1 pt-1.5 text-[12px] tracking-wide text-mut">
              As of November 2026 · source: CRM
            </div>
          </div>
        ))}
      </div>

      <div className="card p-5">
        <div className="audit-label mb-2">Qualified pipeline index — trailing 12 months</div>
        <Sparkline points={getPipelineSeries()} />
        <p className="text-[13px] text-mut mt-2">
          Index = 0.4·leads + 0.3·discovery + 0.3·proposals, rebased to 100 at Dec 2025.
        </p>
        <p className="text-[12px] text-mut mt-1">Dec 2025 – Nov 2026 · illustrative composite · source: CRM</p>
      </div>

      <div className="card p-5 space-y-5">
        <div className="audit-label">Target attainment and growth</div>
        {bars.map((a) => (
          a.pct === 120 ? (
            <BarMeter
              key={a.label}
              label={a.label}
              value={120}
              max={120}
              marker={100}
              mode="attainment"
              period="July 2025 – April 2026 · each month · As of November 2026"
              source="source: CRM"
            />
          ) : (
            <BarMeter
              key={a.label}
              label={a.label}
              value={30}
              max={50}
              mode="growth"
              scaleTitle="growth, not attainment"
              period="60 days from April 2026 · As of November 2026"
              source="source: CRM"
            />
          )
        ))}
      </div>

      <div>
        <h2 className="font-serif text-xl font-medium text-white mb-4">Key Competencies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {getCompetencies().map((c) => (
            <div key={c.title} className="card p-4">
              <div className="font-serif font-medium text-white mb-1">{c.title}</div>
              {c.detail ? <div className="text-sm text-mut">{c.detail}</div> : null}
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5 space-y-2">
        <h2 className="font-serif text-xl font-medium text-white">Pipeline tools</h2>
        <p className="text-sm text-cream/90"><span className="audit-label">Problem</span> Sales work spans cold outreach, discovery sessions, and submitted proposals.</p>
        <p className="text-sm text-cream/90">
          <span className="audit-label">Design</span>{' '}
          {TOOLS.map((tool, i) => (
            <span key={tool}>
              {i > 0 ? ', ' : ''}
              <span className="font-mono text-[13px]">{tool}</span>
            </span>
          ))}
          .
        </p>
        <p className="text-sm text-cream/90"><span className="audit-label">Result</span> Those tools hold lead follow-up, discovery, and proposal tracking in one pipeline.</p>
        <Link to="/career#skytech" className="inline-block text-[13px] text-data hover:text-white transition-colors">View evidence →</Link>
      </div>

      <div className="card p-5 flex flex-wrap gap-6 text-sm">
        <a className="flex items-center gap-2 text-data hover:text-white transition-colors" href={`mailto:${PROFILE.email}`}>
          <Mail className="w-4 h-4" /> {PROFILE.email}
        </a>
        <a className="flex items-center gap-2 text-data hover:text-white transition-colors" href={`tel:${PROFILE.phoneRaw}`}>
          <Phone className="w-4 h-4" /> {PROFILE.phone}
        </a>
        <span className="flex items-center gap-2 text-mut">
          <MapPin className="w-4 h-4" /> {PROFILE.location}
        </span>
      </div>
    </div>
  );
}
