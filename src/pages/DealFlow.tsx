import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp, Zap, Anchor, Building2, Wheat, BarChart3, Globe2,
  Filter, ArrowRight, Clock, CheckCircle2, Activity, Lock
} from 'lucide-react';
import AuthGate from '@/components/AuthGate';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import { useAuth } from '@/hooks/useAuth';

type Stage = 'Origination' | 'Structuring' | 'Due Diligence' | 'Term Sheet' | 'Closing';
type Status = 'Active' | 'Monitoring' | 'Closed';

interface Deal {
  id: string;
  name: string;
  sector: string;
  sectorIcon: React.ElementType;
  country: string;
  stage: Stage;
  status: Status;
  capitalRequirement: string;
  targetReturn: string;
  timeline: string;
  tags: string[];
  summary: string;
  locked: boolean;
}

const STAGE_ORDER: Stage[] = ['Origination', 'Structuring', 'Due Diligence', 'Term Sheet', 'Closing'];

const STAGE_COLORS: Record<Stage, string> = {
  'Origination': 'bg-muted-foreground/20 text-muted-foreground',
  'Structuring': 'bg-primary/15 text-primary',
  'Due Diligence': 'bg-accent/15 text-accent',
  'Term Sheet': 'bg-secondary/15 text-secondary',
  'Closing': 'bg-emerald-500/15 text-emerald-600',
};

const STATUS_COLORS: Record<Status, string> = {
  'Active': 'text-secondary',
  'Monitoring': 'text-accent',
  'Closed': 'text-muted-foreground',
};

const deals: Deal[] = [
  {
    id: 'deal-001',
    name: 'Greater Tortue LNG Export Facility — Phase II Financing',
    sector: 'Energy & Gas',
    sectorIcon: Zap,
    country: 'Senegal / Mauritania',
    stage: 'Due Diligence',
    status: 'Active',
    capitalRequirement: '$1.2B',
    targetReturn: '9–12% IRR',
    timeline: 'Q3 2025 close',
    tags: ['LNG', 'Infrastructure', 'Project Finance', 'ECOWAS'],
    summary: 'Offshore LNG production and liquefaction infrastructure supporting 2.5 MTPA export capacity. Blended structure combining DFI senior debt, commercial tranche, and export credit agency guarantees.',
    locked: false,
  },
  {
    id: 'deal-002',
    name: 'Dakar Port Logistics Corridor — Concession Bond',
    sector: 'Ports & Logistics',
    sectorIcon: Anchor,
    country: 'Senegal',
    stage: 'Term Sheet',
    status: 'Active',
    capitalRequirement: '$420M',
    targetReturn: '7–9% IRR',
    timeline: 'Q4 2025 close',
    tags: ['Port', 'Logistics', 'Infrastructure Bond', 'Regional'],
    summary: 'Greenfield container terminal expansion and inland logistics corridor development. 25-year concession structure with sovereign-backed minimum revenue guarantee.',
    locked: false,
  },
  {
    id: 'deal-003',
    name: 'Diamniadio Smart City Mixed-Use Development',
    sector: 'Real Estate',
    sectorIcon: Building2,
    country: 'Senegal',
    stage: 'Structuring',
    status: 'Active',
    capitalRequirement: '$280M',
    targetReturn: '8–10% IRR',
    timeline: 'Q1 2026 close',
    tags: ['Real Estate', 'Smart City', 'Mixed-Use', 'Tokenization'],
    summary: 'Institutional-grade commercial and residential development within Senegal\'s flagship urban development program. Exploring fractional tokenization overlay for Asian family office participation.',
    locked: true,
  },
  {
    id: 'deal-004',
    name: 'ECOWAS Phosphate Royalty Streaming Structure',
    sector: 'Mining',
    sectorIcon: Globe2,
    country: 'Senegal / Guinea',
    stage: 'Origination',
    status: 'Active',
    capitalRequirement: '$180M',
    targetReturn: '10–14% IRR',
    timeline: 'Q2 2026 close',
    tags: ['Mining', 'Phosphate', 'Royalty', 'Blended Finance'],
    summary: 'Royalty streaming structure over confirmed phosphate reserves with commodity-backed digital certificate overlay. Blended finance facility anchored by AfDB guarantee mechanism.',
    locked: true,
  },
  {
    id: 'deal-005',
    name: 'BCEAO-Aligned Digital Payment Infrastructure',
    sector: 'Digital Finance',
    sectorIcon: BarChart3,
    country: 'ECOWAS Region',
    stage: 'Structuring',
    status: 'Monitoring',
    capitalRequirement: '$95M',
    targetReturn: '12–16% IRR',
    timeline: 'Q3 2026 close',
    tags: ['Fintech', 'Stablecoin', 'Payment Rail', 'BCEAO'],
    summary: 'Cross-border digital payment infrastructure targeting ECOWAS trade settlement corridors. BCEAO regulatory sandbox engagement ongoing. Singapore MAS co-regulatory dialogue initiated.',
    locked: true,
  },
  {
    id: 'deal-006',
    name: 'Agri-Finance Warehouse Receipt Digitalization',
    sector: 'Agriculture',
    sectorIcon: Wheat,
    country: 'Senegal / Côte d\'Ivoire',
    stage: 'Origination',
    status: 'Monitoring',
    capitalRequirement: '$65M',
    targetReturn: '11–15% IRR',
    timeline: 'Q4 2026 close',
    tags: ['Agriculture', 'Digital Finance', 'Impact', 'IFAD'],
    summary: 'Digitalized warehouse receipt financing program enabling institutional capital access to structured agricultural lending. FAO/IFAD co-investment framework under development.',
    locked: true,
  },
];

const StageBar = ({ stage }: { stage: Stage }) => {
  const current = STAGE_ORDER.indexOf(stage);
  return (
    <div className="flex items-center gap-1 mt-3">
      {STAGE_ORDER.map((s, i) => (
        <div
          key={s}
          className={`h-1 flex-1 rounded-full transition-colors ${
            i <= current ? 'bg-accent' : 'bg-border'
          }`}
          title={s}
        />
      ))}
    </div>
  );
};

const DealCard = ({ deal, index }: { deal: Deal; index: number }) => {
  const Icon = deal.sectorIcon;

  const card = (
    <article className="bg-card border border-border rounded shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-border">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center shrink-0">
              <Icon size={15} className="text-primary" />
            </div>
            <div>
              <p className="label-caps text-muted-foreground text-[0.6rem]">{deal.sector}</p>
              <p className="text-[0.7rem] text-muted-foreground">{deal.country}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <Activity size={10} className={STATUS_COLORS[deal.status]} />
            <span className={`label-caps text-[0.58rem] ${STATUS_COLORS[deal.status]}`}>{deal.status}</span>
          </div>
        </div>
        <h3 className="font-serif text-foreground font-semibold text-[0.95rem] leading-snug">
          {deal.name}
        </h3>
      </div>

      {/* Body */}
      <div className="p-5 space-y-4">
        <p className="text-xs text-muted-foreground leading-relaxed">{deal.summary}</p>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Capital', value: deal.capitalRequirement },
            { label: 'Target Return', value: deal.targetReturn },
            { label: 'Timeline', value: deal.timeline },
          ].map(m => (
            <div key={m.label} className="bg-muted/60 rounded p-2.5">
              <p className="label-caps text-muted-foreground text-[0.55rem] mb-1">{m.label}</p>
              <p className="font-serif text-foreground text-[0.8rem] font-semibold">{m.value}</p>
            </div>
          ))}
        </div>

        {/* Stage */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className={`label-caps text-[0.6rem] px-2 py-0.5 rounded ${STAGE_COLORS[deal.stage]}`}>
              {deal.stage}
            </span>
            <span className="text-[0.65rem] text-muted-foreground">
              Stage {STAGE_ORDER.indexOf(deal.stage) + 1}/{STAGE_ORDER.length}
            </span>
          </div>
          <StageBar stage={deal.stage} />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {deal.tags.map(tag => (
            <span key={tag} className="label-caps text-[0.55rem] border border-border text-muted-foreground px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );

  return (
    <ScrollReveal variant="fade-up" delay={index * 80}>
      {deal.locked ? (
        <AuthGate>
          <div className="p-5">
            <h3 className="font-serif text-foreground font-semibold">{deal.name}</h3>
            <p className="text-xs text-muted-foreground mt-2">{deal.sector} · {deal.country}</p>
          </div>
        </AuthGate>
      ) : card}
    </ScrollReveal>
  );
};

const DealFlow = () => {
  const { user } = useAuth();
  const [filterSector, setFilterSector] = useState<string>('All');
  const [filterStage, setFilterStage] = useState<string>('All');

  const sectors = ['All', ...Array.from(new Set(deals.map(d => d.sector)))];
  const stages: string[] = ['All', ...STAGE_ORDER];

  const visibleDeals = deals.filter(d => {
    const sectorOk = filterSector === 'All' || d.sector === filterSector;
    const stageOk = filterStage === 'All' || d.stage === filterStage;
    return sectorOk && stageOk;
  });

  const activePipeline = deals.filter(d => d.status === 'Active').length;
  const totalCapital = '$2.24B';

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-24 bg-atlantic-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, hsl(38,62%,52%) 0%, transparent 60%)' }} />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">Premium Intelligence</span>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="fade-up" delay={80}>
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">Deal Flow Intelligence</h1>
              <p className="text-sand-300 body-editorial">
                Active pipeline of institutional investment opportunities across Senegal and ECOWAS — structured analytics for sovereign and institutional capital deployment.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Pipeline Metrics */}
      <section className="py-10 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ScrollReveal variant="fade-up" delay={0}>
              <DataCallout variant="gold" label="Active Opportunities" value={`${activePipeline}`} description="Deals currently in active pipeline" />
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={80}>
              <DataCallout variant="blue" label="Total Capital Sought" value={totalCapital} description="Aggregate capital requirement across pipeline" />
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={160}>
              <DataCallout variant="green" label="Sectors Covered" value="6" description="Strategic sectors with active deal flow" />
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={240}>
              <DataCallout variant="gold" label="Avg. Target Return" value="10.8%" description="Portfolio-weighted IRR target" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Auth check before showing locked content notice */}
      {!user && (
        <div className="bg-primary/5 border-b border-primary/20 py-4">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 text-sm">
              <Lock size={14} className="text-accent shrink-0" />
              <p className="text-muted-foreground">
                Sign in to access the full pipeline including {deals.filter(d => d.locked).length} locked opportunities.{' '}
                <Link to="/login" className="text-accent hover:text-accent-light font-medium transition-colors">
                  Access Intelligence Portal →
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <section className="py-6 bg-background border-b border-border sticky top-16 z-30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-muted-foreground" />
              <span className="label-caps text-muted-foreground text-[0.65rem]">Filter Pipeline</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {/* Sector filter */}
              <div className="flex flex-wrap gap-1">
                {sectors.map(s => (
                  <button
                    key={s}
                    onClick={() => setFilterSector(s)}
                    className={`px-3 py-1 text-xs rounded border transition-colors ${
                      filterSector === s
                        ? 'bg-accent text-atlantic-900 border-accent font-semibold'
                        : 'border-border text-muted-foreground hover:border-accent/50 hover:text-foreground'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="w-px bg-border self-stretch hidden sm:block" />
              {/* Stage filter */}
              <select
                value={filterStage}
                onChange={e => setFilterStage(e.target.value)}
                className="px-3 py-1 text-xs bg-background border border-border rounded text-foreground focus:outline-none focus:border-accent/60"
              >
                {stages.map(s => (
                  <option key={s} value={s}>{s === 'All' ? 'All Stages' : s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Deal Grid */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          {visibleDeals.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <p className="font-serif text-xl mb-2">No deals match the current filters</p>
              <button
                onClick={() => { setFilterSector('All'); setFilterStage('All'); }}
                className="text-sm text-accent hover:text-accent-light transition-colors mt-2"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {visibleDeals.map((deal, i) => (
                <DealCard key={deal.id} deal={deal} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-14 bg-atlantic-900 border-t border-sand-200/10">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal variant="fade-up">
            <TrendingUp className="text-accent mx-auto mb-5" size={28} />
            <h2 className="font-serif text-sand-50 text-2xl font-bold mb-3">Premium Research Reports</h2>
            <p className="text-sand-400 text-sm max-w-md mx-auto mb-7">
              Access PDF-ready institutional research documents for each active deal opportunity.
            </p>
            <Link
              to="/report"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors"
            >
              View Sample Report
              <ArrowRight size={14} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default DealFlow;
