import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthGate from '@/components/AuthGate';
import ScrollReveal from '@/components/ScrollReveal';

const leaders = [
  { name: 'President Bassirou Diomaye Faye', title: 'President of the Republic of Senegal', context: 'Elected in March 2024, President Faye\'s administration has articulated a "Sénégal Vision 2050" framework centered on economic sovereignty, hydrocarbon revenue management, and accelerated industrialization. His government\'s positioning on natural resource governance and public investment strategy is a key variable for institutional investors.', focus: 'Economic sovereignty, hydrocarbon revenue governance, industrial policy', locked: false },
  { name: 'Prime Minister Ousmane Sonko', title: 'Prime Minister of Senegal', context: 'Prime Minister Sonko has emphasized domestic resource mobilization, renegotiation of hydrocarbon contracts, and a recalibration of Senegal\'s development partnership architecture. His economic policy positions have direct implications for the terms of engagement for foreign institutional capital.', focus: 'Resource contract governance, domestic industrialization, development finance architecture', locked: false },
  { name: 'Dr. Jean-Claude Kassi Brou (position reference)', title: 'Former President — ECOWAS Commission', context: 'The ECOWAS Commission leadership shapes the regional integration agenda, trade liberalization framework, and cross-border investment facilitation environment that contextualizes Senegal\'s position within the regional capital formation ecosystem.', focus: 'Regional integration, trade facilitation, ECOWAS monetary agenda', locked: false },
  { name: 'BCEAO Governor', title: 'Governor — Banque Centrale des États de l\'Afrique de l\'Ouest', context: 'The BCEAO Governor oversees monetary policy, banking regulation, and digital currency research for the eight-nation UEMOA zone. Monetary stability and regulatory posture on digital assets are critical institutional investment environment determinants.', focus: 'Monetary policy, digital asset regulation, financial system stability', locked: true },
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
                <strong className="text-foreground">Analytical Disclaimer:</strong> Leadership profiles are provided for informational and institutional context purposes only. All descriptions are based on publicly available information and analytical assessment. This platform does not represent, speak on behalf of, or claim affiliation with any government official, institution, or organization referenced herein.
              </p>
            </div>
          </ScrollReveal>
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
