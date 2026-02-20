import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp, Zap, Anchor, Building2, Wheat, BarChart3, Globe2,
  Filter, ArrowRight, Activity, Lock, Loader2, Shield, Clock
} from 'lucide-react';
import AuthGate from '@/components/AuthGate';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';

type Stage = 'Origination' | 'Structuring' | 'Due Diligence' | 'Term Sheet' | 'Closing';
type Status = 'Active' | 'Monitoring' | 'Closed';
type VerificationStatus = 'pending' | 'verified_institutional' | 'rejected';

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
  institutional_only: boolean;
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
        <div key={s} className={`h-1 flex-1 rounded-full transition-colors ${i <= current ? 'bg-accent' : 'bg-border'}`} title={s} />
      ))}
    </div>
  );
};

// Pending verification overlay
const PendingGate = ({ deal }: { deal: Deal }) => (
  <article className="bg-card border border-primary/20 rounded shadow-card overflow-hidden relative">
    <div className="absolute inset-0 bg-primary/5 backdrop-blur-[1px] z-10 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-10 h-10 bg-accent/10 border border-accent/30 rounded-full flex items-center justify-center mb-3">
        <Clock size={16} className="text-accent" />
      </div>
      <p className="font-serif text-foreground font-semibold text-sm mb-1">Verification Pending</p>
      <p className="text-xs text-muted-foreground max-w-[200px] leading-relaxed">
        This institutional deal requires verified status. Your application is under review.
      </p>
      <span className="mt-3 label-caps text-[0.58rem] text-accent border border-accent/30 px-2 py-0.5 rounded">
        Awaiting Admin Approval
      </span>
    </div>
    {/* Blurred preview behind overlay */}
    <div className="blur-sm select-none pointer-events-none">
      <div className="p-5 border-b border-border">
        <h3 className="font-serif text-foreground font-semibold text-[0.95rem]">{deal.name}</h3>
        <p className="text-xs text-muted-foreground mt-1">{deal.sector} · {deal.country}</p>
      </div>
      <div className="p-5">
        <p className="text-xs text-muted-foreground line-clamp-3">{deal.summary}</p>
      </div>
    </div>
  </article>
);

const DealCard = ({ deal, index, verificationStatus, isAuthenticated }: {
  deal: Deal;
  index: number;
  verificationStatus: VerificationStatus | null;
  isAuthenticated: boolean;
}) => {
  const Icon = SECTOR_ICONS[deal.sector] ?? Globe2;

  // Determine access level
  const isInstitutionalOnly = deal.institutional_only;
  const isVerified = verificationStatus === 'verified_institutional';
  const isPending = !!verificationStatus && verificationStatus === 'pending';

  // Gate: institutional_only + not verified → show pending or auth gate
  if (isInstitutionalOnly && !isVerified) {
    if (!isAuthenticated) {
      return (
        <ScrollReveal variant="fade-up" delay={index * 80}>
          <AuthGate>
            <div className="p-5">
              <div className="flex items-center gap-1.5 mb-2">
                <Shield size={11} className="text-accent" />
                <span className="label-caps text-[0.6rem] text-accent">Institutional Only</span>
              </div>
              <h3 className="font-serif text-foreground font-semibold">{deal.name}</h3>
              <p className="text-xs text-muted-foreground mt-2">{deal.sector} · {deal.country}</p>
            </div>
          </AuthGate>
        </ScrollReveal>
      );
    }
    if (isPending) {
      return (
        <ScrollReveal variant="fade-up" delay={index * 80}>
          <PendingGate deal={deal} />
        </ScrollReveal>
      );
    }
    // rejected or unknown — show auth gate with different message
    return (
      <ScrollReveal variant="fade-up" delay={index * 80}>
        <AuthGate>
          <div className="p-5">
            <Shield size={11} className="text-accent mb-2" />
            <h3 className="font-serif text-foreground font-semibold">{deal.name}</h3>
            <p className="text-xs text-muted-foreground mt-2">Verified Institutional access required</p>
          </div>
        </AuthGate>
      </ScrollReveal>
    );
  }

  // Gate: locked + not authenticated
  if (deal.locked && !isAuthenticated) {
    return (
      <ScrollReveal variant="fade-up" delay={index * 80}>
        <AuthGate>
          <div className="p-5">
            <h3 className="font-serif text-foreground font-semibold">{deal.name}</h3>
            <p className="text-xs text-muted-foreground mt-2">{deal.sector} · {deal.country}</p>
          </div>
        </AuthGate>
      </ScrollReveal>
    );
  }

  const card = (
    <article className="bg-card border border-border rounded shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 overflow-hidden group">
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
            {deal.institutional_only && <span title="Institutional Only"><Shield size={9} className="text-accent" /></span>}
            <Activity size={10} className={STATUS_COLORS[deal.status]} />
            <span className={`label-caps text-[0.58rem] ${STATUS_COLORS[deal.status]}`}>{deal.status}</span>
          </div>
        </div>
        <h3 className="font-serif text-foreground font-semibold text-[0.95rem] leading-snug group-hover:text-primary transition-colors">
          {deal.name}
        </h3>
      </div>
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
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className={`label-caps text-[0.6rem] px-2 py-0.5 rounded ${STAGE_COLORS[deal.stage]}`}>{deal.stage}</span>
            <span className="text-[0.65rem] text-muted-foreground">Stage {STAGE_ORDER.indexOf(deal.stage) + 1}/{STAGE_ORDER.length}</span>
          </div>
          <StageBar stage={deal.stage} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {deal.tags.map(tag => (
            <span key={tag} className="label-caps text-[0.55rem] border border-border text-muted-foreground px-2 py-0.5 rounded">{tag}</span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-1">
          <Link to={`/deals/${deal.id}`} className="inline-flex items-center gap-1.5 text-[0.72rem] text-primary hover:text-primary-light font-semibold transition-colors">
            Full Investment Brief <ArrowRight size={11} />
          </Link>
          <Link to={`/report/${deal.id}`} className="inline-flex items-center gap-1 text-[0.68rem] text-accent hover:text-accent-light transition-colors">
            Report <ArrowRight size={10} />
          </Link>
        </div>
      </div>
    </article>
  );

  return <ScrollReveal variant="fade-up" delay={index * 80}>{card}</ScrollReveal>;
};

const DealFlow = () => {
  const { user } = useAuth();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loadingDeals, setLoadingDeals] = useState(true);
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus | null>(null);
  const [filterSector, setFilterSector] = useState<string>('All');
  const [filterStage, setFilterStage] = useState<string>('All');

  useEffect(() => {
    const fetchDeals = async () => {
      setLoadingDeals(true);
      const { data, error } = await supabase.from('deals').select('*').order('sort_order', { ascending: true });
      if (!error && data) setDeals(data as Deal[]);
      setLoadingDeals(false);
    };
    fetchDeals();
  }, []);

  useEffect(() => {
    if (!user) { setVerificationStatus(null); return; }
    supabase.from('profiles').select('verification_status').eq('user_id', user.id).maybeSingle()
      .then(({ data }) => {
        if (data) setVerificationStatus(data.verification_status as VerificationStatus);
      });
  }, [user]);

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

  const showPendingBanner = user && verificationStatus === 'pending';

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

      {/* Status banners */}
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
      {showPendingBanner && (
        <div className="bg-accent/5 border-b border-accent/20 py-4">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 text-sm">
              <Clock size={14} className="text-accent shrink-0" />
              <p className="text-muted-foreground">
                <span className="text-foreground font-medium">Verification Pending</span> — Your institutional access is under review. Some deals require verified status. You'll be notified when approved.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tier legend */}
      {user && (
        <div className="py-3 bg-muted/20 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="label-caps text-[0.6rem]">Access Tiers:</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-secondary" />Authenticated</span>
              <span className="flex items-center gap-1.5"><Shield size={10} className="text-accent" />Verified Institutional</span>
              {verificationStatus === 'verified_institutional' && (
                <span className="label-caps text-[0.6rem] text-secondary border border-secondary/30 px-2 py-0.5 rounded">✓ Full Access</span>
              )}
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
                  <button key={s} onClick={() => setFilterSector(s)}
                    className={`px-3 py-1 text-xs rounded border transition-colors ${filterSector === s ? 'bg-accent text-atlantic-900 border-accent font-semibold' : 'border-border text-muted-foreground hover:border-accent/50 hover:text-foreground'}`}>
                    {s}
                  </button>
                ))}
              </div>
              <div className="w-px bg-border self-stretch hidden sm:block" />
              <select value={filterStage} onChange={e => setFilterStage(e.target.value)}
                className="px-3 py-1 text-xs bg-background border border-border rounded text-foreground focus:outline-none focus:border-accent/60">
                {stages.map(s => <option key={s} value={s}>{s === 'All' ? 'All Stages' : s}</option>)}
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
              <button onClick={() => { setFilterSector('All'); setFilterStage('All'); }} className="text-sm text-accent hover:text-accent-light transition-colors mt-2">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {visibleDeals.map((deal, i) => (
                <DealCard key={deal.id} deal={deal} index={i} verificationStatus={verificationStatus} isAuthenticated={!!user} />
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
              <Link to={`/report/${deals[0].id}`} className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors">
                View Sample Report <ArrowRight size={14} />
              </Link>
            )}
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default DealFlow;
