import { ArrowRight, Zap, Anchor, Building2, Wheat, BarChart3, Globe2, Lock, Sun, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import AuthGate from '@/components/AuthGate';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import SEOHead from '@/components/SEOHead';
import PageHeroImage from '@/components/PageHeroImage';
import heroImage from '@/assets/sectors-hero.jpg';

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
  const { t, language } = useLanguage();
  const lang = language;
  const sp = t.sectorsPage;

  const sectors: SectorBlock[] = [
    { icon: Zap, id: 'energy', label: t.sectors.energyLabel, title: t.sectors.energyTitle, body: sp.energyBody, opportunity: sp.energyOpp, risk: sp.energyRisk, alignment: sp.energyAlign, stat: sp.energyStat, statLabel: sp.energyStatLabel },
    { icon: Anchor, id: 'logistics', label: t.sectors.portsLabel, title: t.sectors.portsTitle, body: sp.logisticsBody, opportunity: sp.logisticsOpp, risk: sp.logisticsRisk, alignment: sp.logisticsAlign, stat: sp.logisticsStat, statLabel: sp.logisticsStatLabel },
    { icon: Building2, id: 'realestate', label: t.sectors.realEstateLabel, title: t.sectors.realEstateTitle, body: sp.realestateBody, opportunity: sp.realestateOpp, risk: sp.realestateRisk, alignment: sp.realestateAlign, stat: sp.realestateStat, statLabel: sp.realestateStatLabel },
    { icon: Wheat, id: 'agriculture', label: t.sectors.agricultureLabel, title: t.sectors.agricultureTitle, body: sp.agricultureBody, opportunity: sp.agricultureOpp, risk: sp.agricultureRisk, alignment: sp.agricultureAlign, stat: sp.agricultureStat, statLabel: sp.agricultureStatLabel },
    { icon: BarChart3, id: 'fintech', label: t.sectors.fintechLabel, title: t.sectors.fintechTitle, body: sp.fintechBody, opportunity: sp.fintechOpp, risk: sp.fintechRisk, alignment: sp.fintechAlign, stat: sp.fintechStat, statLabel: sp.fintechStatLabel },
    { icon: Globe2, id: 'mining', label: t.sectors.miningLabel, title: t.sectors.miningTitle, body: sp.miningBody, opportunity: sp.miningOpp, risk: sp.miningRisk, alignment: sp.miningAlign, stat: sp.miningStat, statLabel: sp.miningStatLabel },
    { icon: Sun, id: 'solar',
      label: lang === 'wo' ? 'Energi Jant' : lang === 'fr' ? 'Énergie Solaire' : lang === 'zh' ? '太阳能' : lang === 'it' ? 'Energia Solare' : 'Solar Energy',
      title: lang === 'wo' ? 'Tokenisasiyoŋu Energi Jant ak Leeral Àll yi' : lang === 'fr' ? 'Tokenisation Solaire & Électrification Rurale' : lang === 'zh' ? '太阳能代币化与农村电气化' : lang === 'it' ? 'Tokenizzazione Solare & Elettrificazione Rurale' : 'Solar Tokenization & Rural Electrification',
      body: lang === 'wo'
        ? 'Senegaal am na leeru jant bu am doole lool (5,5–6,5 kWh/m²/bés), loolu dugal ko ci marse energi jant yi gën a xiir ci Afrik. Tokenisasiyoŋu projee energi jant yi — mini-réseaux yu àll yi ba ci tool yu mag yi — mën na ubbi investissement ci ñépp, gaawal liggéey bi, te sos ay njariñ yu sax ngir askan yi, ànd ak liggéeykat energi jant yu Siin yi.'
        : lang === 'fr'
        ? 'Le Sénégal bénéficie d\'un rayonnement solaire exceptionnel (5,5–6,5 kWh/m²/jour), positionnant le pays parmi les marchés solaires les plus attractifs d\'Afrique. La tokenisation des projets solaires — des mini-réseaux ruraux aux fermes à l\'échelle industrielle — peut démocratiser l\'investissement, accélérer le déploiement et créer des flux de revenus durables pour les communautés locales, en coopération avec les producteurs solaires chinois.'
        : lang === 'zh'
        ? '塞内加尔拥有5.5–6.5 kWh/m²/天的卓越太阳辐射量，是非洲最具吸引力的太阳能市场之一。太阳能项目代币化——从农村微电网到工业规模太阳能农场——可以民主化投资、加速部署，并与中国领先的太阳能制造商合作，为当地社区创造可持续收入流。'
        : lang === 'it'
        ? 'Il Senegal gode di un irraggiamento solare eccezionale (5,5–6,5 kWh/m²/giorno), che lo colloca tra i mercati solari più attraenti dell\'Africa. La tokenizzazione dei progetti solari — dalle mini-reti rurali agli impianti su scala industriale — può democratizzare l\'investimento, accelerare l\'implementazione e creare flussi di ricavi sostenibili per le comunità locali, in cooperazione con i produttori solari cinesi.'
        : 'Senegal enjoys exceptional solar irradiation of 5.5–6.5 kWh/m²/day, positioning it among Africa\'s most attractive solar markets. Tokenization of solar projects — from rural mini-grids to utility-scale solar farms — can democratize investment, accelerate deployment, and create sustainable revenue streams for local communities in cooperation with Chinese solar manufacturers.',
      opportunity: lang === 'wo' ? 'Mini-réseaux yu tokenise, obligations vertes, crédits carbone, denc energi ci batri' : lang === 'fr' ? 'Mini-réseaux tokenisés, obligations vertes, crédits carbone, stockage par batterie' : lang === 'zh' ? '代币化微电网、绿色债券、碳信用、电池储能' : lang === 'it' ? 'Mini-reti tokenizzate, green bond, crediti di carbonio, stoccaggio a batteria' : 'Tokenized mini-grids, green bonds, carbon credits, battery storage',
      risk: lang === 'wo' ? 'Cadre réglementaire bu ngi tabax, riskab jant bu dul sax, boole ci réseau bi' : lang === 'fr' ? 'Cadre réglementaire en développement, risque d\'intermittence, intégration réseau' : lang === 'zh' ? '监管框架发展中，间歇性风险，电网整合' : lang === 'it' ? 'Quadro normativo in evoluzione, rischio di intermittenza, integrazione con la rete' : 'Regulatory framework in development, intermittency risk, grid integration',
      alignment: lang === 'wo' ? 'BCEAO, SENELEC, PERACOD, liggéeykat yu Siin (LONGi, JA Solar)' : lang === 'fr' ? 'BCEAO, SENELEC, PERACOD, fabricants chinois (LONGi, JA Solar)' : lang === 'zh' ? 'BCEAO、SENELEC、PERACOD、中国制造商（隆基、晶澳）' : lang === 'it' ? 'BCEAO, SENELEC, PERACOD, produttori cinesi (LONGi, JA Solar)' : 'BCEAO, SENELEC, PERACOD, Chinese manufacturers (LONGi, JA Solar)',
      stat: '2 500 MW',
      statLabel: lang === 'wo' ? 'Kapasite energi jant bi mën a am ci Senegaal' : lang === 'fr' ? 'Capacité solaire installable estimée au Sénégal' : lang === 'zh' ? '塞内加尔预估可安装太阳能容量' : lang === 'it' ? 'Capacità solare installabile stimata in Senegal' : 'Estimated installable solar capacity in Senegal',
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      <SEOHead title="Sectors — Senegal Investment Sectors" description="Explore key investment sectors in Senegal — energy, ports, real estate, agriculture, fintech, and mining opportunities in West Africa." jsonLd={{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Senegal Investment Sectors' }} />
      {/* Header */}
      <section className="py-24 bg-atlantic-900 relative overflow-hidden">
        <PageHeroImage src={heroImage} alt="Solar arrays, port cranes and farmland in West Africa" />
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
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/deal-flow" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors">
                <ArrowRight size={14} />
                {sp.dealFlowBtn}
              </Link>
              <Link to="/solar-pdf" className="inline-flex items-center gap-2 px-6 py-3 border border-sand-200/30 text-sand-200 font-semibold text-sm rounded hover:border-accent/60 hover:text-accent transition-colors">
                <Sun size={14} />
                {lang === 'wo' ? 'Rapoor Tokenisasiyoŋu Energi Jant (PDF)' : lang === 'fr' ? 'Rapport Tokenisation Solaire (PDF)' : lang === 'zh' ? '太阳能代币化报告 (PDF)' : lang === 'it' ? 'Rapporto Tokenizzazione Solare (PDF)' : 'Solar Tokenization Report (PDF)'}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Sectors;
