import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp, Zap, Anchor, Building2, Wheat, BarChart3, Globe2,
  Filter, ArrowRight, Activity, Lock, Loader2
} from 'lucide-react';
import AuthGate from '@/components/AuthGate';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';

type Stage = 'Origination' | 'Structuring' | 'Due Diligence' | 'Term Sheet' | 'Closing';
type Status = 'Active' | 'Monitoring' | 'Closed';

interface Deal {
  id: string;
  name: string;
  sector: string;
  country: string;
  stage: Stage;
  status: Status;
  capital_requirement: string;
  target_return: string;
  timeline: string;
  tags: string[];
  summary: string;
  locked: boolean;
  sort_order: number;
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

const SECTOR_ICONS: Record<string, React.ElementType> = {
  'Energy & Gas': Zap,
  'Ports & Logistics': Anchor,
  'Real Estate': Building2,
  'Mining': Globe2,
  'Digital Finance': BarChart3,
  'Agriculture': Wheat,
};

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
  const Icon = SECTOR_ICONS[deal.sector] ?? Globe2;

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
            { label: 'Capital', value: deal.capital_requirement },
            { label: 'Target Return', value: deal.target_return },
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

        {/* Report link for authenticated users */}
        <div className="pt-1">
          <Link
            to={`/report/${deal.id}`}
            className="inline-flex items-center gap-1.5 text-[0.7rem] text-accent hover:text-accent-light font-medium transition-colors"
          >
            View Full Report <ArrowRight size={11} />
          </Link>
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
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loadingDeals, setLoadingDeals] = useState(true);
  const [filterSector, setFilterSector] = useState<string>('All');
  const [filterStage, setFilterStage] = useState<string>('All');

  useEffect(() => {
    const fetchDeals = async () => {
      setLoadingDeals(true);
      const { data, error } = await supabase
        .from('deals')
        .select('*')
        .order('sort_order', { ascending: true });
      if (!error && data) setDeals(data as Deal[]);
      setLoadingDeals(false);
    };
    fetchDeals();
  }, []);

  const sectors = ['All', ...Array.from(new Set(deals.map(d => d.sector)))];
  const stages: string[] = ['All', ...STAGE_ORDER];

  const visibleDeals = deals.filter(d => {
    const sectorOk = filterSector === 'All' || d.sector === filterSector;
    const stageOk = filterStage === 'All' || d.stage === filterStage;
    return sectorOk && stageOk;
  });

  const activePipeline = deals.filter(d => d.status === 'Active').length;
  const totalCapitalRaw = deals.reduce((sum, d) => {
    const match = d.capital_requirement.match(/[\d.]+/);
    return sum + (match ? parseFloat(match[0]) : 0);
  }, 0);
  const totalCapital = totalCapitalRaw >= 1000
    ? `$${(totalCapitalRaw / 1000).toFixed(2)}B`
    : `$${totalCapitalRaw}M`;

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
              <DataCallout variant="gold" label="Active Opportunities" value={loadingDeals ? '—' : `${activePipeline}`} description="Deals currently in active pipeline" />
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={80}>
              <DataCallout variant="blue" label="Total Capital Sought" value={loadingDeals ? '—' : totalCapital} description="Aggregate capital requirement across pipeline" />
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={160}>
              <DataCallout variant="green" label="Sectors Covered" value={loadingDeals ? '—' : `${sectors.length - 1}`} description="Strategic sectors with active deal flow" />
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={240}>
              <DataCallout variant="gold" label="Total Pipeline" value={loadingDeals ? '—' : `${deals.length}`} description="Deals in active intelligence pipeline" />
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
          {loadingDeals ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 size={24} className="text-accent animate-spin" />
            </div>
          ) : visibleDeals.length === 0 ? (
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
            {deals.length > 0 && (
              <Link
                to={`/report/${deals[0].id}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors"
              >
                View Sample Report
                <ArrowRight size={14} />
              </Link>
            )}
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default DealFlow;
