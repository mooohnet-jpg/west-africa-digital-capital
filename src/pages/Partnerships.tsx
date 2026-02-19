import DataCallout from '@/components/DataCallout';

const institutions = [
  {
    category: 'Monetary & Financial Regulation',
    partners: [
      {
        name: 'BCEAO',
        fullName: 'Banque Centrale des États de l\'Afrique de l\'Ouest',
        role: 'Regional central bank governing monetary policy, banking regulation, and electronic money frameworks across the UEMOA zone. Primary regulatory interlocutor for digital finance and stablecoin framework development.',
        alignment: 'Digital currency research, financial inclusion mandate, payment system oversight',
      },
      {
        name: 'BOAD',
        fullName: 'Banque Ouest-Africaine de Développement',
        role: 'Regional development bank providing long-term financing for public and private development projects across UEMOA member states. Key co-financing partner for infrastructure and agri-value chain projects.',
        alignment: 'Infrastructure co-financing, blended finance guarantees, agricultural development lending',
      },
    ],
  },
  {
    category: 'National Ministries & Government Bodies',
    partners: [
      {
        name: 'APIX',
        fullName: 'Agence de Promotion des Investissements et des Grands Travaux',
        role: 'Senegal\'s primary investment promotion agency, responsible for facilitating foreign direct investment, processing investor approvals, and coordinating major public infrastructure development.',
        alignment: 'FDI facilitation, one-stop investment window, PPP coordination',
      },
      {
        name: 'Ministère des Finances',
        fullName: 'Ministère des Finances et du Budget',
        role: 'Fiscal policy, sovereign debt management, bilateral investment treaty administration, and coordination of multilateral development finance relationships.',
        alignment: 'Eurobond issuance, bilateral investment treaties, tax framework for investment',
      },
      {
        name: 'Ministère des Mines',
        fullName: 'Ministère des Mines et de la Géologie',
        role: 'Mineral resource licensing, mining code administration, and environmental compliance frameworks for extractive industry investment.',
        alignment: 'Mining code, critical mineral strategy, environmental impact assessment',
      },
    ],
  },
  {
    category: 'Multilateral Development Partners',
    partners: [
      {
        name: 'AfDB',
        fullName: 'African Development Bank',
        role: 'Africa\'s primary multilateral development finance institution, providing project finance, policy lending, and technical assistance across infrastructure, energy, and agricultural development in Senegal and ECOWAS.',
        alignment: 'Energy transition finance, infrastructure guarantees, climate finance',
      },
      {
        name: 'IFC',
        fullName: 'International Finance Corporation (World Bank Group)',
        role: 'Private sector arm of the World Bank Group, providing equity, loans, and guarantees for private sector projects. Active in financial services, infrastructure, and manufacturing in Senegal.',
        alignment: 'Private sector co-investment, de-risking instruments, ESG frameworks',
      },
    ],
  },
  {
    category: 'Regional & Continental Bodies',
    partners: [
      {
        name: 'ECOWAS Commission',
        fullName: 'Economic Community of West African States',
        role: 'Regional integration body setting trade, investment, and infrastructure policy across 15 West African nations. The ECOWAS Trade Liberalization Scheme and investment policy frameworks define the regulatory architecture for regional capital flows.',
        alignment: 'Trade liberalization, investment protocols, cross-border infrastructure',
      },
      {
        name: 'AU & AfCFTA',
        fullName: 'African Union & African Continental Free Trade Area',
        role: 'The AfCFTA, as the world\'s largest free trade area by participating countries, creates the continental policy context within which ECOWAS integration gains amplified investment relevance.',
        alignment: 'Continental free trade, investment facilitation, intellectual property frameworks',
      },
    ],
  },
];

const Partnerships = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-24 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-accent" />
            <span className="label-caps text-accent text-[0.65rem]">Institutional Ecosystem</span>
          </div>
          <div className="max-w-2xl">
            <h1 className="display-lg text-sand-50 mb-5">Institutional Partnerships & Alignment</h1>
            <p className="text-sand-300 body-editorial">
              The sovereign and institutional architecture that underwrites investment confidence in the Senegal and ECOWAS capital formation framework.
            </p>
          </div>
        </div>
      </section>

      {/* Partnership Cards */}
      {institutions.map((group, groupIndex) => (
        <section key={group.category} className={`py-16 ${groupIndex % 2 === 0 ? 'bg-background' : 'bg-gradient-section'}`}>
          <div className="container mx-auto px-4">
            {groupIndex > 0 && <div className="section-divider mb-16" />}
            <div className="flex items-center gap-3 mb-10">
              <div className="h-px w-8 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{group.category}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {group.partners.map(partner => (
                <article key={partner.name} className="bg-card border border-border rounded p-7 shadow-card hover:shadow-card-hover transition-all duration-300">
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
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Stats Banner */}
      <section className="py-14 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-serif text-sand-50 text-3xl font-bold mb-1">15+</p>
              <p className="text-sand-500 text-xs">Institutional Partners Mapped</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-sand-50 text-3xl font-bold mb-1">5</p>
              <p className="text-sand-500 text-xs">Multilateral DFIs Active in Senegal</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-sand-50 text-3xl font-bold mb-1">UEMOA</p>
              <p className="text-sand-500 text-xs">Monetary Union Framework</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-sand-50 text-3xl font-bold mb-1">AfCFTA</p>
              <p className="text-sand-500 text-xs">Continental Free Trade Context</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partnerships;
