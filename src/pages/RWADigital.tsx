import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthGate from '@/components/AuthGate';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import rwaImage from '@/assets/rwa-digital.jpg';

const subsections = [
  {
    id: 'infrastructure',
    label: 'A — Infrastructure Tokenization',
    title: 'Energy, Ports & Logistics Corridor Tokenization',
    opportunity: 'The tokenization of large-scale infrastructure assets — gas-to-power projects, deepwater port concessions, and regional logistics corridors — presents a structurally distinct pathway to broaden the investor base for assets that have historically been accessible only to development finance institutions and large sovereign funds.',
    capitalImpact: 'Fractional participation enables pension funds, family offices, and institutional investors in Asia and the Gulf to access long-duration infrastructure returns with liquidity optionality. Secondary market development for tokenized infrastructure bonds is an emerging but high-potential capital market innovation.',
    regulatory: 'Regulatory frameworks for tokenized securities remain at an early stage across UEMOA jurisdiction. Conceptual alignment with BCEAO digital asset consultation frameworks and the OHADA commercial law modernization agenda will be necessary. Sandbox mechanisms are being explored.',
    institutional: 'BCEAO digital payment research, Ministère des Infrastructures, BOAD infrastructure bond programs, and the West Africa Infrastructure Development Fund provide the institutional architecture for structured engagement.',
    asian: 'Hong Kong SFC tokenization frameworks and Singapore MAS Project Guardian provide regulatory precedents. Chinese infrastructure finance institutions (AIIB, Exim Bank) and Singaporean family office capital have expressed analytical interest in West African infrastructure tokenized structures.',
    stats: [{ value: '$4.2B', label: 'GTA LNG Capex' }, { value: '700km', label: 'Atlantic Coastline Asset Base' }],
    locked: false,
  },
  {
    id: 'mining',
    label: 'B — Mining & Commodity-Backed Structures',
    title: 'Tokenized Gold Output & Structured Offtake Financing',
    opportunity: 'Senegal\'s gold production capacity and ECOWAS\'s broader critical mineral endowment create a basis for commodity-backed digital instruments. Tokenized gold output certificates, structured offtake financing with embedded digital settlement, and blended finance integration with multilateral guarantee facilities represent a convergence of traditional commodity finance and digital capital markets architecture.',
    capitalImpact: 'Commodity-backed digital tokens provide transparent, auditable asset backing for structured notes that can attract impact-aligned capital and diversified institutional allocation. Yield enhancement through royalty streaming and offtake prepayment structures improves risk-adjusted returns relative to plain-vanilla debt.',
    regulatory: 'Commodity-backed token structures must navigate BCEAO foreign exchange regulations, UEMOA cross-border capital flow rules, and LBMA or equivalent commodity certification standards. Legal opinion and regulatory no-action frameworks are prerequisites.',
    institutional: 'Ministère des Mines, Code Minier framework, BOAD blended finance guarantees, and multilateral development bank co-financing facilities (AfDB, World Bank IFC) provide the institutional support architecture.',
    asian: 'Singapore-based commodity trading firms, Hong Kong-listed gold streaming entities, and Chinese state-linked mining investment vehicles are among the potential co-investors in structured commodity-backed West African asset programs.',
    stats: [{ value: '2.8M T', label: 'Annual Phosphate Capacity' }, { value: '18T', label: 'Annual Gold Production' }],
    locked: false,
  },
  {
    id: 'realestate',
    label: 'C — Real Estate & Tourism Tokenization',
    title: 'Mixed-Use Development & Eco-Resort Fractional Models',
    opportunity: 'The Petite Côte tourism corridor, Saly resort zone, and Diamniadio urban development area present institutional-grade real estate assets amenable to fractional ownership structures enabled by distributed ledger technology.',
    capitalImpact: 'Fractional real estate ownership lowers minimum investment thresholds, enabling broader participation from retail and family office capital alongside institutional anchors.',
    regulatory: 'Senegalese property law and land title registration frameworks (Plan Foncier Rural) are evolving. Tokenized real estate requires clear legal mapping of on-chain ownership to civil law title rights.',
    institutional: 'APIX, Ministère de l\'Urbanisme, Caisse des Dépôts et Consignations (CDC) Sénégal, and institutional developers active in Diamniadio provide the investment facilitation ecosystem.',
    asian: 'Chinese hospitality groups (BTG Hotels, Jinjiang), Singaporean real estate investment managers, and Hong Kong-based family offices with African exposure are active observers of Senegalese premium real estate development.',
    stats: [{ value: '8%', label: 'Prime Yield — Dakar CBD' }, { value: '850km²', label: 'Petite Côte Development Zone' }],
    locked: true,
  },
  {
    id: 'agriculture',
    label: 'D — Agricultural Value Chain Digitalization',
    title: 'Digital Finance Integration Across Agri Value Chains',
    opportunity: 'The digitalization of Senegal\'s agricultural value chains — from smallholder production data through to export logistics and commodity price discovery — creates the infrastructure backbone for structured agricultural finance.',
    capitalImpact: 'Digital agricultural finance infrastructure reduces information asymmetry, lowers transaction costs, and enables institutional capital to flow into agricultural lending at scale through intermediated structures.',
    regulatory: 'BCEAO mobile money frameworks, UEMOA agricultural finance regulations, and national commodity exchange development policies provide the conceptual regulatory environment.',
    institutional: 'Ministère de l\'Agriculture (PRACAS II), BOAD agricultural guarantee facilities, Agence de Régulation des Marchés (ARM), and FAO/IFAD co-investment programs.',
    asian: 'Chinese agribusiness state enterprises, Singapore\'s Olam International, and Japanese trading houses (sogo shosha) active in West African food systems are the primary Asian partnership vector.',
    stats: [{ value: '30%', label: 'GDP Contribution — Agriculture' }, { value: '60%+', label: 'Employed Population in Agri-sector' }],
    locked: true,
  },
];

const RWADigital = () => {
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
              <span className="label-caps text-accent text-[0.65rem]">Digital Capital Formation</span>
            </div>
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">Real World Assets & Digital Capital Formation</h1>
              <p className="text-sand-300 body-editorial">
                Analytical frameworks for the tokenization of West African infrastructure, commodities, real estate, and agricultural value chains — structured for institutional engagement.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Intro Callout */}
      <section className="py-12 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { v: 'gold' as const, l: 'Asset Class', val: 'RWA', d: 'Real World Asset tokenization frameworks applicable to West African market context', delay: 0 },
              { v: 'blue' as const, l: 'Regulatory Status', val: 'Conceptual', d: 'All regulatory references are analytical and do not constitute legal guidance', delay: 80 },
              { v: 'green' as const, l: 'Institutional Scope', val: 'BCEAO–BOAD', d: 'Primary institutional alignment across UEMOA and ECOWAS regulatory architecture', delay: 160 },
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
                        <p className="label-caps text-primary text-[0.6rem] mb-2 border-l-2 border-primary pl-3">Strategic Opportunity</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{sub.opportunity}</p>
                      </div>
                      <div className="data-callout mt-4">
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">Capital Market Impact</p>
                        <p className="text-sm text-foreground leading-relaxed">{sub.capitalImpact}</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                        <div className="data-callout data-callout-primary">
                          <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">Regulatory Considerations</p>
                          <p className="text-xs text-foreground leading-relaxed">{sub.regulatory}</p>
                        </div>
                        <div className="data-callout data-callout-green">
                          <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">Institutional Alignment</p>
                          <p className="text-xs text-foreground leading-relaxed">{sub.institutional}</p>
                        </div>
                      </div>
                      <div className="bg-atlantic-900 rounded p-5 mt-4">
                        <p className="label-caps text-accent text-[0.6rem] mb-2">🌏 Asian Partnership Angle</p>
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
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-3">Framework Status</p>
                        <div className="space-y-2">
                          {['Structural Analysis', 'Regulatory Mapping', 'Institutional Outreach', 'Deal Structuring'].map((step, i) => (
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
                <span className="label-caps text-accent text-[0.65rem]">Digital Settlement</span>
                <div className="h-px w-8 bg-accent" />
              </div>
              <h2 className="font-serif text-sand-50 text-2xl font-bold mb-4">
                Stablecoin & Cross-Border Settlement Framework Analysis
              </h2>
              <p className="text-sand-400 text-sm leading-relaxed mb-7">
                A dedicated analytical framework covering stablecoin remittance structures, intra-ECOWAS trade settlement rails, USD-backed vs commodity-backed settlement concepts, and BCEAO compliance alignment.
              </p>
              <Link
                to="/insights"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors"
              >
                <Lock size={14} />
                Read Settlement Framework Analysis
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RWADigital;
