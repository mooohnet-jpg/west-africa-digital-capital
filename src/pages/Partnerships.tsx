import { Building2, Coins, Globe2, Handshake, LineChart, Scale } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import SEOHead from '@/components/SEOHead';
import PageHeroImage from '@/components/PageHeroImage';
import heroImage from '@/assets/ecosystem-hero.jpg';

const colorMap = {
  primary: { bar: 'bg-gradient-primary', icon: 'bg-primary/10 text-primary', role: 'text-primary', dot: 'bg-primary' },
  secondary: { bar: 'bg-gradient-to-r from-secondary to-secondary-light', icon: 'bg-secondary/10 text-secondary', role: 'text-secondary', dot: 'bg-secondary' },
  accent: { bar: 'bg-gradient-gold', icon: 'bg-accent/10 text-accent', role: 'text-accent', dot: 'bg-accent' },
};

const Partnerships = () => {
  const { t } = useLanguage();
  const pp = t.partnershipsPage;

  const ministries = [
    { icon: Building2, name: pp.min1Name, role: pp.min1Role, description: pp.min1Desc, mandate: [pp.min1M1, pp.min1M2, pp.min1M3], color: 'primary' as const },
    { icon: Globe2, name: pp.min2Name, role: pp.min2Role, description: pp.min2Desc, mandate: [pp.min2M1, pp.min2M2, pp.min2M3], color: 'secondary' as const },
    { icon: Coins, name: pp.min3Name, role: pp.min3Role, description: pp.min3Desc, mandate: [pp.min3M1, pp.min3M2, pp.min3M3], color: 'accent' as const },
    { icon: LineChart, name: pp.min4Name, role: pp.min4Role, description: pp.min4Desc, mandate: [pp.min4M1, pp.min4M2, pp.min4M3], color: 'primary' as const },
    { icon: Handshake, name: pp.min5Name, role: pp.min5Role, description: pp.min5Desc, mandate: [pp.min5M1, pp.min5M2, pp.min5M3], color: 'secondary' as const },
    { icon: Scale, name: pp.min6Name, role: pp.min6Role, description: pp.min6Desc, mandate: [pp.min6M1, pp.min6M2, pp.min6M3], color: 'accent' as const },
  ];

  const structures = [
    { type: 'PPP', full: pp.struct1Full, description: pp.struct1Desc, suitable: [pp.struct1S1, pp.struct1S2, pp.struct1S3] },
    { type: 'JV', full: pp.struct2Full, description: pp.struct2Desc, suitable: [pp.struct2S1, pp.struct2S2, pp.struct2S3] },
    { type: 'Sukuk', full: pp.struct3Full, description: pp.struct3Desc, suitable: [pp.struct3S1, pp.struct3S2, pp.struct3S3] },
    { type: 'BF', full: pp.struct4Full, description: pp.struct4Desc, suitable: [pp.struct4S1, pp.struct4S2, pp.struct4S3] },
  ];

  const legacyInstitutions = [
    {
      category: pp.legCategory,
      partners: [
        { name: pp.leg1Name, fullName: pp.leg1FullName, role: pp.leg1Role, alignment: pp.leg1Alignment },
        { name: pp.leg2Name, fullName: pp.leg2FullName, role: pp.leg2Role, alignment: pp.leg2Alignment },
        { name: pp.leg3Name, fullName: pp.leg3FullName, role: pp.leg3Role, alignment: pp.leg3Alignment },
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      <SEOHead title="Institutional Ecosystem — Senegal & WAEMU" description="The sovereign, multilateral and regulatory architecture Dakar Capital aligns with — ministries, development finance institutions and regional authorities. Prospective engagement scope, not signed partnerships." />
      {/* Header */}
      <section className="relative py-24 bg-atlantic-900 overflow-hidden">
        <PageHeroImage src={heroImage} alt="Institutional meeting room overlooking a coastal city" />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{pp.headerLabel}</span>
            </div>
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">{pp.headerTitle}</h1>
              <p className="text-sand-300 body-editorial">{pp.headerBody}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Institutional disclosure */}
      <section className="bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4 py-8">
          <ScrollReveal variant="fade-up">
            <div className="max-w-4xl border-l-2 border-accent pl-5">
              <p className="label-caps text-accent text-[0.6rem] mb-2">{pp.disclosureLabel}</p>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{pp.disclosureBody}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>


      {/* Key Institutional Partners */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{pp.ministriesLabel}</span>
            </div>
            <h2 className="display-md text-foreground mb-14">{pp.ministriesTitle}</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ministries.map((inst, i) => {
              const c = colorMap[inst.color];
              return (
                <ScrollReveal key={inst.name} variant="fade-up" delay={i * 80}>
                  <div className="bg-card border border-border rounded shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col h-full overflow-hidden">
                    <div className={`h-1 ${c.bar}`} />
                    <div className="p-7 flex flex-col flex-1">
                      <div className={`w-10 h-10 rounded flex items-center justify-center mb-5 ${c.icon}`}>
                        <inst.icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif font-semibold text-lg text-foreground mb-1">{inst.name}</h3>
                      <p className={`text-xs font-semibold uppercase tracking-wider mb-4 ${c.role}`}>{inst.role}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{inst.description}</p>
                      <div className="border-t border-border pt-4">
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">{pp.coreMandates}</p>
                        <ul className="space-y-1">
                          {inst.mandate.map(m => (
                            <li key={m} className="text-xs text-foreground/70 flex items-center gap-2">
                              <span className={`w-1 h-1 rounded-full shrink-0 ${c.dot}`} />
                              {m}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Investment Structures */}
      <section className="py-20 bg-gradient-section">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{pp.dealStructuringLabel}</span>
            </div>
            <h2 className="display-md text-foreground mb-4 max-w-lg">{pp.dealStructuringTitle}</h2>
            <p className="text-sm text-muted-foreground max-w-xl mb-14">{pp.dealStructuringBody}</p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {structures.map((s, i) => (
              <ScrollReveal key={s.type} variant="fade-up" delay={i * 100}>
                <div className="bg-card border border-border rounded p-8 shadow-card hover:shadow-card-hover transition-all duration-300">
                  <div className="flex items-start gap-5">
                    <div className="shrink-0">
                      <div className="w-14 h-14 rounded bg-atlantic-900 flex items-center justify-center">
                        <span className="font-serif font-bold text-sm text-accent">{s.type}</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-serif font-semibold text-lg text-foreground mb-1">{s.full}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{s.description}</p>
                      <div>
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">{pp.suitableFor}</p>
                        <div className="flex flex-wrap gap-2">
                          {s.suitable.map(tag => (
                            <span key={tag} className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Regional & Continental Bodies */}
      {legacyInstitutions.map((group) => (
        <section key={group.category} className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="section-divider mb-16" />
            <ScrollReveal variant="fade-up">
              <div className="flex items-center gap-3 mb-10">
                <div className="h-px w-8 bg-accent" />
                <span className="label-caps text-accent text-[0.65rem]">{pp.regionalLabel}</span>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.partners.map((partner, i) => (
                <ScrollReveal key={partner.name} variant="fade-up" delay={i * 120}>
                  <article className="bg-card border border-border rounded p-7 shadow-card hover:shadow-card-hover transition-all duration-300 h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="font-serif text-primary text-2xl font-bold">{partner.name}</span>
                        <p className="text-xs text-muted-foreground mt-1">{partner.fullName}</p>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-secondary mt-2" />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">{partner.role}</p>
                    <div className="data-callout">
                      <p className="label-caps text-muted-foreground text-[0.6rem] mb-1">{pp.platformAlignment}</p>
                      <p className="text-xs text-foreground">{partner.alignment}</p>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Stats Banner */}
      <section className="py-14 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { val: pp.stat1, label: pp.stat1Label },
              { val: pp.stat2, label: pp.stat2Label },
              { val: pp.stat3, label: pp.stat3Label },
              { val: pp.stat4, label: pp.stat4Label },
            ].map((s, i) => (
              <ScrollReveal key={s.label} variant="fade-up" delay={i * 80}>
                <div className="text-center">
                  <p className="font-serif text-sand-50 text-3xl font-bold mb-1">{s.val}</p>
                  <p className="text-sand-500 text-xs">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partnerships;
