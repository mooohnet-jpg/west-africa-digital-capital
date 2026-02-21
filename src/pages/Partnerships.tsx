import { Building2, Coins, Globe2, Handshake, LineChart, Scale } from 'lucide-react';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';

/* ── Institutional Partners ─────────────────────── */
const ministries = [
  {
    icon: Building2,
    name: 'Ministry of Finance & Budget',
    role: 'Fiscal Framework Authority',
    description: 'Controls tax incentive frameworks within PSE, oversees PPP procurement processes, and signs off on blended finance structures with multilateral co-investors. Key interface for tax holidays in SEZs.',
    mandate: ['PPP procurement', 'Tax incentive codes', 'Budget allocation for infrastructure'],
    color: 'primary' as const,
  },
  {
    icon: Globe2,
    name: 'APIX — Investment Promotion Agency',
    role: 'First Point of Entry for FDI',
    description: 'The principal government body handling investment facilitation. APIX manages the one-stop-shop platform, SEZ concessions at Diamniadio, and investor aftercare. ISO-certified processes.',
    mandate: ['SEZ concession management', 'One-stop-shop portal', 'Investor aftercare'],
    color: 'secondary' as const,
  },
  {
    icon: Coins,
    name: 'BCEAO — West African Central Bank',
    role: 'Monetary & Currency Authority',
    description: 'The Franc CFA\'s stability under BCEAO provides currency predictability rare in Sub-Saharan Africa. BCEAO also regulates fintech licensing across WAEMU\'s eight member states.',
    mandate: ['CFA Franc stability', 'Fintech licensing (WAEMU)', 'Cross-border payment rails'],
    color: 'accent' as const,
  },
  {
    icon: LineChart,
    name: 'AfDB — African Development Bank',
    role: 'Multilateral Development Finance',
    description: 'The continent\'s largest MDB co-invests in energy, transport, and agri-infrastructure with risk-mitigation instruments including guarantees and first-loss tranches for private investors.',
    mandate: ['First-loss guarantees', 'Infrastructure co-financing', 'Capacity building grants'],
    color: 'primary' as const,
  },
  {
    icon: Handshake,
    name: 'IFC — World Bank Group',
    role: 'Private Sector Development Arm',
    description: 'IFC\'s Senegal portfolio covers financial inclusion, agri-business, and renewable energy. Its investment creates a bankability signal that unlocks institutional co-investors.',
    mandate: ['Direct equity investments', 'Loan guarantees', 'ESG technical assistance'],
    color: 'secondary' as const,
  },
  {
    icon: Scale,
    name: 'Afreximbank',
    role: 'Pan-African Export Finance',
    description: 'Provides trade finance, revolving credit facilities, and structured export finance for manufacturers targeting intra-African and global markets. Key enabler for SEZ export corridors.',
    mandate: ['Export credit facilities', 'Trade insurance', 'Intra-Africa trade support'],
    color: 'accent' as const,
  },
];

/* ── Investment Structures ──────────────────────── */
const structures = [
  {
    type: 'PPP',
    full: 'Public-Private Partnership',
    description: 'Government concession model used for ports, roads, energy infrastructure, and digital parks. APIX manages the procurement framework aligned to IFC performance standards.',
    suitable: ['Energy grid expansion', 'Port logistics', 'Digital park concessions'],
  },
  {
    type: 'JV',
    full: 'Joint Venture',
    description: 'Direct equity co-investment with Senegalese public or private partners. Common in industrial manufacturing, agri-processing, and hotel development in tourism zones.',
    suitable: ['Manufacturing', 'Agricultural processing', 'Hospitality'],
  },
  {
    type: 'Sukuk',
    full: 'Islamic Finance Instruments',
    description: 'Sharia-compliant sovereign and corporate bonds increasingly used for infrastructure financing. Senegal issued its first Sukuk in 2014 — a model now replicated regionally.',
    suitable: ['Sovereign infrastructure bonds', 'Real estate development', 'Trade finance'],
  },
  {
    type: 'BF',
    full: 'Blended Finance',
    description: 'Concessional capital from DFIs (IFC, AfDB, USAID) de-risks private investment through first-loss tranches and guarantees. Standard structure for climate infrastructure.',
    suitable: ['Renewable energy', 'Eco-tourism', 'Agri-finance'],
  },
];

/* ── Legacy partner data ────────────────────────── */
const legacyInstitutions = [
  {
    category: 'Regional & Continental Bodies',
    partners: [
      { name: 'BOAD', fullName: 'Banque Ouest-Africaine de Développement', role: 'Regional development bank providing long-term financing for public and private development projects across UEMOA member states. Key co-financing partner for infrastructure and agri-value chain projects.', alignment: 'Infrastructure co-financing, blended finance guarantees, agricultural development lending' },
      { name: 'ECOWAS Commission', fullName: 'Economic Community of West African States', role: 'Regional integration body setting trade, investment, and infrastructure policy across 15 West African nations. The ECOWAS Trade Liberalization Scheme and investment policy frameworks define the regulatory architecture for regional capital flows.', alignment: 'Trade liberalization, investment protocols, cross-border infrastructure' },
      { name: 'AU & AfCFTA', fullName: 'African Union & African Continental Free Trade Area', role: 'The AfCFTA, as the world\'s largest free trade area by participating countries, creates the continental policy context within which ECOWAS integration gains amplified investment relevance.', alignment: 'Continental free trade, investment facilitation, intellectual property frameworks' },
    ],
  },
];

const colorMap = {
  primary: {
    bar: 'bg-gradient-primary',
    icon: 'bg-primary/10 text-primary',
    role: 'text-primary',
    dot: 'bg-primary',
  },
  secondary: {
    bar: 'bg-gradient-to-r from-secondary to-secondary-light',
    icon: 'bg-secondary/10 text-secondary',
    role: 'text-secondary',
    dot: 'bg-secondary',
  },
  accent: {
    bar: 'bg-gradient-gold',
    icon: 'bg-accent/10 text-accent',
    role: 'text-accent',
    dot: 'bg-accent',
  },
};

const Partnerships = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-24 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">Institutional Ecosystem</span>
            </div>
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">Institutional Architecture Supporting Investment</h1>
              <p className="text-sand-300 body-editorial">
                Senegal's investability is underpinned by a sophisticated institutional ecosystem spanning government ministries, multilateral development banks, and regional financial authorities.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Key Institutional Partners (New) ─────────── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">Ministries & Institutions</span>
            </div>
            <h2 className="display-md text-foreground mb-14">Key Institutional Partners</h2>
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
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">Core Mandates</p>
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

      {/* ── Investment Structures (New) ──────────────── */}
      <section className="py-20 bg-gradient-section">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">Deal Structuring</span>
            </div>
            <h2 className="display-md text-foreground mb-4 max-w-lg">Investment Structures Available in Senegal</h2>
            <p className="text-sm text-muted-foreground max-w-xl mb-14">
              From PPP concessions to Sukuk issuance and blended finance, Senegal offers one of West Africa's most sophisticated investment structuring menus.
            </p>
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
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">Suitable for</p>
                        <div className="flex flex-wrap gap-2">
                          {s.suitable.map(tag => (
                            <span key={tag} className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded">
                              {tag}
                            </span>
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

      {/* ── Regional & Continental Bodies (Legacy) ──── */}
      {legacyInstitutions.map((group, groupIndex) => (
        <section key={group.category} className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="section-divider mb-16" />
            <ScrollReveal variant="fade-up">
              <div className="flex items-center gap-3 mb-10">
                <div className="h-px w-8 bg-accent" />
                <span className="label-caps text-accent text-[0.65rem]">{group.category}</span>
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
                      <p className="label-caps text-muted-foreground text-[0.6rem] mb-1">Platform Alignment</p>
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
              { val: '15+', label: 'Institutional Partners Mapped' },
              { val: '5', label: 'Multilateral DFIs Active in Senegal' },
              { val: 'UEMOA', label: 'Monetary Union Framework' },
              { val: 'AfCFTA', label: 'Continental Free Trade Context' },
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
