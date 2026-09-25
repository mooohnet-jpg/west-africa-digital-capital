import { Lock, TrendingUp, Landmark, Users, ShieldCheck, Sparkles, ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import SEOHead from '@/components/SEOHead';
import rwaImage from '@/assets/rwa-digital.jpg';

const RWADigital = () => {
  const { t, language } = useLanguage();
  const lang = language;
  const rp = t.rwaPage;

  const subsections = [
    {
      id: 'infrastructure', label: rp.infraLabel, title: rp.infraTitle,
      opportunity: rp.infraOpp, capitalImpact: rp.infraCapital, regulatory: rp.infraReg,
      institutional: rp.infraInst, asian: rp.infraAsian,
      stats: [{ value: rp.infraStat1V, label: rp.infraStat1L }, { value: rp.infraStat2V, label: rp.infraStat2L }],
    },
    {
      id: 'mining', label: rp.miningLabel, title: rp.miningTitle,
      opportunity: rp.miningOpp, capitalImpact: rp.miningCapital, regulatory: rp.miningReg,
      institutional: rp.miningInst, asian: rp.miningAsian,
      stats: [{ value: rp.miningStat1V, label: rp.miningStat1L }, { value: rp.miningStat2V, label: rp.miningStat2L }],
    },
    {
      id: 'realestate', label: rp.realestateLabel, title: rp.realestateTitle,
      opportunity: rp.realestateOpp, capitalImpact: rp.realestateCapital, regulatory: rp.realestateReg,
      institutional: rp.realestateInst, asian: rp.realestateAsian,
      stats: [{ value: rp.realestateStat1V, label: rp.realestateStat1L }, { value: rp.realestateStat2V, label: rp.realestateStat2L }],
    },
    {
      id: 'agriculture', label: rp.agriLabel, title: rp.agriTitle,
      opportunity: rp.agriOpp, capitalImpact: rp.agriCapital, regulatory: rp.agriReg,
      institutional: rp.agriInst, asian: rp.agriAsian,
      stats: [{ value: rp.agriStat1V, label: rp.agriStat1L }, { value: rp.agriStat2V, label: rp.agriStat2L }],
    },
  ];

  const sovereigntyPillars = [
    { icon: TrendingUp, title: rp.sov1Title, body: rp.sov1Body },
    { icon: Landmark, title: rp.sov2Title, body: rp.sov2Body },
    { icon: ShieldCheck, title: rp.sov3Title, body: rp.sov3Body },
    { icon: Users, title: rp.sov4Title, body: rp.sov4Body },
    { icon: Sparkles, title: rp.sov5Title, body: rp.sov5Body },
  ];

  return (
    <div className="min-h-screen pt-16">
      <SEOHead title="RWA & Digital Assets — Tokenization" description="Real world asset tokenization for West African sovereignty — infrastructure bonds, mining royalties, and digital settlement frameworks." jsonLd={{ '@context': 'https://schema.org', '@type': 'Article', headline: 'RWA & Digital Assets — Tokenization' }} />
      {/* Header */}
      <section className="relative py-24 bg-atlantic-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={rwaImage} alt="RWA Digital Infrastructure" loading="lazy" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, hsl(218,42%,10%) 0%, hsl(218,42%,10%,0.7) 70%, transparent 100%)' }} />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{rp.headerLabel}</span>
            </div>
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">{rp.headerTitle}</h1>
              <p className="text-sand-300 body-editorial">{rp.headerBody}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Intro Callout */}
      <section className="py-12 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { v: 'gold' as const, l: rp.assetClassLabel, val: rp.assetClassValue, d: rp.assetClassDesc, delay: 0 },
              { v: 'blue' as const, l: rp.regStatusLabel, val: rp.regStatusValue, d: rp.regStatusDesc, delay: 80 },
              { v: 'green' as const, l: rp.instScopeLabel, val: rp.instScopeValue, d: rp.instScopeDesc, delay: 160 },
            ].map(s => (
              <ScrollReveal key={s.l} variant="fade-up" delay={s.delay}>
                <DataCallout variant={s.v} label={s.l} value={s.val} description={s.d} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Subsections — all unlocked */}
      {subsections.map((sub, index) => (
        <section key={sub.id} className={`py-16 ${index % 2 === 0 ? 'bg-background' : 'bg-gradient-section'}`}>
          <div className="container mx-auto px-4">
            {index > 0 && <div className="section-divider mb-16" />}
            <ScrollReveal variant="fade-up">
              <span className="label-caps text-accent text-[0.65rem] block mb-3">{sub.label}</span>
            </ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-6">
                <ScrollReveal variant="slide-left">
                  <h2 className="display-sm text-foreground">{sub.title}</h2>
                  <div className="mt-4">
                    <p className="label-caps text-primary text-[0.6rem] mb-2 border-l-2 border-primary pl-3">{rp.strategicOpp}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{sub.opportunity}</p>
                  </div>
                  <div className="data-callout mt-4">
                    <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">{rp.capitalMarketImpact}</p>
                    <p className="text-sm text-foreground leading-relaxed">{sub.capitalImpact}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div className="data-callout data-callout-primary">
                      <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">{rp.regConsiderations}</p>
                      <p className="text-xs text-foreground leading-relaxed">{sub.regulatory}</p>
                    </div>
                    <div className="data-callout data-callout-green">
                      <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">{rp.instAlignment}</p>
                      <p className="text-xs text-foreground leading-relaxed">{sub.institutional}</p>
                    </div>
                  </div>
                  <div className="bg-atlantic-900 rounded p-5 mt-4">
                    <p className="label-caps text-accent text-[0.6rem] mb-2">{rp.asianPartnerAngle}</p>
                    <p className="text-sm text-sand-300 leading-relaxed">{sub.asian}</p>
                  </div>
                </ScrollReveal>
              </div>
              <div className="space-y-4">
                {sub.stats.map((stat, i) => (
                  <ScrollReveal key={stat.label} variant="fade-up" delay={i * 100 + 150}>
                    <DataCallout variant="gold" value={stat.value} description={stat.label} />
                  </ScrollReveal>
                ))}
                <ScrollReveal variant="fade-up" delay={350}>
                  <div className="bg-card border border-border rounded p-5 shadow-card">
                    <p className="label-caps text-muted-foreground text-[0.6rem] mb-3">{rp.frameworkStatus}</p>
                    <div className="space-y-2">
                      {[rp.structuralAnalysis, rp.regulatoryMapping, rp.institutionalOutreach, rp.dealStructuring].map((step, i) => (
                        <div key={step} className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${i < 2 ? 'bg-secondary' : 'bg-muted-foreground/30'}`} />
                          <span className="text-xs text-muted-foreground">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Sovereignty & Tokenization Narrative — Redesigned */}
      <section className="py-24 bg-atlantic-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, hsl(38,62%,52%) 0%, transparent 40%), radial-gradient(circle at 80% 20%, hsl(155,45%,30%) 0%, transparent 35%)' }} />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-accent" />
                <span className="label-caps text-accent text-[0.7rem] tracking-widest">{rp.sovereigntyLabel}</span>
                <div className="h-px w-12 bg-accent" />
              </div>
              <h2 className="font-serif text-sand-50 text-3xl md:text-4xl font-bold mb-6 leading-tight">{rp.sovereigntyTitle}</h2>
              <p className="text-sand-300 text-base leading-relaxed max-w-2xl mx-auto">{rp.sovereigntyBody}</p>
            </div>
          </ScrollReveal>

          {/* Three-pillar CTA hero */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 max-w-5xl mx-auto mb-16">
            {[
              { label: rp.ctaPillar1Title, desc: rp.ctaPillar1Desc, gradient: 'from-accent/20 to-accent/5', border: 'border-accent/30', iconColor: 'text-accent' },
              { label: rp.ctaPillar2Title, desc: rp.ctaPillar2Desc, gradient: 'from-secondary/20 to-secondary/5', border: 'border-secondary/30', iconColor: 'text-secondary' },
              { label: rp.ctaPillar3Title, desc: rp.ctaPillar3Desc, gradient: 'from-primary/20 to-primary/5', border: 'border-primary/30', iconColor: 'text-primary' },
            ].map((pillar, i) => (
              <ScrollReveal key={pillar.label} variant="fade-up" delay={i * 120}>
                <div className={`bg-gradient-to-b ${pillar.gradient} border ${pillar.border} p-8 h-full ${i === 0 ? 'rounded-l-xl' : i === 2 ? 'rounded-r-xl' : ''} ${i === 1 ? 'border-x-0 md:border-x' : ''}`}>
                  <div className={`w-12 h-12 rounded-lg bg-atlantic-800 border border-sand-200/10 flex items-center justify-center mb-5 ${pillar.iconColor}`}>
                    <span className="font-serif text-xl font-bold">{i + 1}</span>
                  </div>
                  <h3 className="font-serif text-sand-50 text-xl font-bold mb-3">{pillar.label}</h3>
                  <p className="text-sand-300 text-sm leading-relaxed">{pillar.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Detailed pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {sovereigntyPillars.map((pillar, i) => (
              <ScrollReveal key={pillar.title} variant="fade-up" delay={i * 80}>
                <div className={`bg-atlantic-800/80 backdrop-blur border border-sand-200/10 rounded-xl p-6 h-full hover:border-accent/30 transition-all duration-300 group ${i === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
                  <div className="w-11 h-11 bg-accent/10 border border-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <pillar.icon className="text-accent" size={18} />
                  </div>
                  <h3 className="font-serif text-sand-50 text-lg font-semibold mb-3">{pillar.title}</h3>
                  <p className="text-sand-300 text-xs leading-relaxed">{pillar.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA */}
          <ScrollReveal variant="scale" delay={200}>
            <div className="max-w-2xl mx-auto text-center mt-16">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/portal/rwa-models" className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-atlantic-900 font-bold text-sm rounded-lg hover:bg-accent-light transition-colors shadow-lg shadow-accent/20">
                  {lang === 'wo' ? 'Seetlu Modeli Tëralinu RWA yi' : lang === 'fr' ? 'Explorer les Modèles de Structuration ARR' : lang === 'it' ? 'Esplora i Modelli di Strutturazione RWA' : lang === 'zh' ? '探索RWA结构化模型' : 'Explore RWA Structuring Models'} <ArrowRight size={16} />
                </Link>
                <Link to="/rwa-pdf" className="inline-flex items-center gap-2 px-8 py-4 border border-sand-200/30 text-sand-200 font-semibold text-sm rounded-lg hover:border-accent/60 hover:text-accent transition-colors">
                  <Download size={16} />
                  {lang === 'wo' ? 'Rapoor Strateji RWA (PDF)' : lang === 'fr' ? 'Rapport Stratégique RWA (PDF)' : lang === 'it' ? 'Rapporto Strategico RWA (PDF)' : lang === 'zh' ? 'RWA战略报告 (PDF)' : 'RWA Strategic Report (PDF)'}
                </Link>
                <Link to="/solar-pdf" className="inline-flex items-center gap-2 px-8 py-4 border border-sand-200/30 text-sand-200 font-semibold text-sm rounded-lg hover:border-accent/60 hover:text-accent transition-colors">
                  <Download size={16} />
                  {lang === 'wo' ? 'Rapoor Tokenisasiyoŋu Energi Jant (PDF)' : lang === 'fr' ? 'Rapport Tokenisation Solaire (PDF)' : lang === 'it' ? 'Rapporto Tokenizzazione Solare (PDF)' : lang === 'zh' ? '太阳能代币化报告 (PDF)' : 'Solar Tokenization Report (PDF)'}
                </Link>
              </div>
              <p className="text-sand-500 text-xs mt-4">{lang === 'wo' ? 'Jot ci cadre yu leer ci tokenisasiyoŋ, gindi yu yoon ak gindi ngir tëralin yu kuréel yi.' : lang === 'fr' ? 'Accédez aux cadres de tokenisation détaillés, aux guides réglementaires et aux guides de structuration institutionnelle.' : lang === 'it' ? 'Accedi a framework di tokenizzazione dettagliati, mappe normative e guide alla strutturazione istituzionale.' : lang === 'zh' ? '获取详细的代币化框架、监管蓝图和机构结构化指南。' : 'Access detailed tokenization frameworks, regulatory blueprints, and institutional structuring guides.'}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stablecoin Teaser */}
      <section className="py-16 bg-atlantic-800 border-y border-sand-200/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal variant="scale">
              <div className="flex items-center justify-center gap-3 mb-5">
                <div className="h-px w-8 bg-accent" />
                <span className="label-caps text-accent text-[0.65rem]">{rp.stablecoinLabel}</span>
                <div className="h-px w-8 bg-accent" />
              </div>
              <h2 className="font-serif text-sand-50 text-2xl font-bold mb-4">{rp.stablecoinTitle}</h2>
              <p className="text-sand-400 text-sm leading-relaxed mb-7">{rp.stablecoinBody}</p>
              <Link to="/insights" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors">
                <Lock size={14} />
                {rp.stablecoinBtn}
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RWADigital;
