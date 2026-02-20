import { ArrowRight, Zap, Anchor, Building2, Wheat, BarChart3, Globe2, Lock, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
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

const sectors: SectorBlock[] = [
  { icon: Zap, id: 'energy', label: 'Energy & Hydrocarbons', title: 'Hydrocarbons, LNG & Renewable Energy Transition', body: 'The Greater Tortue Ahmeyim LNG project, developed with BP and Kosmos Energy, represents Senegal\'s entry into the global liquefied natural gas market. Simultaneously, the country\'s solar irradiance potential and regional power deficit position renewable energy as a parallel and complementary investment vector. SENELEC\'s grid expansion and rural electrification mandates create structured PPP frameworks for institutional capital.', opportunity: 'Gas-to-power monetization, LNG export infrastructure, utility-scale solar, grid modernization bonds', risk: 'Production ramp timelines, commodity price exposure, grid integration complexity', alignment: 'Ministry of Energy, BOAD, AfDB, OMVG framework', stat: '$15B+', statLabel: 'Estimated LNG Project Capital Value' },
  { icon: Anchor, id: 'logistics', label: 'Ports & Logistics', title: 'Atlantic Gateway: Ports, Corridors & Multimodal Infrastructure', body: 'Port de Dakar\'s deep-water capacity and its strategic position as West Africa\'s premier Atlantic gateway underpin the region\'s logistics infrastructure thesis. The Dakar-Bamako corridor, Trans-Saharan connectivity ambitions, and dry port development represent a multi-decade infrastructure buildout with sovereign backing and ECOWAS trade mandate alignment.', opportunity: 'Port concessions, logistics park development, cold chain infrastructure, corridor road bonds', risk: 'Cross-border regulatory coordination, landlocked dependency on Malian transit volumes', alignment: 'Port Autonome de Dakar, ECOWAS Trade Facilitation Framework, BOAD', stat: '420M', statLabel: 'ECOWAS Regional Consumer Base Served' },
  { icon: Building2, id: 'realestate', label: 'Real Estate & Urban Development', title: 'Diamniadio, Coastal Tourism & Commercial Real Estate', body: 'The Diamniadio smart city project, positioned 30km from central Dakar, constitutes a sovereign-sponsored urban development initiative that integrates institutional real estate, technology infrastructure, and planned community frameworks. Saly and the Petite Côte remain West Africa\'s primary sun-and-sea leisure investment destination, with growing interest from Middle Eastern, European, and Chinese hospitality groups.', opportunity: 'Commercial office development, hospitality assets, REIT-eligible residential structures, industrial parks', risk: 'Development timeline risk, title registration complexity, FX liquidity in property exits', alignment: 'Ministère de l\'Urbanisme, APIX (Investment Promotion Agency)', stat: '8%', statLabel: 'Prime Commercial Yield — Dakar CBD' },
  { icon: Wheat, id: 'agriculture', label: 'Agriculture & Food Security', title: 'Agri-Value Chain Development & Food Systems Finance', body: 'ECOWAS food security frameworks and Senegal\'s PRACAS agricultural development plan create structured entry points for impact-aligned institutional capital. Key value chains include groundnut processing, horticulture export (mangoes, green beans), aquaculture, and cotton textile integration. Smallholder productivity enhancement through structured warehouse receipt financing and agricultural value chain bonds are nascent but growing instruments.', opportunity: 'Agri-processing facility investment, warehouse receipt structures, irrigation infrastructure, export logistics', risk: 'Climate vulnerability, smallholder fragmentation, commodity price cycles', alignment: 'Ministère de l\'Agriculture, BOAD, West Africa Agricultural Investment Platform', stat: '30%', statLabel: 'GDP Contribution from Agriculture Sector' },
  { icon: BarChart3, id: 'fintech', label: 'Digital Finance & Fintech', title: 'Mobile Money, Digital Banking & Financial Infrastructure', body: 'West Africa\'s mobile money penetration, led by Orange Money, Wave, and MTN Mobile Money, establishes a digital financial infrastructure that is foundational for broader financial services development. BCEAO\'s digital currency research, regional payment interoperability mandates, and growing institutional interest in ECOWAS-aligned fintech frameworks create a structured innovation environment.', opportunity: 'Digital payment rails, microinsurance platforms, SME lending infrastructure, regulatory sandbox participation', risk: 'Regulatory alignment across UEMOA zone, AML/KYC compliance at scale, infrastructure reliability', alignment: 'BCEAO, UEMOA Fintech Framework, AfDB Digital Infrastructure Initiative', stat: '45%', statLabel: 'Mobile Money Penetration — Senegal', locked: true },
  { icon: Globe2, id: 'mining', label: 'Mining & Critical Minerals', title: 'Phosphates, Gold & Emerging Critical Mineral Frameworks', body: 'Senegal\'s phosphate deposits at Matam and Thiès represent world-class assets in a critical global fertilizer supply chain context. Gold production through mining operations in eastern Senegal, and emerging interest in graphite, lithium-adjacent minerals, and manganese, creates a diversified critical minerals thesis with increasing structured finance and commodity-backed instrument applicability.', opportunity: 'Royalty financing, streaming structures, critical mineral offtake agreements, processing facility development', risk: 'Environmental permitting complexity, artisanal mining conflicts, global commodity cycle exposure', alignment: 'Ministère des Mines, Code Minier 2016, West Africa Geological Survey', stat: '2.8M', statLabel: 'Tonnes Annual Phosphate Production Capacity', locked: true },
];

const Sectors = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 bg-atlantic-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, hsl(38,62%,52%) 40px, hsl(38,62%,52%) 41px)' }} />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">Strategic Analysis</span>
            </div>
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">Priority Investment Sectors</h1>
              <p className="text-sand-300 body-editorial">
                Structured analysis of Senegal and ECOWAS's highest-conviction investment themes, with capital market context, institutional alignment, and risk frameworks.
              </p>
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
                          <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">Capital Market Opportunity</p>
                          <p className="text-sm text-foreground leading-relaxed">{sector.opportunity}</p>
                        </div>
                        <div className="data-callout data-callout-primary">
                          <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">Institutional Alignment</p>
                          <p className="text-sm text-foreground leading-relaxed">{sector.alignment}</p>
                        </div>
                      </div>
                      <div className="mt-4 data-callout data-callout-green">
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">Risk Considerations</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{sector.risk}</p>
                      </div>
                    </ScrollReveal>
                  </div>

                  <div className="space-y-4">
                    <ScrollReveal variant="fade-up" delay={150}>
                      <DataCallout variant="gold" label="Key Metric" value={sector.stat} description={sector.statLabel} />
                    </ScrollReveal>
                    <ScrollReveal variant="fade-up" delay={230}>
                      <div className="bg-card border border-border rounded p-5 shadow-card">
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-3">Asian Partnership Angle</p>
                        <p className="text-sm text-foreground font-medium mb-2">China · Singapore · Hong Kong</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Asian development finance institutions and sovereign-linked capital vehicles have demonstrated increasing interest in this sector as part of broader South–South investment frameworks.
                        </p>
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
            <h2 className="font-serif text-sand-50 text-2xl font-bold mb-3">Deal Flow Intelligence</h2>
            <p className="text-sand-400 text-sm max-w-md mx-auto mb-7">
              Active deal pipeline, term sheet structures, and co-investment opportunities are available exclusively to verified institutional partners.
            </p>
            <Link
              to="/deal-flow"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors"
            >
              <ArrowRight size={14} />
              Access Deal Flow Portal
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Sectors;
