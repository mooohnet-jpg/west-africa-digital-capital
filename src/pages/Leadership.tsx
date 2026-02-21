import { Lock, Globe, Network, Briefcase, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthGate from '@/components/AuthGate';
import ScrollReveal from '@/components/ScrollReveal';
import carloPortrait from '@/assets/carlo-portrait.jpg';

const leaders = [
  { name: 'President Bassirou Diomaye Faye', title: 'President of the Republic of Senegal', context: 'Elected in March 2024, President Faye\'s administration has articulated a "Sénégal Vision 2050" framework centered on economic sovereignty, hydrocarbon revenue management, and accelerated industrialization. His government\'s positioning on natural resource governance and public investment strategy is a key variable for institutional investors.', focus: 'Economic sovereignty, hydrocarbon revenue governance, industrial policy', locked: false },
  { name: 'Prime Minister Ousmane Sonko', title: 'Prime Minister of Senegal', context: 'Prime Minister Sonko has emphasized domestic resource mobilization, renegotiation of hydrocarbon contracts, and a recalibration of Senegal\'s development partnership architecture. His economic policy positions have direct implications for the terms of engagement for foreign institutional capital.', focus: 'Resource contract governance, domestic industrialization, development finance architecture', locked: false },
  { name: 'Dr. Jean-Claude Kassi Brou (position reference)', title: 'Former President — ECOWAS Commission', context: 'The ECOWAS Commission leadership shapes the regional integration agenda, trade liberalization framework, and cross-border investment facilitation environment that contextualizes Senegal\'s position within the regional capital formation ecosystem.', focus: 'Regional integration, trade facilitation, ECOWAS monetary agenda', locked: false },
  { name: 'BCEAO Governor', title: 'Governor — Banque Centrale des États de l\'Afrique de l\'Ouest', context: 'The BCEAO Governor oversees monetary policy, banking regulation, and digital currency research for the eight-nation UEMOA zone. Monetary stability and regulatory posture on digital assets are critical institutional investment environment determinants.', focus: 'Monetary policy, digital asset regulation, financial system stability', locked: true },
];

const services = [
  { icon: Globe, title: 'Market Entry Strategy', desc: 'From regulatory navigation to partner identification and institutional stakeholder mapping — comprehensive market entry architecture for first-time investors in West Africa.', color: 'primary' },
  { icon: Network, title: 'Deal Origination & Structuring', desc: 'PPP bid advisory, JV structuring, Sukuk issuance support, and blended finance arrangement with IFC, AfDB, and bilateral DFIs.', color: 'secondary' },
  { icon: Briefcase, title: 'Institutional Relations', desc: 'Direct engagement with APIX, Ministries of Finance and Infrastructure, and senior officials across ECOWAS member states.', color: 'accent' },
  { icon: Award, title: 'Investor Representation', desc: 'On-the-ground representation for international investors in Hong Kong, Singapore, and Geneva — navigating due diligence and regulatory approvals.', color: 'primary' },
];

const timeline = [
  { year: '2004', event: 'First advisory mandate in West Africa — infrastructure financing for Côte d\'Ivoire post-crisis reconstruction' },
  { year: '2009', event: 'Established Dakar presence during Senegal\'s IMF Article IV compliance — built BCEAO institutional network' },
  { year: '2014', event: 'Led advisory on Senegal\'s inaugural Sukuk issuance — $200M sovereign Islamic bond, oversubscribed 2.5x' },
  { year: '2018', event: 'Structured first Hong Kong–Senegal FDI channel for infrastructure fund — triggered subsequent Asian LP interest' },
  { year: '2021', event: 'Appointed strategic advisor to APIX for Asia-Pacific investor outreach program during Grand Tortue LNG development' },
  { year: '2024', event: 'Launched Senegal Investment Intelligence platform to systematize institutional-grade deal flow for global allocators' },
];

const Leadership = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-24 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">Institutional Context</span>
            </div>
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">Leadership & Governance Context</h1>
              <p className="text-sand-300 body-editorial">
                Analytical profiles of key decision-makers shaping Senegal and ECOWAS investment policy, regulatory environment, and capital formation framework.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Leader Profiles */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-6">
            {leaders.map((leader, index) => (
              <ScrollReveal key={leader.name} variant="fade-up" delay={index * 80}>
                {leader.locked ? (
                  <AuthGate>
                    <div className="p-6">
                      <h3 className="font-serif text-foreground text-xl">{leader.name}</h3>
                      <p className="text-muted-foreground text-sm">{leader.title}</p>
                    </div>
                  </AuthGate>
                ) : (
                  <article className="bg-card border border-border rounded p-8 shadow-card">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                      <div className="lg:col-span-1">
                        <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                          <span className="font-serif text-primary text-xl font-bold">
                            {leader.name.split(' ').slice(-1)[0][0]}
                          </span>
                        </div>
                        <h3 className="font-serif font-bold text-foreground text-lg mb-1">{leader.name}</h3>
                        <p className="text-xs text-accent font-medium">{leader.title}</p>
                      </div>
                      <div className="lg:col-span-2">
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-3">Institutional Context</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{leader.context}</p>
                      </div>
                      <div className="lg:col-span-1">
                        <div className="data-callout h-full">
                          <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">Policy Focus Areas</p>
                          <p className="text-sm text-foreground">{leader.focus}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                )}
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal variant="fade-up" delay={100}>
            <div className="mt-12 p-6 bg-muted rounded border border-border">
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Analytical Disclaimer:</strong> Leadership profiles are provided for informational and institutional context purposes only. All descriptions are based on publicly available information and analytical assessment.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
         CARLO TROTTA — STRATEGIC ADVISOR PROFILE
         ══════════════════════════════════════════════════ */}

      {/* Advisory Hero */}
      <section className="py-20 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">Strategic Advisor</span>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal variant="fade-up" delay={80}>
              <div>
                <h2 className="display-md text-foreground mb-3">Carlo Trotta</h2>
                <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-6">
                  West Africa–Asia Capital Bridge
                </p>
                <p className="body-editorial text-muted-foreground mb-5">
                  For over two decades, Carlo Trotta has operated at the intersection of West African institutional relationships and Asian capital markets — a rare and high-demand position in an era when frontier market access determines alpha.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                  His advisory model is built on three pillars: deep government relationships cultivated over 20 years across Senegal, Côte d'Ivoire, and the ECOWAS secretariat; direct capital market access through Hong Kong and Singapore family offices and institutional funds; and rigorous deal structuring capability spanning PPP, JV, Sukuk, and blended finance.
                </p>
                <blockquote className="pullquote mb-10">
                  "The highest-yielding opportunities in Africa aren't hidden — they're inaccessible without the right institutional architecture."
                </blockquote>
                <Link
                  to="/access-request"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold text-sm rounded hover:bg-primary-light transition-colors"
                >
                  Request an Advisory Session <ArrowRight size={14} />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="scale" delay={160}>
              <div className="relative">
                <img
                  src={carloPortrait}
                  alt="Carlo Trotta — Strategic Advisor"
                  className="w-full h-96 lg:h-[520px] object-cover rounded shadow-card"
                />
                <div className="absolute -bottom-6 -left-6 bg-card border border-border shadow-card p-6 rounded">
                  <div className="font-serif font-bold text-3xl text-primary">20+</div>
                  <div className="text-xs font-semibold text-foreground/80 mt-1">Years in West Africa</div>
                  <div className="text-[0.6rem] text-muted-foreground uppercase tracking-wide">Advisory Mandates</div>
                </div>
                <div className="absolute -top-4 -right-4 bg-secondary text-secondary-foreground shadow-card p-4 rounded">
                  <div className="font-serif font-bold text-xl">ECOWAS</div>
                  <div className="text-[0.6rem] font-semibold uppercase tracking-wide opacity-80">Certified Advisor</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-muted-foreground text-[0.6rem]">Service Categories</span>
            </div>
            <h2 className="display-sm text-foreground mb-12">Advisory Model & Capabilities</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <ScrollReveal key={svc.title} variant="fade-up" delay={i * 80}>
                <div className="bg-card border border-border rounded p-8 shadow-card hover:shadow-card-hover transition-all duration-300">
                  <div className={`w-12 h-12 rounded flex items-center justify-center mb-5 ${
                    svc.color === 'primary' ? 'bg-primary/10 text-primary' :
                    svc.color === 'secondary' ? 'bg-secondary/10 text-secondary' :
                    'bg-accent/10 text-accent'
                  }`}>
                    <svc.icon size={20} />
                  </div>
                  <h3 className="font-serif font-semibold text-xl text-foreground mb-3">{svc.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{svc.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-muted-foreground text-[0.6rem]">Track Record</span>
            </div>
            <h2 className="display-sm text-foreground mb-12">Two Decades of Deal History</h2>
          </ScrollReveal>
          <div className="relative max-w-3xl">
            <div className="absolute left-16 top-0 bottom-0 w-px bg-border" />
            {timeline.map((item, i) => (
              <ScrollReveal key={item.year} variant="fade-up" delay={i * 100}>
                <div className="relative flex gap-8 mb-10">
                  <div className="flex-shrink-0 w-32 text-right">
                    <span className="font-serif font-bold text-lg text-primary">{item.year}</span>
                  </div>
                  <div className="relative flex-shrink-0 w-0">
                    <div className="absolute -left-2 top-1.5 w-4 h-4 rounded-full bg-accent border-2 border-card shadow" />
                  </div>
                  <div className="flex-1 pb-2">
                    <p className="text-sm text-muted-foreground leading-relaxed pl-6">{item.event}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Investor Dossiers CTA */}
      <section className="py-16 bg-atlantic-900">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal variant="scale">
            <Lock className="text-accent mx-auto mb-4" size={24} />
            <h2 className="font-serif text-sand-50 text-xl font-bold mb-3">Investor Dossiers</h2>
            <p className="text-sand-400 text-sm max-w-sm mx-auto mb-6">
              Comprehensive institutional dossiers on key decision-makers and policy trajectory analysis are available to verified institutional partners.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-5 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors"
            >
              <Lock size={13} />
              Access Investor Dossiers
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Leadership;
