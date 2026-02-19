import { Globe2, Shield, TrendingUp, Users, MapPin, BarChart2 } from 'lucide-react';
import DataCallout from '@/components/DataCallout';

const WhySenegal = () => {
  const pillars = [
    {
      icon: Shield,
      title: 'Political Stability & Rule of Law',
      body: 'Senegal has maintained uninterrupted democratic governance since independence in 1960 — a singular distinction in West Africa. Constitutional transfer of power, an independent judiciary, and transparent electoral processes underpin sovereign creditworthiness assessments.',
    },
    {
      icon: Globe2,
      title: 'Atlantic Geographic Positioning',
      body: 'Senegal occupies the westernmost point of continental Africa, providing unmatched Atlantic maritime access. Port de Dakar serves as the primary gateway for ECOWAS landlocked economies — Mali, Burkina Faso, Guinea — representing captive transit volume of regional significance.',
    },
    {
      icon: TrendingUp,
      title: 'Hydrocarbon Wealth & Energy Transition',
      body: 'The discovery and development of Greater Tortue Ahmeyim (GTA) LNG and the Sangomar oil field creates a dual-revenue hydrocarbon economy. Strategic commitment to a managed energy transition positions Senegal as both a fossil fuel exporter and a renewable energy investment destination.',
    },
    {
      icon: Users,
      title: 'Demographic Dividend',
      body: 'With 75% of the population under 35, Senegal possesses a young and rapidly urbanizing workforce. The productivity implications, combined with growing digital literacy and entrepreneurship culture, constitute a structural long-term growth driver for domestic consumption and services sectors.',
    },
    {
      icon: MapPin,
      title: 'ECOWAS Integration & Regional Nexus',
      body: 'As a founding ECOWAS member and host of key pan-African institutions, Senegal functions as a regional policy nexus. UEMOA monetary integration, the ECOWAS Trade Liberalization Scheme, and Dakar\'s role as host city for major continental institutions extend Senegal\'s influence beyond its national borders.',
    },
    {
      icon: BarChart2,
      title: 'Institutional & Financial Infrastructure',
      body: 'The BRVM (Bourse Régionale des Valeurs Mobilières), BCEAO monetary architecture, and established development finance partnerships with AfDB, World Bank, and bilateral lenders provide a mature institutional framework for structured investment and capital market development.',
    },
  ];

  const ecowasData = [
    { label: 'Combined GDP', value: '$1.3T', sub: 'ECOWAS 15-nation bloc' },
    { label: 'Population', value: '420M', sub: 'Regional consumer base' },
    { label: 'Trade Integration', value: '~15%', sub: 'Intra-regional trade share (growing)' },
    { label: 'Common Currency Progress', value: 'ECO', sub: 'West African single currency agenda' },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-24 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-accent" />
            <span className="label-caps text-accent text-[0.65rem]">Geopolitical Context</span>
          </div>
          <div className="max-w-2xl">
            <h1 className="display-lg text-sand-50 mb-5">Why Senegal & ECOWAS Command Institutional Attention</h1>
            <p className="text-sand-300 body-editorial">
              A structured analysis of the political, geographic, demographic, and economic factors that constitute the West African sovereign investment thesis.
            </p>
          </div>
        </div>
      </section>

      {/* Macro Stats */}
      <section className="py-12 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <DataCallout variant="gold" label="GDP Growth Projection" value="8–10%" description="CAGR 2024–2028 hydrocarbon ramp" />
            <DataCallout variant="blue" label="FDI Attraction" value="$36B+" description="10-year pipeline estimate" />
            <DataCallout variant="green" label="Governance Score" value="Tier 1" description="Mo Ibrahim Index — West Africa" />
            <DataCallout variant="gold" label="Credit Rating Outlook" value="Stable" description="International agency assessment" />
          </div>
        </div>
      </section>

      {/* Six Pillars */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-12">
            <div className="h-px w-8 bg-accent" />
            <span className="label-caps text-accent text-[0.65rem]">Six Investment Pillars</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map(pillar => (
              <article key={pillar.title} className="bg-card border border-border rounded p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-10 h-10 bg-primary/8 rounded flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                  <pillar.icon size={18} className="text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="font-serif font-semibold text-foreground text-base mb-3">{pillar.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{pillar.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ECOWAS Context */}
      <section className="py-20 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-12">
            <div className="h-px w-8 bg-accent" />
            <span className="label-caps text-accent text-[0.65rem]">ECOWAS Integration Framework</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="display-sm text-sand-50 mb-5">The ECOWAS Investment Logic</h2>
              <p className="text-sand-300 text-sm leading-relaxed mb-6">
                Senegal's investment case is compounded by its position within the Economic Community of West African States (ECOWAS), a 15-nation economic bloc representing a combined GDP of approximately $1.3 trillion and a consumer base of over 420 million people. The ECOWAS Trade Liberalization Scheme, the UEMOA monetary union's CFA franc stability mechanism, and the bloc's Common External Tariff create a structured regional integration framework that amplifies national investment theses.
              </p>
              <p className="text-sand-400 text-sm leading-relaxed">
                Institutional investors accessing Senegal gain implicit exposure to regional value chains, transit corridors, and economic integration dynamics that extend the investable opportunity set well beyond national borders.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {ecowasData.map(item => (
                <div key={item.label} className="bg-atlantic-800 border border-sand-200/10 rounded p-5">
                  <p className="label-caps text-sand-500 text-[0.6rem] mb-2">{item.label}</p>
                  <p className="font-serif text-sand-50 text-2xl font-bold mb-1">{item.value}</p>
                  <p className="text-xs text-sand-500">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pullquote */}
      <section className="py-20 bg-gradient-section">
        <div className="container mx-auto px-4 max-w-3xl">
          <blockquote className="pullquote text-center border-l-0 border-t-4 border-t-accent pt-8 px-0">
            "The convergence of hydrocarbon wealth, demographic dynamism, and ECOWAS institutional depth positions Senegal not as an emerging market frontier risk — but as a structural long-duration investment thesis."
          </blockquote>
          <p className="text-center text-sm text-muted-foreground mt-6 label-caps text-[0.65rem]">
            Senegal Capital Intelligence — Geopolitical Investment Framework, 2025
          </p>
        </div>
      </section>
    </div>
  );
};

export default WhySenegal;
