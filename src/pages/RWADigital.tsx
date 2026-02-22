import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import AuthGate from '@/components/AuthGate';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import rwaImage from '@/assets/rwa-digital.jpg';

const RWADigital = () => {
  const { t } = useLanguage();
  const rp = t.rwaPage;

  const subsections = [
    {
      id: 'infrastructure', label: rp.infraLabel, title: rp.infraTitle,
      opportunity: rp.infraOpp, capitalImpact: rp.infraCapital, regulatory: rp.infraReg,
      institutional: rp.infraInst, asian: rp.infraAsian,
      stats: [{ value: rp.infraStat1V, label: rp.infraStat1L }, { value: rp.infraStat2V, label: rp.infraStat2L }],
      locked: false,
    },
    {
      id: 'mining', label: rp.miningLabel, title: rp.miningTitle,
      opportunity: rp.miningOpp, capitalImpact: rp.miningCapital, regulatory: rp.miningReg,
      institutional: rp.miningInst, asian: rp.miningAsian,
      stats: [{ value: rp.miningStat1V, label: rp.miningStat1L }, { value: rp.miningStat2V, label: rp.miningStat2L }],
      locked: false,
    },
    {
      id: 'realestate', label: rp.realestateLabel, title: rp.realestateTitle,
      opportunity: rp.realestateOpp, capitalImpact: rp.realestateCapital, regulatory: rp.realestateReg,
      institutional: rp.realestateInst, asian: rp.realestateAsian,
      stats: [{ value: rp.realestateStat1V, label: rp.realestateStat1L }, { value: rp.realestateStat2V, label: rp.realestateStat2L }],
      locked: true,
    },
    {
      id: 'agriculture', label: rp.agriLabel, title: rp.agriTitle,
      opportunity: rp.agriOpp, capitalImpact: rp.agriCapital, regulatory: rp.agriReg,
      institutional: rp.agriInst, asian: rp.agriAsian,
      stats: [{ value: rp.agriStat1V, label: rp.agriStat1L }, { value: rp.agriStat2V, label: rp.agriStat2L }],
      locked: true,
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="relative py-24 bg-atlantic-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={rwaImage} alt="RWA Digital Infrastructure" className="w-full h-full object-cover" />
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

      {/* Subsections */}
      {subsections.map((sub, index) => (
        <section key={sub.id} className={`py-16 ${index % 2 === 0 ? 'bg-background' : 'bg-gradient-section'}`}>
          <div className="container mx-auto px-4">
            {index > 0 && <div className="section-divider mb-16" />}
            {sub.locked ? (
              <ScrollReveal variant="fade-up">
                <AuthGate>
                  <div className="max-w-2xl">
                    <span className="label-caps text-muted-foreground text-[0.6rem] block mb-3">{sub.label}</span>
                    <h2 className="display-sm text-foreground">{sub.title}</h2>
                  </div>
                </AuthGate>
              </ScrollReveal>
            ) : (
              <>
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
              </>
            )}
          </div>
        </section>
      ))}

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