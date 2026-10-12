import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp, Zap, Anchor, Building2, Wheat, BarChart3, Globe2,
  Filter, ArrowRight, Activity, Lock, Loader2, Shield, Clock
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { UiLanguage } from '@/lib/deal-localization';
import AuthGate from '@/components/AuthGate';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import SEOHead from '@/components/SEOHead';
import PageHeroImage from '@/components/PageHeroImage';
import heroImage from '@/assets/deal-flow-hero.jpg';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { localizeDealContent, translateDealSector, translateDealStatus } from '@/lib/deal-localization';

type Stage = 'Origination' | 'Structuring' | 'Due Diligence' | 'Term Sheet' | 'Closing';
type Status = 'Active' | 'Monitoring' | 'Closed';
type VerificationStatus = 'pending' | 'verified_institutional' | 'rejected';

interface Deal {
  id: string; name: string; sector: string; country: string; stage: Stage; status: Status;
  capital_requirement: string; target_return: string; timeline: string; tags: string[];
  summary: string; locked: boolean; institutional_only: boolean; sort_order: number;
}

const STAGE_ORDER: Stage[] = ['Origination', 'Structuring', 'Due Diligence', 'Term Sheet', 'Closing'];
const STAGE_COLORS: Record<Stage, string> = {
  'Origination': 'bg-muted-foreground/20 text-muted-foreground',
  'Structuring': 'bg-primary/15 text-primary',
  'Due Diligence': 'bg-accent/15 text-accent',
  'Term Sheet': 'bg-secondary/15 text-secondary',
  'Closing': 'bg-emerald-500/15 text-emerald-600',
};
const STATUS_COLORS: Record<Status, string> = { 'Active': 'text-secondary', 'Monitoring': 'text-accent', 'Closed': 'text-muted-foreground' };
const SECTOR_ICONS: Record<string, React.ElementType> = {
  'Energy & Gas': Zap, 'Ports & Logistics': Anchor, 'Real Estate': Building2,
  'Mining': Globe2, 'Digital Finance': BarChart3, 'Agriculture': Wheat,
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

const PendingGate = ({ deal, dp, language }: { deal: Deal; dp: any; language: UiLanguage }) => (
  <article className="bg-card border border-primary/20 rounded shadow-card overflow-hidden relative">
    <div className="absolute inset-0 bg-primary/5 backdrop-blur-[1px] z-10 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-10 h-10 bg-accent/10 border border-accent/30 rounded-full flex items-center justify-center mb-3">
        <Clock size={16} className="text-accent" />
      </div>
      <p className="font-serif text-foreground font-semibold text-sm mb-1">{dp.verificationPending}</p>
      <p className="text-xs text-muted-foreground max-w-[200px] leading-relaxed">{dp.verificationPendingBody}</p>
      <span className="mt-3 label-caps text-[0.58rem] text-accent border border-accent/30 px-2 py-0.5 rounded">{dp.awaitingApproval}</span>
    </div>
    <div className="blur-sm select-none pointer-events-none">
      <div className="p-5 border-b border-border">
        <h3 className="font-serif text-foreground font-semibold text-[0.95rem]">{localizeDealContent(deal, language).name}</h3>
        <p className="text-xs text-muted-foreground mt-1">{localizeDealContent(deal, language).sector} · {localizeDealContent(deal, language).country}</p>
      </div>
      <div className="p-5"><p className="text-xs text-muted-foreground line-clamp-3">{localizeDealContent(deal, language).summary}</p></div>
    </div>
  </article>
);

const DealCard = ({ deal, index, verificationStatus, isAuthenticated, dp, stageDisplay, language }: {
  deal: Deal; index: number; verificationStatus: VerificationStatus | null; isAuthenticated: boolean; dp: any; stageDisplay: (s: string) => string; language: UiLanguage;
}) => {
  const Icon = SECTOR_ICONS[deal.sector] ?? Globe2;
  const localizedDeal = localizeDealContent(deal, language);
  const lang = language === 'wo' ? 'fr' : language;
  const stageWord = lang === 'fr' ? 'Étape' : lang === 'zh' ? '阶段' : 'Stage';
  const isInstitutionalOnly = deal.institutional_only;
  const isVerified = verificationStatus === 'verified_institutional';
  const isPending = !!verificationStatus && verificationStatus === 'pending';

  if (isInstitutionalOnly && !isVerified) {
    if (!isAuthenticated) {
      return (
        <ScrollReveal variant="fade-up" delay={index * 80}>
          <AuthGate>
            <div className="p-5">
              <div className="flex items-center gap-1.5 mb-2">
                <Shield size={11} className="text-accent" />
                <span className="label-caps text-[0.6rem] text-accent">{dp.institutionalOnly}</span>
              </div>
              <h3 className="font-serif text-foreground font-semibold">{localizedDeal.name}</h3>
              <p className="text-xs text-muted-foreground mt-2">{localizedDeal.sector} · {localizedDeal.country}</p>
            </div>
          </AuthGate>
        </ScrollReveal>
      );
    }
    if (isPending) return <ScrollReveal variant="fade-up" delay={index * 80}><PendingGate deal={deal} dp={dp} language={language} /></ScrollReveal>;
    return (
      <ScrollReveal variant="fade-up" delay={index * 80}>
        <AuthGate>
          <div className="p-5">
            <Shield size={11} className="text-accent mb-2" />
            <h3 className="font-serif text-foreground font-semibold">{localizedDeal.name}</h3>
            <p className="text-xs text-muted-foreground mt-2">{dp.verifiedInstitutional}</p>
          </div>
        </AuthGate>
      </ScrollReveal>
    );
  }

  if (deal.locked && !isAuthenticated) {
    return (
      <ScrollReveal variant="fade-up" delay={index * 80}>
        <AuthGate>
          <div className="p-5">
            <h3 className="font-serif text-foreground font-semibold">{localizedDeal.name}</h3>
            <p className="text-xs text-muted-foreground mt-2">{localizedDeal.sector} · {localizedDeal.country}</p>
          </div>
        </AuthGate>
      </ScrollReveal>
    );
  }

  return (
    <ScrollReveal variant="fade-up" delay={index * 80}>
      <article className="bg-card border border-border rounded shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 overflow-hidden group">
        <div className="p-5 border-b border-border">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center shrink-0">
                <Icon size={15} className="text-primary" />
              </div>
              <div>
                <p className="label-caps text-muted-foreground text-[0.6rem]">{localizedDeal.sector}</p>
                <p className="text-[0.7rem] text-muted-foreground">{localizedDeal.country}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {deal.institutional_only && <span title={dp.institutionalOnly}><Shield size={9} className="text-accent" /></span>}
              <Activity size={10} className={STATUS_COLORS[deal.status]} />
              <span className={`label-caps text-[0.58rem] ${STATUS_COLORS[deal.status]}`}>{translateDealStatus(deal.status, language)}</span>
            </div>
          </div>
          <h3 className="font-serif text-foreground font-semibold text-[0.95rem] leading-snug group-hover:text-primary transition-colors">{localizedDeal.name}</h3>
        </div>
        <div className="p-5 space-y-4">
          <p className="text-xs text-muted-foreground leading-relaxed">{localizedDeal.summary}</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: dp.capital, value: deal.capital_requirement },
              { label: dp.targetReturn, value: deal.target_return },
              { label: dp.timeline, value: deal.timeline },
            ].map(m => (
              <div key={m.label} className="bg-muted/60 rounded p-2.5">
                <p className="label-caps text-muted-foreground text-[0.55rem] mb-1">{m.label}</p>
                <p className="font-serif text-foreground text-[0.8rem] font-semibold">{m.value}</p>
              </div>
            ))}
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`label-caps text-[0.6rem] px-2 py-0.5 rounded ${STAGE_COLORS[deal.stage]}`}>{stageDisplay(deal.stage)}</span>
              <span className="text-[0.65rem] text-muted-foreground">{stageWord} {STAGE_ORDER.indexOf(deal.stage) + 1}/{STAGE_ORDER.length}</span>
            </div>
            <StageBar stage={deal.stage} />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {localizedDeal.tags.map(tag => (
              <span key={tag} className="label-caps text-[0.55rem] border border-border text-muted-foreground px-2 py-0.5 rounded">{tag}</span>
            ))}
          </div>
          <div className="flex items-center justify-between pt-1">
            <Link to={`/deals/${deal.id}`} className="inline-flex items-center gap-1.5 text-[0.72rem] text-primary hover:text-primary-light font-semibold transition-colors">
              {dp.fullBrief} <ArrowRight size={11} />
            </Link>
            <Link to={`/report/${deal.id}`} className="inline-flex items-center gap-1 text-[0.68rem] text-accent hover:text-accent-light transition-colors">
              {dp.report} <ArrowRight size={10} />
            </Link>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
};

const DealFlow = () => {
  const { t, language } = useLanguage();
  const lang = language === 'wo' ? 'fr' : language;
  const dp = t.dealFlowPage;
  const { user } = useAuth();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loadingDeals, setLoadingDeals] = useState(true);
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus | null>(null);
  const [filterSector, setFilterSector] = useState<string>('All');
  const [filterStage, setFilterStage] = useState<string>('All');

  const stageDisplayMap: Record<string, string> = {
    'Origination': dp.stageOrigination,
    'Structuring': dp.stageStructuring,
    'Due Diligence': dp.stageDueDiligence,
    'Term Sheet': dp.stageTermSheet,
    'Closing': dp.stageClosing,
  };
  const stageDisplay = (s: string) => stageDisplayMap[s] || s;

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
      .then(({ data }) => { if (data) setVerificationStatus(data.verification_status as VerificationStatus); });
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
  const totalCapital = totalCapitalRaw >= 1000 ? `$${(totalCapitalRaw / 1000).toFixed(2)}B` : `$${totalCapitalRaw}M`;
  const showPendingBanner = user && verificationStatus === 'pending';

  return (
    <div className="min-h-screen pt-16">
      <SEOHead title="Deal Flow — Active Transactions" description="Institutional deal flow for Senegal and ECOWAS — active infrastructure, energy, mining, and fintech transactions with sovereign alignment." jsonLd={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Deal Flow' }} />
      {/* Header */}
      <section className="py-24 bg-atlantic-900 relative overflow-hidden">
        <PageHeroImage src={heroImage} alt="Institutional deal room overlooking the Dakar coastline" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{dp.headerLabel}</span>
            </div>
          </div>
          <div className="animate-fade-in-up animate-delay-100">
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">{dp.headerTitle}</h1>
              <p className="text-sand-300 body-editorial">{dp.headerBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pipeline Metrics */}
      <section className="py-10 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ScrollReveal variant="fade-up" delay={0}><DataCallout variant="gold" label={dp.activeOpp} value={loadingDeals ? '—' : `${activePipeline}`} description={dp.activeOppDesc} /></ScrollReveal>
            <ScrollReveal variant="fade-up" delay={80}><DataCallout variant="blue" label={dp.totalCapital} value={loadingDeals ? '—' : totalCapital} description={dp.totalCapitalDesc} /></ScrollReveal>
            <ScrollReveal variant="fade-up" delay={160}><DataCallout variant="green" label={dp.sectorsCovered} value={loadingDeals ? '—' : `${sectors.length - 1}`} description={dp.sectorsCoveredDesc} /></ScrollReveal>
            <ScrollReveal variant="fade-up" delay={240}><DataCallout variant="gold" label={dp.totalPipeline} value={loadingDeals ? '—' : `${deals.length}`} description={dp.totalPipelineDesc} /></ScrollReveal>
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
                {dp.signInPrompt} {deals.filter(d => d.locked).length} locked opportunities.{' '}
                <Link to="/login" className="text-accent hover:text-accent-light font-medium transition-colors">{dp.accessPortal}</Link>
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
                <span className="text-foreground font-medium">{dp.verificationPending}</span> {dp.verificationPendingBody}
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
              <span className="label-caps text-[0.6rem]">{dp.accessTiers}</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-secondary" />{dp.authenticated}</span>
              <span className="flex items-center gap-1.5"><Shield size={10} className="text-accent" />{dp.verifiedInstitutional}</span>
              {verificationStatus === 'verified_institutional' && (
                <span className="label-caps text-[0.6rem] text-secondary border border-secondary/30 px-2 py-0.5 rounded">{dp.fullAccess}</span>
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
              <span className="label-caps text-muted-foreground text-[0.65rem]">{dp.filterPipeline}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="flex flex-wrap gap-1">
                {sectors.map(s => (
                  <button key={s} onClick={() => setFilterSector(s)}
                    className={`px-3 py-1 text-xs rounded border transition-colors ${filterSector === s ? 'bg-accent text-atlantic-900 border-accent font-semibold' : 'border-border text-muted-foreground hover:border-accent/50 hover:text-foreground'}`}>
                    {s === 'All' ? (lang === 'fr' ? 'Tous' : lang === 'zh' ? '全部' : 'All') : translateDealSector(s, language)}
                  </button>
                ))}
              </div>
              <div className="w-px bg-border self-stretch hidden sm:block" />
              <select value={filterStage} onChange={e => setFilterStage(e.target.value)}
                className="px-3 py-1 text-xs bg-background border border-border rounded text-foreground focus:outline-none focus:border-accent/60">
                {stages.map(s => <option key={s} value={s}>{s === 'All' ? dp.allStages : stageDisplay(s)}</option>)}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Deal Grid */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          {loadingDeals ? (
            <div className="flex items-center justify-center py-24"><Loader2 size={24} className="text-accent animate-spin" /></div>
          ) : visibleDeals.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <p className="font-serif text-xl mb-2">{dp.noDeals}</p>
              <button onClick={() => { setFilterSector('All'); setFilterStage('All'); }} className="text-sm text-accent hover:text-accent-light transition-colors mt-2">{dp.clearFilters}</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {visibleDeals.map((deal, i) => (
                <DealCard key={deal.id} deal={deal} index={i} verificationStatus={verificationStatus} isAuthenticated={!!user} dp={dp} stageDisplay={stageDisplay} language={language} />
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
            <h2 className="font-serif text-sand-50 text-2xl font-bold mb-3">{dp.premiumTitle}</h2>
            <p className="text-sand-400 text-sm max-w-md mx-auto mb-7">{dp.premiumBody}</p>
            {deals.length > 0 && (
              <Link to={`/report/${deals[0].id}`} className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors">
                {dp.viewSampleReport} <ArrowRight size={14} />
              </Link>
            )}
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default DealFlow;
