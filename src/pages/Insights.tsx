import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthGate from '@/components/AuthGate';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';

const stablecoinSections = [
  { title: 'Stablecoins for Remittances', body: 'West Africa receives approximately $25 billion in remittances annually, with Senegal accounting for an estimated $2.7 billion. Traditional remittance corridors are characterized by high transaction costs (average 7–9% fee across key corridors) and multi-day settlement times. Stablecoin-mediated remittance rails — operating on compliant, regulated blockchain infrastructure — present a structurally superior alternative: near-instant settlement, sub-1% transaction costs at scale, and full transparency for compliance monitoring.', callout: 'The institutional case rests not on technology novelty but on measurable welfare improvement and margin compression opportunity in a high-volume, high-frequency payment flow.', locked: false },
  { title: 'Intra-ECOWAS Trade Settlement Rails', body: 'Intra-regional trade within ECOWAS represents approximately 15% of total trade volume — well below potential given geographic proximity and integration mandates. A significant portion of this shortfall is attributable to settlement friction: correspondent banking delays, FX conversion costs across multiple currencies (CFA franc, Ghanaian cedi, Nigerian naira, Gambian dalasi), and limited cross-border payment infrastructure. Digital settlement rails — whether stablecoin-based or CBDC-mediated — offer a structural solution to settlement friction.', callout: 'BCEAO\'s digital currency research and the ECOWAS payment system integration agenda provide the institutional framework within which digital settlement innovation is expected to occur.', locked: false },
  { title: 'USD-Backed vs Commodity-Backed Settlement Concepts', body: 'Two conceptual models for ECOWAS-aligned digital settlement instruments merit analytical consideration. USD-backed stablecoins (Tether/USDT, Circle/USDC) provide settlement certainty and liquidity depth but introduce dependency on USD monetary policy and US financial system access. Commodity-backed settlement instruments — theoretically collateralized by West African gold, phosphate, or energy assets — present a regional sovereignty logic but face significant practical challenges: valuation mechanisms, custody infrastructure, and liquidity provision at scale.', callout: 'The practical near-term pathway is likely a hybrid architecture: USD-backed instruments for international trade settlement, with commodity-backed structures as a longer-term, sovereignty-focused innovation track.', locked: true },
  { title: 'Compliance Alignment & Regional Banking Frameworks', body: 'Any digital settlement framework operating within ECOWAS jurisdictions must align with BCEAO EME (Electronic Money Issuer) regulations, GIABA (Inter-Governmental Action Group Against Money Laundering) AML standards, and national financial intelligence unit frameworks. Institutional-grade compliance architecture — including KYC/KYB, transaction monitoring, and sanctions screening — is a non-negotiable prerequisite for regulated deployment.', callout: 'The compliance architecture for digital settlement is as much a competitive advantage as the settlement technology itself — institutions that invest early in regulatory alignment will capture disproportionate market positioning.', locked: true },
  { title: 'Institutional-Grade Custody & Transparency Models', body: 'For sovereign entities, central banks, and institutional investors to engage with digital settlement infrastructure, institutional-grade custody solutions — cold storage, multi-signature authorization, independent audit, and proof-of-reserve mechanisms — are essential trust infrastructure. Leading custodians operating in compliant digital asset frameworks provide the archetype for West Africa-relevant custody models.', callout: 'Custody transparency, real-time proof-of-reserve reporting, and institutional-grade insurance coverage are the foundations of sovereign confidence in digital settlement infrastructure.', locked: true },
];

const Insights = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-24 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">Analytical Intelligence</span>
            </div>
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">Stablecoin & Cross-Border Settlement Framework</h1>
              <p className="text-sand-300 body-editorial">
                Analytical examination of digital settlement architectures for West African trade, remittances, and institutional finance — structured for compliance-conscious institutional engagement.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Framework Overview */}
      <section className="py-12 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { v: 'gold' as const, l: 'Annual Remittances', val: '$2.7B', d: 'Senegal remittance inflows — key stablecoin use case', delay: 0 },
              { v: 'blue' as const, l: 'Settlement Friction Cost', val: '7–9%', d: 'Average transaction fee — traditional remittance corridors', delay: 80 },
              { v: 'green' as const, l: 'ECOWAS Trade Potential', val: '3×', d: 'Estimated intra-regional trade growth potential with frictionless settlement', delay: 160 },
            ].map(s => (
              <ScrollReveal key={s.l} variant="fade-up" delay={s.delay}>
                <DataCallout variant={s.v} label={s.l} value={s.val} description={s.d} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Analysis Sections */}
      {stablecoinSections.map((section, index) => (
        <section key={section.title} className={`py-16 ${index % 2 === 0 ? 'bg-background' : 'bg-gradient-section'}`}>
          <div className="container mx-auto px-4">
            {index > 0 && <div className="section-divider mb-16" />}
            {section.locked ? (
              <ScrollReveal variant="fade-up">
                <AuthGate>
                  <h2 className="display-sm text-foreground">{section.title}</h2>
                </AuthGate>
              </ScrollReveal>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2">
                  <ScrollReveal variant="slide-left">
                    <h2 className="display-sm text-foreground mb-5">{section.title}</h2>
                    <p className="body-editorial text-muted-foreground mb-6">{section.body}</p>
                    <blockquote className="pullquote text-base">{section.callout}</blockquote>
                  </ScrollReveal>
                </div>
                <ScrollReveal variant="fade-up" delay={200}>
                  <div className="bg-atlantic-900 rounded p-6 sticky top-24">
                    <p className="label-caps text-accent text-[0.6rem] mb-4">Institutional Note</p>
                    <p className="text-sand-300 text-xs leading-relaxed mb-4">
                      This analysis is conceptual and analytical in nature. It does not constitute investment advice, regulatory guidance, or endorsement of specific digital asset instruments.
                    </p>
                    <div className="h-px bg-sand-200/10 mb-4" />
                    <p className="label-caps text-sand-500 text-[0.6rem] mb-2">Alignment Framework</p>
                    <div className="space-y-1.5">
                      {['BCEAO Digital Currency Research', 'ECOWAS Payment Interoperability', 'GIABA AML Standards', 'UEMOA Financial Inclusion'].map(item => (
                        <div key={item} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                          <span className="text-sand-400 text-xs">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            )}
          </div>
        </section>
      ))}

      {/* Premium Access */}
      <section className="py-16 bg-atlantic-900">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal variant="scale">
            <Lock className="text-accent mx-auto mb-5" size={28} />
            <h2 className="font-serif text-sand-50 text-2xl font-bold mb-3">Full Framework Papers</h2>
            <p className="text-sand-400 text-sm max-w-md mx-auto mb-7">
              Complete analytical papers on digital settlement architecture, including regulatory mapping and institutional structuring models, are available in the premium research portal.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors"
            >
              <Lock size={14} />
              Access Framework Papers
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Insights;
