import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/i18n/LanguageContext';
import { useEffect, useState } from 'react';
import { ArrowLeft, Sparkles, Globe, Loader2, AlertTriangle, TrendingUp, Shield, BarChart3, Send, Save } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import ScrollReveal from '@/components/ScrollReveal';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

type RiskLevel = 'low' | 'medium' | 'high';

interface AIAnalysis {
  suggestions?: string[];
  risk_assessment?: {
    overall_level: RiskLevel;
    political_risk: RiskLevel;
    market_risk: RiskLevel;
    regulatory_risk: RiskLevel;
    execution_risk: RiskLevel;
    fx_risk: RiskLevel;
    summary: string;
  };
  financial_projections?: {
    estimated_irr: string;
    estimated_npv: string;
    payback_period: string;
    confidence: string;
    assumptions: string;
  };
  sector_context?: string;
  institutional_alignment?: string;
  comparable_deals?: string;
}

interface EnrichmentData {
  world_bank?: Record<string, { value: string; year: string }>;
  imf?: { 'GDP Growth Forecast'?: { year: string; value: string }[]; source?: string } | null;
  sector_intelligence?: string | null;
}

const SECTORS = ['Energy & Gas', 'Ports & Logistics', 'Real Estate', 'Agriculture', 'Digital Finance', 'Mining', 'Infrastructure', 'Tourism'];
const COUNTRIES = ['Senegal', 'Côte d\'Ivoire', 'Ghana', 'Nigeria', 'Mali', 'Burkina Faso', 'Guinea', 'Niger', 'Togo', 'Benin'];

const ProposalSubmission = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const p = t.proposalPage;

  const [form, setForm] = useState({
    title: '', sector: '', proposal_type: 'deal' as 'deal' | 'tender' | 'partnership' | 'infrastructure',
    country: 'Senegal', summary: '', detailed_description: '',
    capital_requirement: '', target_return: '', timeline: '', tags: '',
  });

  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);
  const [enrichment, setEnrichment] = useState<EnrichmentData | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [enriching, setEnriching] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { if (!authLoading && !user) navigate('/login'); }, [user, authLoading, navigate]);

  if (authLoading || !user) return null;

  const handleChange = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  const runAIAnalysis = async () => {
    if (!form.title || !form.summary) { toast.error('Please fill in title and summary first'); return; }
    setAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-proposal-analysis', { body: form });
      if (error) throw error;
      setAiAnalysis(data?.analysis || null);
      toast.success('AI analysis complete');
    } catch { toast.error('Analysis failed. Please try again.'); }
    setAnalyzing(false);
  };

  const runEnrichment = async () => {
    setEnriching(true);
    try {
      const { data, error } = await supabase.functions.invoke('enrich-proposal-data', {
        body: { country: form.country, sector: form.sector },
      });
      if (error) throw error;
      setEnrichment(data || null);
      toast.success('Data enrichment complete');
    } catch { toast.error('Enrichment failed. Please try again.'); }
    setEnriching(false);
  };

  const handleSubmit = async (status: 'draft' | 'submitted') => {
    if (status === 'submitted' && (!form.title || !form.summary || !form.sector)) {
      toast.error('Please fill in required fields'); return;
    }
    setSubmitting(true);
    try {
      const insertData: any = {
        user_id: user.id,
        title: form.title,
        sector: form.sector || 'General',
        country: form.country,
        summary: form.summary,
        detailed_description: form.detailed_description || null,
        capital_requirement: form.capital_requirement || null,
        target_return: form.target_return || null,
        timeline: form.timeline || null,
        tags: form.tags ? form.tags.split(',').map(t => t.trim()) : [],
        proposal_type: form.proposal_type,
        status,
        ai_analysis: aiAnalysis || {},
        risk_assessment: aiAnalysis?.risk_assessment || {},
        financial_projections: aiAnalysis?.financial_projections || {},
      };
      const { error } = await supabase.from('proposals').insert(insertData);
      if (error) throw error;
      toast.success(status === 'submitted' ? p.successSubmit : p.successDraft);
      navigate('/portal');
    } catch (err: any) { toast.error(err.message || 'Failed to save proposal'); }
    setSubmitting(false);
  };

  const riskColor = (level?: RiskLevel) => level === 'low' ? 'text-secondary' : level === 'high' ? 'text-destructive' : 'text-accent';
  const riskLabel = (level?: RiskLevel) => level === 'low' ? p.lowRisk : level === 'high' ? p.highRisk : p.medRisk;
  const typeOptions = [
    { value: 'deal', label: p.typeDeal }, { value: 'tender', label: p.typeTender },
    { value: 'partnership', label: p.typePartnership }, { value: 'infrastructure', label: p.typeInfrastructure },
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="py-16 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <Link to="/portal" className="inline-flex items-center gap-1.5 text-accent text-xs mb-6 hover:text-accent-light transition-colors">
              <ArrowLeft size={12} /> {p.backToPortal}
            </Link>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{p.headerLabel}</span>
            </div>
            <h1 className="display-lg text-sand-50 mb-3">{p.headerTitle}</h1>
            <p className="text-sand-300 text-sm max-w-2xl leading-relaxed">{p.headerDesc}</p>
          </ScrollReveal>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            <ScrollReveal variant="fade-up">
              <div className="bg-card border border-border rounded-lg p-6 shadow-card space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">{p.titleLabel} *</label>
                    <input value={form.title} onChange={e => handleChange('title', e.target.value)} placeholder={p.titlePlaceholder}
                      className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none" />
                  </div>
                  <div>
                    <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">{p.typeLabel}</label>
                    <select value={form.proposal_type} onChange={e => handleChange('proposal_type', e.target.value)}
                      className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none">
                      {typeOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">{p.sectorLabel} *</label>
                    <select value={form.sector} onChange={e => handleChange('sector', e.target.value)}
                      className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none">
                      <option value="">{p.sectorPlaceholder}</option>
                      {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">{p.countryLabel}</label>
                    <select value={form.country} onChange={e => handleChange('country', e.target.value)}
                      className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none">
                      {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">{p.summaryLabel} *</label>
                  <Textarea value={form.summary} onChange={e => handleChange('summary', e.target.value)} placeholder={p.summaryPlaceholder} rows={3} />
                </div>

                <div>
                  <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">{p.detailLabel}</label>
                  <Textarea value={form.detailed_description} onChange={e => handleChange('detailed_description', e.target.value)} placeholder={p.detailPlaceholder} rows={5} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">{p.capitalLabel}</label>
                    <input value={form.capital_requirement} onChange={e => handleChange('capital_requirement', e.target.value)} placeholder={p.capitalPlaceholder}
                      className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none" />
                  </div>
                  <div>
                    <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">{p.returnLabel}</label>
                    <input value={form.target_return} onChange={e => handleChange('target_return', e.target.value)} placeholder={p.returnPlaceholder}
                      className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none" />
                  </div>
                  <div>
                    <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">{p.timelineLabel}</label>
                    <input value={form.timeline} onChange={e => handleChange('timeline', e.target.value)} placeholder={p.timelinePlaceholder}
                      className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none" />
                  </div>
                </div>

                <div>
                  <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">{p.tagsLabel}</label>
                  <input value={form.tags} onChange={e => handleChange('tags', e.target.value)} placeholder={p.tagsPlaceholder}
                    className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none" />
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <button onClick={runAIAnalysis} disabled={analyzing}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent border border-accent/20 rounded-md text-sm font-medium hover:bg-accent/20 transition-colors disabled:opacity-50">
                    {analyzing ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                    {analyzing ? p.aiAnalyzing : p.aiAnalysis}
                  </button>
                  <button onClick={runEnrichment} disabled={enriching || !form.country}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-md text-sm font-medium hover:bg-secondary/20 transition-colors disabled:opacity-50">
                    {enriching ? <Loader2 size={14} className="animate-spin" /> : <Globe size={14} />}
                    {enriching ? p.enriching : p.enrichData}
                  </button>
                </div>

                <div className="flex gap-3 pt-4 border-t border-border">
                  <button onClick={() => handleSubmit('draft')} disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-muted text-muted-foreground rounded-md text-sm font-medium hover:bg-muted/80 transition-colors disabled:opacity-50">
                    <Save size={14} /> {p.saveDraft}
                  </button>
                  <button onClick={() => handleSubmit('submitted')} disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50">
                    {submitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                    {submitting ? p.submittingBtn : p.submitBtn}
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right sidebar - AI results */}
          <div className="space-y-6">
            {/* AI Analysis Results */}
            {aiAnalysis && (
              <>
                {/* Risk Assessment */}
                {aiAnalysis.risk_assessment && (
                  <ScrollReveal variant="fade-up">
                    <div className="bg-card border border-border rounded-lg shadow-card">
                      <div className="p-4 border-b border-border flex items-center gap-2">
                        <Shield size={14} className="text-accent" />
                        <h3 className="font-serif text-foreground font-semibold text-sm">{p.riskAssessment}</h3>
                      </div>
                      <div className="p-4 space-y-3">
                        {(['political_risk', 'market_risk', 'regulatory_risk', 'execution_risk', 'fx_risk'] as const).map(key => (
                          <div key={key} className="flex justify-between items-center text-sm">
                            <span className="text-muted-foreground capitalize">{key.replace('_', ' ')}</span>
                            <span className={`font-medium ${riskColor(aiAnalysis.risk_assessment?.[key])}`}>
                              {riskLabel(aiAnalysis.risk_assessment?.[key])}
                            </span>
                          </div>
                        ))}
                        <div className="pt-2 border-t border-border">
                          <p className="text-xs text-muted-foreground">{aiAnalysis.risk_assessment.summary}</p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                )}

                {/* Financial Forecast */}
                {aiAnalysis.financial_projections && (
                  <ScrollReveal variant="fade-up" delay={80}>
                    <div className="bg-card border border-border rounded-lg shadow-card">
                      <div className="p-4 border-b border-border flex items-center gap-2">
                        <BarChart3 size={14} className="text-secondary" />
                        <h3 className="font-serif text-foreground font-semibold text-sm">{p.financialForecast}</h3>
                      </div>
                      <div className="p-4 space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{p.irrLabel}</span>
                          <span className="font-semibold text-foreground">{aiAnalysis.financial_projections.estimated_irr}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{p.npvLabel}</span>
                          <span className="font-semibold text-foreground">{aiAnalysis.financial_projections.estimated_npv}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{p.paybackLabel}</span>
                          <span className="font-semibold text-foreground">{aiAnalysis.financial_projections.payback_period}</span>
                        </div>
                        <div className="pt-2 border-t border-border">
                          <p className="text-xs text-muted-foreground">{aiAnalysis.financial_projections.assumptions}</p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                )}

                {/* Suggestions */}
                {aiAnalysis.suggestions && aiAnalysis.suggestions.length > 0 && (
                  <ScrollReveal variant="fade-up" delay={160}>
                    <div className="bg-card border border-border rounded-lg shadow-card">
                      <div className="p-4 border-b border-border flex items-center gap-2">
                        <Sparkles size={14} className="text-accent" />
                        <h3 className="font-serif text-foreground font-semibold text-sm">AI Suggestions</h3>
                      </div>
                      <div className="p-4">
                        <ul className="space-y-2.5">
                          {aiAnalysis.suggestions.map((s, i) => (
                            <li key={i} className="flex gap-2 text-xs text-muted-foreground">
                              <TrendingUp size={10} className="text-accent shrink-0 mt-0.5" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </ScrollReveal>
                )}
              </>
            )}

            {/* Enrichment Data */}
            {enrichment && (
              <ScrollReveal variant="fade-up" delay={240}>
                <div className="bg-card border border-border rounded-lg shadow-card">
                  <div className="p-4 border-b border-border flex items-center gap-2">
                    <Globe size={14} className="text-secondary" />
                    <h3 className="font-serif text-foreground font-semibold text-sm">{p.worldBankData}</h3>
                  </div>
                  <div className="p-4 space-y-2.5">
                    {enrichment.world_bank && Object.entries(enrichment.world_bank).map(([key, val]) => (
                      <div key={key} className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{key}</span>
                        <span className="font-medium text-foreground">{val.value} ({val.year})</span>
                      </div>
                    ))}
                    {enrichment.imf?.['GDP Growth Forecast'] && (
                      <div className="pt-2 border-t border-border">
                        <p className="label-caps text-[0.55rem] text-accent mb-1.5">{p.imfData}</p>
                        {enrichment.imf['GDP Growth Forecast'].map(f => (
                          <div key={f.year} className="flex justify-between text-xs">
                            <span className="text-muted-foreground">{f.year}</span>
                            <span className="font-medium text-foreground">{f.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {enrichment.sector_intelligence && (
                      <div className="pt-2 border-t border-border">
                        <p className="text-xs text-muted-foreground leading-relaxed">{enrichment.sector_intelligence}</p>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* Empty state */}
            {!aiAnalysis && !enrichment && (
              <ScrollReveal variant="fade-up">
                <div className="bg-card border border-border rounded-lg p-6 shadow-card text-center">
                  <AlertTriangle size={24} className="mx-auto mb-3 text-muted-foreground opacity-30" />
                  <p className="text-sm text-muted-foreground">Fill in the form and click "AI Analysis" or "Enrich with Economic Data" to see results here.</p>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProposalSubmission;
