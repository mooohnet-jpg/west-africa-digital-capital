import { ArrowRight, Zap, Anchor, Building2, Wheat, BarChart3, Globe2, Lock, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import AuthGate from '@/components/AuthGate';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';

interface SectorBlock {
  icon: LucideIcon;
  id: string;
  label: string;
  title: string;
  body: string;
  opportunity: string;
  risk: string;
  alignment: string;
  stat: string;
  statLabel: string;
  locked?: boolean;
}

const Sectors = () => {
  const { t } = useLanguage();
  const sp = t.sectorsPage;

  const sectors: SectorBlock[] = [
    { icon: Zap, id: 'energy', label: t.sectors.energyLabel, title: t.sectors.energyTitle, body: sp.energyBody, opportunity: sp.energyOpp, risk: sp.energyRisk, alignment: sp.energyAlign, stat: sp.energyStat, statLabel: sp.energyStatLabel },
    { icon: Anchor, id: 'logistics', label: t.sectors.portsLabel, title: t.sectors.portsTitle, body: sp.logisticsBody, opportunity: sp.logisticsOpp, risk: sp.logisticsRisk, alignment: sp.logisticsAlign, stat: sp.logisticsStat, statLabel: sp.logisticsStatLabel },
    { icon: Building2, id: 'realestate', label: t.sectors.realEstateLabel, title: t.sectors.realEstateTitle, body: sp.realestateBody, opportunity: sp.realestateOpp, risk: sp.realestateRisk, alignment: sp.realestateAlign, stat: sp.realestateStat, statLabel: sp.realestateStatLabel },
    { icon: Wheat, id: 'agriculture', label: t.sectors.agricultureLabel, title: t.sectors.agricultureTitle, body: sp.agricultureBody, opportunity: sp.agricultureOpp, risk: sp.agricultureRisk, alignment: sp.agricultureAlign, stat: sp.agricultureStat, statLabel: sp.agricultureStatLabel },
    { icon: BarChart3, id: 'fintech', label: t.sectors.fintechLabel, title: t.sectors.fintechTitle, body: sp.fintechBody, opportunity: sp.fintechOpp, risk: sp.fintechRisk, alignment: sp.fintechAlign, stat: sp.fintechStat, statLabel: sp.fintechStatLabel, locked: true },
    { icon: Globe2, id: 'mining', label: t.sectors.miningLabel, title: t.sectors.miningTitle, body: sp.miningBody, opportunity: sp.miningOpp, risk: sp.miningRisk, alignment: sp.miningAlign, stat: sp.miningStat, statLabel: sp.miningStatLabel, locked: true },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 bg-atlantic-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, hsl(38,62%,52%) 40px, hsl(38,62%,52%) 41px)' }} />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{sp.headerLabel}</span>
            </div>
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">{sp.headerTitle}</h1>
              <p className="text-sand-300 body-editorial">{sp.headerBody}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Sectors */}
      <div className="bg-gradient-section">
        {sectors.map((sector, index) => (
          <section key={sector.id} className={`py-16 ${index % 2 === 1 ? 'bg-background' : ''}`}>
            <div className="container mx-auto px-4">
              {index > 0 && <div className="section-divider mb-16" />}
              {sector.locked ? (
                <ScrollReveal variant="fade-up">
                  <AuthGate>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      <div className="lg:col-span-2">
                        <h2 className="display-sm text-foreground">{sector.title}</h2>
                      </div>
                    </div>
                  </AuthGate>
                </ScrollReveal>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  <div className="lg:col-span-2">
                    <ScrollReveal variant="slide-left">
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-9 h-9 bg-primary/10 rounded flex items-center justify-center">
                          <sector.icon size={17} className="text-primary" />
                        </div>
                        <span className="label-caps text-muted-foreground text-[0.6rem]">{sector.label}</span>
                      </div>
                      <h2 className="display-sm text-foreground mb-5">{sector.title}</h2>
                      <p className="body-editorial text-muted-foreground mb-8">{sector.body}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="data-callout">
                          <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">{sp.capitalMarketOpp}</p>
                          <p className="text-sm text-foreground leading-relaxed">{sector.opportunity}</p>
                        </div>
                        <div className="data-callout data-callout-primary">
                          <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">{sp.institutionalAlignment}</p>
                          <p className="text-sm text-foreground leading-relaxed">{sector.alignment}</p>
                        </div>
                      </div>
                      <div className="mt-4 data-callout data-callout-green">
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">{sp.riskConsiderations}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{sector.risk}</p>
                      </div>
                    </ScrollReveal>
                  </div>
                  <div className="space-y-4">
                    <ScrollReveal variant="fade-up" delay={150}>
                      <DataCallout variant="gold" label={sp.keyMetric} value={sector.stat} description={sector.statLabel} />
                    </ScrollReveal>
                    <ScrollReveal variant="fade-up" delay={230}>
                      <div className="bg-card border border-border rounded p-5 shadow-card">
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-3">{sp.asianPartnerAngle}</p>
                        <p className="text-sm text-foreground font-medium mb-2">{sp.asianPartnerCountries}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{sp.asianPartnerBody}</p>
                      </div>
                    </ScrollReveal>
                  </div>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      {/* Deal Flow CTA */}
      <section className="py-16 bg-atlantic-900">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal variant="scale">
            <div className="w-12 h-12 bg-accent/10 border border-accent/30 rounded-full flex items-center justify-center mx-auto mb-5">
              <Lock className="text-accent" size={18} />
            </div>
            <h2 className="font-serif text-sand-50 text-2xl font-bold mb-3">{sp.dealFlowTitle}</h2>
            <p className="text-sand-400 text-sm max-w-md mx-auto mb-7">{sp.dealFlowBody}</p>
            <Link to="/deal-flow" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors">
              <ArrowRight size={14} />
              {sp.dealFlowBtn}
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Sectors;
