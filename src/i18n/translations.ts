export type Language = 'en' | 'fr' | 'wo' | 'zh' | 'it';

export interface TranslationSet {
  // Nav
  nav: {
    home: string;
    whySenegal: string;
    sectors: string;
    rwa: string;
    partnerships: string;
    insights: string;
    leadership: string;
    login: string;
    signIn: string;
  };
  // Hero
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    cta: string;
    ctaSecondary: string;
    stat1Value: string;
    stat1Label: string;
    stat2Value: string;
    stat2Label: string;
    stat3Value: string;
    stat3Label: string;
    scroll: string;
  };
  // Manifesto
  manifesto: {
    label: string;
    title: string;
    body: string;
    quote: string;
    readRwa: string;
    stat1: string;
    stat1Label: string;
    stat2: string;
    stat2Label: string;
    stat3: string;
    stat3Label: string;
    macroLabel: string;
    macroBody: string;
  };
  // Sectors (home preview + page)
  sectors: {
    label: string;
    title: string;
    subtitle: string;
    fullAnalysis: string;
    // sector cards on home
    energyLabel: string; energyTitle: string; energySummary: string; energyTag: string;
    portsLabel: string; portsTitle: string; portsSummary: string; portsTag: string;
    realEstateLabel: string; realEstateTitle: string; realEstateSummary: string; realEstateTag: string;
    agricultureLabel: string; agricultureTitle: string; agricultureSummary: string; agricultureTag: string;
    fintechLabel: string; fintechTitle: string; fintechSummary: string; fintechTag: string;
    miningLabel: string; miningTitle: string; miningSummary: string; miningTag: string;
  };
  // RWA
  rwa: {
    label: string;
    title: string;
    subtitle: string;
    exploreBtn: string;
  };
  // Why Senegal teaser (home)
  whySenegalTeaser: {
    label: string;
    title: string;
    body: string;
    cta: string;
    stat1Label: string; stat1Value: string; stat1Sub: string;
    stat2Label: string; stat2Value: string; stat2Sub: string;
    stat3Label: string; stat3Value: string; stat3Sub: string;
    stat4Label: string; stat4Value: string; stat4Sub: string;
  };
  // Institutional CTA (home)
  institutionalCta: {
    label: string;
    title: string;
    body: string;
    btn: string;
  };
  // Auth
  auth: {
    lockedTitle: string;
    lockedBody: string;
    loginBtn: string;
  };
  // Login page
  login: {
    title: string;
    subtitle: string;
    emailLabel: string;
    passwordLabel: string;
    emailPlaceholder: string;
    passwordPlaceholder: string;
    submitBtn: string;
    forgotPassword: string;
    requestAccess: string;
    accessDisclaimer: string;
  };
  // Footer
  footer: {
    tagline: string;
    disclaimer: string;
    copyright: string;
  };
  // Why Senegal page
  whySenegalPage: {
    headerLabel: string;
    headerTitle: string;
    headerBody: string;
    gdpLabel: string; gdpValue: string; gdpDesc: string;
    fdiLabel: string; fdiValue: string; fdiDesc: string;
    govLabel: string; govValue: string; govDesc: string;
    creditLabel: string; creditValue: string; creditDesc: string;
    pillarsLabel: string;
    pillar1Title: string; pillar1Body: string;
    pillar2Title: string; pillar2Body: string;
    pillar3Title: string; pillar3Body: string;
    pillar4Title: string; pillar4Body: string;
    pillar5Title: string; pillar5Body: string;
    pillar6Title: string; pillar6Body: string;
    ecowasLabel: string;
    ecowasTitle: string;
    ecowasBody1: string;
    ecowasBody2: string;
    ecowasStat1Label: string; ecowasStat1Value: string; ecowasStat1Sub: string;
    ecowasStat2Label: string; ecowasStat2Value: string; ecowasStat2Sub: string;
    ecowasStat3Label: string; ecowasStat3Value: string; ecowasStat3Sub: string;
    ecowasStat4Label: string; ecowasStat4Value: string; ecowasStat4Sub: string;
    quote: string;
    quoteSource: string;
  };
  // Sectors page
  sectorsPage: {
    headerLabel: string;
    headerTitle: string;
    headerBody: string;
    capitalMarketOpp: string;
    institutionalAlignment: string;
    riskConsiderations: string;
    asianPartnerAngle: string;
    asianPartnerCountries: string;
    asianPartnerBody: string;
    keyMetric: string;
    dealFlowTitle: string;
    dealFlowBody: string;
    dealFlowBtn: string;
  };
  // RWA page
  rwaPage: {
    headerLabel: string;
    headerTitle: string;
    headerBody: string;
    assetClassLabel: string; assetClassValue: string; assetClassDesc: string;
    regStatusLabel: string; regStatusValue: string; regStatusDesc: string;
    instScopeLabel: string; instScopeValue: string; instScopeDesc: string;
    strategicOpp: string;
    capitalMarketImpact: string;
    regConsiderations: string;
    instAlignment: string;
    asianPartnerAngle: string;
    frameworkStatus: string;
    structuralAnalysis: string;
    regulatoryMapping: string;
    institutionalOutreach: string;
    dealStructuring: string;
    stablecoinLabel: string;
    stablecoinTitle: string;
    stablecoinBody: string;
    stablecoinBtn: string;
  };
  // Partnerships page
  partnershipsPage: {
    headerLabel: string;
    headerTitle: string;
    headerBody: string;
    ministriesLabel: string;
    ministriesTitle: string;
    coreMandates: string;
    dealStructuringLabel: string;
    dealStructuringTitle: string;
    dealStructuringBody: string;
    suitableFor: string;
    regionalLabel: string;
    platformAlignment: string;
    stat1: string; stat1Label: string;
    stat2: string; stat2Label: string;
    stat3: string; stat3Label: string;
    stat4: string; stat4Label: string;
  };
  // Insights page
  insightsPage: {
    headerLabel: string;
    headerTitle: string;
    headerBody: string;
    remittancesLabel: string; remittancesValue: string; remittancesDesc: string;
    frictionLabel: string; frictionValue: string; frictionDesc: string;
    tradeLabel: string; tradeValue: string; tradeDesc: string;
    institutionalNote: string;
    institutionalNoteBody: string;
    alignmentFramework: string;
    premiumTitle: string;
    premiumBody: string;
    premiumBtn: string;
  };
  // Leadership page
  leadershipPage: {
    headerLabel: string;
    headerTitle: string;
    headerBody: string;
    institutionalContext: string;
    policyFocus: string;
    disclaimer: string;
    advisorLabel: string;
    carloSubtitle: string;
    carloBio1: string;
    carloBio2: string;
    carloQuote: string;
    requestSession: string;
    yearsLabel: string;
    yearsSub: string;
    ecowasLabel: string;
    ecowasSub: string;
    servicesLabel: string;
    servicesTitle: string;
    timelineLabel: string;
    timelineTitle: string;
    dossiersTitle: string;
    dossiersBody: string;
    dossiersBtn: string;
  };
  // Deal Flow page
  dealFlowPage: {
    headerLabel: string;
    headerTitle: string;
    headerBody: string;
    activeOpp: string; activeOppDesc: string;
    totalCapital: string; totalCapitalDesc: string;
    sectorsCovered: string; sectorsCoveredDesc: string;
    totalPipeline: string; totalPipelineDesc: string;
    signInPrompt: string;
    accessPortal: string;
    verificationPending: string;
    verificationPendingBody: string;
    accessTiers: string;
    authenticated: string;
    verifiedInstitutional: string;
    fullAccess: string;
    filterPipeline: string;
    allStages: string;
    noDeals: string;
    clearFilters: string;
    capital: string;
    targetReturn: string;
    timeline: string;
    fullBrief: string;
    report: string;
    institutionalOnly: string;
    awaitingApproval: string;
    premiumTitle: string;
    premiumBody: string;
    viewSampleReport: string;
  };
}

const translations: Record<Language, TranslationSet> = {
  en: {
    nav: {
      home: 'Home', whySenegal: 'Why Senegal', sectors: 'Sectors', rwa: 'RWA & Digital',
      partnerships: 'Partnerships', insights: 'Insights', leadership: 'Leadership',
      login: 'Login', signIn: 'Sign In',
    },
    hero: {
      kicker: 'Sovereign-Grade Investment Intelligence',
      headline: 'West Africa\'s Capital Formation Frontier',
      subheadline: 'Strategic intelligence on Senegal and ECOWAS investment opportunities — structured for institutional partners, sovereign funds, and global capital.',
      cta: 'Explore Opportunities', ctaSecondary: 'Request Institutional Access',
      stat1Value: '$36B+', stat1Label: 'FDI Pipeline',
      stat2Value: '15', stat2Label: 'ECOWAS Nations',
      stat3Value: '420M', stat3Label: 'Regional Market',
      scroll: 'Scroll',
    },
    manifesto: {
      label: 'Strategic Manifesto',
      title: 'From Natural Resources to Digital Assets: Structuring the Next Phase of West African Capital Formation',
      body: 'Senegal stands at a pivotal inflection point. The convergence of confirmed hydrocarbon reserves, strategic Atlantic positioning, a young demographic dividend, and accelerating digital infrastructure creates a structural opportunity of generational scale. This platform documents, analyzes, and structures the pathways through which sovereign and institutional capital can engage with West Africa\'s emerging asset classes — from infrastructure tokenization to cross-border digital settlement frameworks.',
      quote: '"The structural transformation of West African capital markets is not a future event. It is already underway — and requires institutional frameworks equal to its ambition."',
      readRwa: 'Read RWA & Digital Infrastructure Analysis',
      stat1: '$36B', stat1Label: 'Projected FDI Pipeline 2024–2030',
      stat2: '15', stat2Label: 'ECOWAS Member Economies',
      stat3: '420M', stat3Label: 'Regional Consumer Base',
      macroLabel: 'Macro Indicator',
      macroBody: 'GDP growth projected at 8–10% CAGR following hydrocarbon production ramp-up (2024–2028)',
    },
    sectors: {
      label: 'Strategic Sectors', title: 'Priority Capital Allocation Themes',
      subtitle: 'Structured analysis of Senegal and ECOWAS\'s highest-conviction investment sectors for institutional allocation.',
      fullAnalysis: 'Full Sector Analysis',
      energyLabel: 'Energy & Gas', energyTitle: 'Hydrocarbons & Renewable Transition',
      energySummary: 'Greater Tortue Ahmeyim LNG and emerging solar capacity position Senegal as a dual-track energy exporter and domestic transition leader.',
      energyTag: 'High Conviction',
      portsLabel: 'Ports & Logistics', portsTitle: 'Atlantic Gateway Infrastructure',
      portsSummary: 'Port de Dakar expansion and regional logistics corridors serve as the connective tissue of ECOWAS intra-regional trade ambitions.',
      portsTag: 'Strategic',
      realEstateLabel: 'Real Estate', realEstateTitle: 'Urban Development & Tourism Assets',
      realEstateSummary: 'Diamniadio smart city, Saly coastal tourism, and mixed-use commercial developments attract diversified institutional real estate capital.',
      realEstateTag: 'Growing',
      agricultureLabel: 'Agriculture', agricultureTitle: 'Agri-Value Chain & Food Security',
      agricultureSummary: 'ECOWAS food security mandates and smallholder productivity programs create structured finance and impact investment entry points.',
      agricultureTag: 'Impact',
      fintechLabel: 'Digital Finance', fintechTitle: 'Fintech & Digital Infrastructure',
      fintechSummary: 'BCEAO-aligned mobile money ecosystems, digital payment corridors, and emerging stablecoin frameworks define the fintech frontier.',
      fintechTag: 'Emerging',
      miningLabel: 'Mining', miningTitle: 'Phosphates, Gold & Critical Minerals',
      miningSummary: 'World-class phosphate deposits and gold production, increasingly structured through blended finance and commodity-backed instruments.',
      miningTag: 'Structural',
    },
    rwa: {
      label: 'Digital Capital Formation',
      title: 'Real World Assets & Digital Infrastructure',
      subtitle: 'Analytical frameworks for tokenized infrastructure, commodity-backed structures, and digital settlement rails in West Africa.',
      exploreBtn: 'Explore Framework',
    },
    whySenegalTeaser: {
      label: 'GEOPOLITICAL CONTEXT',
      title: 'Why Senegal and ECOWAS Command Institutional Attention',
      body: 'Senegal\'s combination of political stability, constitutional rule-of-law, Atlantic geographic positioning, and emerging hydrocarbon wealth creates a sovereign investment profile without peer in Sub-Saharan Africa. The ECOWAS integration framework extends that logic to a $1.3 trillion combined GDP bloc.',
      cta: 'Read the Full Geopolitical Case',
      stat1Label: 'Political Stability Index', stat1Value: 'Tier 1', stat1Sub: 'West Africa ranking',
      stat2Label: 'Sovereign Credit Outlook', stat2Value: 'B+/Stable', stat2Sub: 'International assessment',
      stat3Label: 'Atlantic Coastline', stat3Value: '700km', stat3Sub: 'Strategic maritime access',
      stat4Label: 'Youth Population', stat4Value: '75%', stat4Sub: 'Under 35 years of age',
    },
    institutionalCta: {
      label: 'Institutional Access',
      title: 'Access the Full Intelligence Portal',
      body: 'Deal flow intelligence, RWA structuring models, digital settlement frameworks, and premium research — available to verified institutional partners.',
      btn: 'Request Institutional Access',
    },
    auth: {
      lockedTitle: 'Institutional Access Required',
      lockedBody: 'This content is available exclusively to verified institutional partners. Sign in or request credentials to access deal flow intelligence, RWA structuring models, and premium research.',
      loginBtn: 'Access Intelligence Portal',
    },
    login: {
      title: 'Intelligence Portal',
      subtitle: 'Institutional access to West Africa\'s sovereign investment data',
      emailLabel: 'Institutional Email', passwordLabel: 'Password',
      emailPlaceholder: 'name@institution.com', passwordPlaceholder: '••••••••',
      submitBtn: 'Sign In to Portal', forgotPassword: 'Forgot credentials?',
      requestAccess: 'Request institutional access',
      accessDisclaimer: 'Access is reserved for verified institutional investors, sovereign entities, and credentialed research organizations.',
    },
    footer: {
      tagline: 'Senegal Capital Intelligence — Sovereign-Grade Investment Research',
      disclaimer: 'This platform provides analytical and informational content for institutional audiences. Nothing herein constitutes financial, legal, or investment advice. All regulatory references are conceptual.',
      copyright: '© 2025 Senegal Capital Intelligence. All rights reserved.',
    },
    whySenegalPage: {
      headerLabel: 'Geopolitical Context',
      headerTitle: 'Why Senegal & ECOWAS Command Institutional Attention',
      headerBody: 'A structured analysis of the political, geographic, demographic, and economic factors that constitute the West African sovereign investment thesis.',
      gdpLabel: 'GDP Growth Projection', gdpValue: '8–10%', gdpDesc: 'CAGR 2024–2028 hydrocarbon ramp',
      fdiLabel: 'FDI Attraction', fdiValue: '$36B+', fdiDesc: '10-year pipeline estimate',
      govLabel: 'Governance Score', govValue: 'Tier 1', govDesc: 'Mo Ibrahim Index — West Africa',
      creditLabel: 'Credit Rating Outlook', creditValue: 'Stable', creditDesc: 'International agency assessment',
      pillarsLabel: 'Six Investment Pillars',
      pillar1Title: 'Political Stability & Rule of Law',
      pillar1Body: 'Senegal has maintained uninterrupted democratic governance since independence in 1960 — a singular distinction in West Africa. Constitutional transfer of power, an independent judiciary, and transparent electoral processes underpin sovereign creditworthiness assessments.',
      pillar2Title: 'Atlantic Geographic Positioning',
      pillar2Body: 'Senegal occupies the westernmost point of continental Africa, providing unmatched Atlantic maritime access. Port de Dakar serves as the primary gateway for ECOWAS landlocked economies — Mali, Burkina Faso, Guinea — representing captive transit volume of regional significance.',
      pillar3Title: 'Hydrocarbon Wealth & Energy Transition',
      pillar3Body: 'The discovery and development of Greater Tortue Ahmeyim (GTA) LNG and the Sangomar oil field creates a dual-revenue hydrocarbon economy. Strategic commitment to a managed energy transition positions Senegal as both a fossil fuel exporter and a renewable energy investment destination.',
      pillar4Title: 'Demographic Dividend',
      pillar4Body: 'With 75% of the population under 35, Senegal possesses a young and rapidly urbanizing workforce. The productivity implications, combined with growing digital literacy and entrepreneurship culture, constitute a structural long-term growth driver for domestic consumption and services sectors.',
      pillar5Title: 'ECOWAS Integration & Regional Nexus',
      pillar5Body: 'As a founding ECOWAS member and host of key pan-African institutions, Senegal functions as a regional policy nexus. UEMOA monetary integration, the ECOWAS Trade Liberalization Scheme, and Dakar\'s role as host city for major continental institutions extend Senegal\'s influence beyond its national borders.',
      pillar6Title: 'Institutional & Financial Infrastructure',
      pillar6Body: 'The BRVM (Bourse Régionale des Valeurs Mobilières), BCEAO monetary architecture, and established development finance partnerships with AfDB, World Bank, and bilateral lenders provide a mature institutional framework for structured investment and capital market development.',
      ecowasLabel: 'ECOWAS Integration Framework',
      ecowasTitle: 'The ECOWAS Investment Logic',
      ecowasBody1: 'Senegal\'s investment case is compounded by its position within the Economic Community of West African States (ECOWAS), a 15-nation economic bloc representing a combined GDP of approximately $1.3 trillion and a consumer base of over 420 million people. The ECOWAS Trade Liberalization Scheme, the UEMOA monetary union\'s CFA franc stability mechanism, and the bloc\'s Common External Tariff create a structured regional integration framework that amplifies national investment theses.',
      ecowasBody2: 'Institutional investors accessing Senegal gain implicit exposure to regional value chains, transit corridors, and economic integration dynamics that extend the investable opportunity set well beyond national borders.',
      ecowasStat1Label: 'Combined GDP', ecowasStat1Value: '$1.3T', ecowasStat1Sub: 'ECOWAS 15-nation bloc',
      ecowasStat2Label: 'Population', ecowasStat2Value: '420M', ecowasStat2Sub: 'Regional consumer base',
      ecowasStat3Label: 'Trade Integration', ecowasStat3Value: '~15%', ecowasStat3Sub: 'Intra-regional trade share (growing)',
      ecowasStat4Label: 'Common Currency Progress', ecowasStat4Value: 'ECO', ecowasStat4Sub: 'West African single currency agenda',
      quote: '"The convergence of hydrocarbon wealth, demographic dynamism, and ECOWAS institutional depth positions Senegal not as an emerging market frontier risk — but as a structural long-duration investment thesis."',
      quoteSource: 'Senegal Capital Intelligence — Geopolitical Investment Framework, 2025',
    },
    sectorsPage: {
      headerLabel: 'Strategic Analysis', headerTitle: 'Priority Investment Sectors',
      headerBody: 'Structured analysis of Senegal and ECOWAS\'s highest-conviction investment themes, with capital market context, institutional alignment, and risk frameworks.',
      capitalMarketOpp: 'Capital Market Opportunity', institutionalAlignment: 'Institutional Alignment',
      riskConsiderations: 'Risk Considerations',
      asianPartnerAngle: 'Asian Partnership Angle', asianPartnerCountries: 'China · Singapore · Hong Kong',
      asianPartnerBody: 'Asian development finance institutions and sovereign-linked capital vehicles have demonstrated increasing interest in this sector as part of broader South–South investment frameworks.',
      keyMetric: 'Key Metric',
      dealFlowTitle: 'Deal Flow Intelligence',
      dealFlowBody: 'Active deal pipeline, term sheet structures, and co-investment opportunities are available exclusively to verified institutional partners.',
      dealFlowBtn: 'Access Deal Flow Portal',
    },
    rwaPage: {
      headerLabel: 'Digital Capital Formation',
      headerTitle: 'Real World Assets & Digital Capital Formation',
      headerBody: 'Analytical frameworks for the tokenization of West African infrastructure, commodities, real estate, and agricultural value chains — structured for institutional engagement.',
      assetClassLabel: 'Asset Class', assetClassValue: 'RWA', assetClassDesc: 'Real World Asset tokenization frameworks applicable to West African market context',
      regStatusLabel: 'Regulatory Status', regStatusValue: 'Conceptual', regStatusDesc: 'All regulatory references are analytical and do not constitute legal guidance',
      instScopeLabel: 'Institutional Scope', instScopeValue: 'BCEAO–BOAD', instScopeDesc: 'Primary institutional alignment across UEMOA and ECOWAS regulatory architecture',
      strategicOpp: 'Strategic Opportunity', capitalMarketImpact: 'Capital Market Impact',
      regConsiderations: 'Regulatory Considerations', instAlignment: 'Institutional Alignment',
      asianPartnerAngle: '🌏 Asian Partnership Angle',
      frameworkStatus: 'Framework Status',
      structuralAnalysis: 'Structural Analysis', regulatoryMapping: 'Regulatory Mapping',
      institutionalOutreach: 'Institutional Outreach', dealStructuring: 'Deal Structuring',
      stablecoinLabel: 'Digital Settlement',
      stablecoinTitle: 'Stablecoin & Cross-Border Settlement Framework Analysis',
      stablecoinBody: 'A dedicated analytical framework covering stablecoin remittance structures, intra-ECOWAS trade settlement rails, USD-backed vs commodity-backed settlement concepts, and BCEAO compliance alignment.',
      stablecoinBtn: 'Read Settlement Framework Analysis',
    },
    partnershipsPage: {
      headerLabel: 'Institutional Ecosystem',
      headerTitle: 'Institutional Architecture Supporting Investment',
      headerBody: 'Senegal\'s investability is underpinned by a sophisticated institutional ecosystem spanning government ministries, multilateral development banks, and regional financial authorities.',
      ministriesLabel: 'Ministries & Institutions', ministriesTitle: 'Key Institutional Partners',
      coreMandates: 'Core Mandates',
      dealStructuringLabel: 'Deal Structuring',
      dealStructuringTitle: 'Investment Structures Available in Senegal',
      dealStructuringBody: 'From PPP concessions to Sukuk issuance and blended finance, Senegal offers one of West Africa\'s most sophisticated investment structuring menus.',
      suitableFor: 'Suitable for',
      regionalLabel: 'Regional & Continental Bodies',
      platformAlignment: 'Platform Alignment',
      stat1: '15+', stat1Label: 'Institutional Partners Mapped',
      stat2: '5', stat2Label: 'Multilateral DFIs Active in Senegal',
      stat3: 'UEMOA', stat3Label: 'Monetary Union Framework',
      stat4: 'AfCFTA', stat4Label: 'Continental Free Trade Context',
    },
    insightsPage: {
      headerLabel: 'Analytical Intelligence',
      headerTitle: 'Stablecoin & Cross-Border Settlement Framework',
      headerBody: 'Analytical examination of digital settlement architectures for West African trade, remittances, and institutional finance — structured for compliance-conscious institutional engagement.',
      remittancesLabel: 'Annual Remittances', remittancesValue: '$2.7B', remittancesDesc: 'Senegal remittance inflows — key stablecoin use case',
      frictionLabel: 'Settlement Friction Cost', frictionValue: '7–9%', frictionDesc: 'Average transaction fee — traditional remittance corridors',
      tradeLabel: 'ECOWAS Trade Potential', tradeValue: '3×', tradeDesc: 'Estimated intra-regional trade growth potential with frictionless settlement',
      institutionalNote: 'Institutional Note',
      institutionalNoteBody: 'This analysis is conceptual and analytical in nature. It does not constitute investment advice, regulatory guidance, or endorsement of specific digital asset instruments.',
      alignmentFramework: 'Alignment Framework',
      premiumTitle: 'Full Framework Papers',
      premiumBody: 'Complete analytical papers on digital settlement architecture, including regulatory mapping and institutional structuring models, are available in the premium research portal.',
      premiumBtn: 'Access Framework Papers',
    },
    leadershipPage: {
      headerLabel: 'Institutional Context',
      headerTitle: 'Leadership & Governance Context',
      headerBody: 'Analytical profiles of key decision-makers shaping Senegal and ECOWAS investment policy, regulatory environment, and capital formation framework.',
      institutionalContext: 'Institutional Context',
      policyFocus: 'Policy Focus Areas',
      disclaimer: 'Leadership profiles are provided for informational and institutional context purposes only. All descriptions are based on publicly available information and analytical assessment.',
      advisorLabel: 'Strategic Advisor',
      carloSubtitle: 'West Africa–Asia Capital Bridge',
      carloBio1: 'For over two decades, Carlo Trotta has operated at the intersection of West African institutional relationships and Asian capital markets — a rare and high-demand position in an era when frontier market access determines alpha.',
      carloBio2: 'His advisory model is built on three pillars: deep government relationships cultivated over 20 years across Senegal, Côte d\'Ivoire, and the ECOWAS secretariat; direct capital market access through Hong Kong and Singapore family offices and institutional funds; and rigorous deal structuring capability spanning PPP, JV, Sukuk, and blended finance.',
      carloQuote: '"The highest-yielding opportunities in Africa aren\'t hidden — they\'re inaccessible without the right institutional architecture."',
      requestSession: 'Request an Advisory Session',
      yearsLabel: 'Years in West Africa', yearsSub: 'Advisory Mandates',
      ecowasLabel: 'ECOWAS', ecowasSub: 'Certified Advisor',
      servicesLabel: 'Service Categories', servicesTitle: 'Advisory Model & Capabilities',
      timelineLabel: 'Track Record', timelineTitle: 'Two Decades of Deal History',
      dossiersTitle: 'Investor Dossiers',
      dossiersBody: 'Comprehensive institutional dossiers on key decision-makers and policy trajectory analysis are available to verified institutional partners.',
      dossiersBtn: 'Access Investor Dossiers',
    },
    dealFlowPage: {
      headerLabel: 'Premium Intelligence', headerTitle: 'Deal Flow Intelligence',
      headerBody: 'Active pipeline of institutional investment opportunities across Senegal and ECOWAS — structured analytics for sovereign and institutional capital deployment.',
      activeOpp: 'Active Opportunities', activeOppDesc: 'Deals currently in active pipeline',
      totalCapital: 'Total Capital Sought', totalCapitalDesc: 'Aggregate capital requirement across pipeline',
      sectorsCovered: 'Sectors Covered', sectorsCoveredDesc: 'Strategic sectors with active deal flow',
      totalPipeline: 'Total Pipeline', totalPipelineDesc: 'Deals in active intelligence pipeline',
      signInPrompt: 'Sign in to access the full pipeline including',
      accessPortal: 'Access Intelligence Portal →',
      verificationPending: 'Verification Pending',
      verificationPendingBody: '— Your institutional access is under review. Some deals require verified status. You\'ll be notified when approved.',
      accessTiers: 'Access Tiers:', authenticated: 'Authenticated', verifiedInstitutional: 'Verified Institutional',
      fullAccess: '✓ Full Access',
      filterPipeline: 'Filter Pipeline', allStages: 'All Stages',
      noDeals: 'No deals match the current filters', clearFilters: 'Clear filters',
      capital: 'Capital', targetReturn: 'Target Return', timeline: 'Timeline',
      fullBrief: 'Full Investment Brief', report: 'Report',
      institutionalOnly: 'Institutional Only', awaitingApproval: 'Awaiting Admin Approval',
      premiumTitle: 'Premium Research Reports',
      premiumBody: 'Access PDF-ready institutional research documents for each active deal opportunity.',
      viewSampleReport: 'View Sample Report',
    },
  },

  fr: {
    nav: {
      home: 'Accueil', whySenegal: 'Pourquoi le Sénégal', sectors: 'Secteurs', rwa: 'ARR & Numérique',
      partnerships: 'Partenariats', insights: 'Analyses', leadership: 'Leadership',
      login: 'Connexion', signIn: 'Se connecter',
    },
    hero: {
      kicker: 'Intelligence d\'Investissement Souverain',
      headline: 'La Frontière de Formation du Capital en Afrique de l\'Ouest',
      subheadline: 'Intelligence stratégique sur les opportunités d\'investissement au Sénégal et en CEDEAO — structurée pour les partenaires institutionnels, les fonds souverains et le capital mondial.',
      cta: 'Explorer les Opportunités', ctaSecondary: 'Demander un Accès Institutionnel',
      stat1Value: '36Md$+', stat1Label: 'Pipeline IDE',
      stat2Value: '15', stat2Label: 'Nations CEDEAO',
      stat3Value: '420M', stat3Label: 'Marché Régional',
      scroll: 'Défiler',
    },
    manifesto: {
      label: 'Manifeste Stratégique',
      title: 'Des Ressources Naturelles aux Actifs Numériques : Structurer la Prochaine Phase de Formation du Capital en Afrique de l\'Ouest',
      body: 'Le Sénégal se trouve à un point d\'inflexion pivot. La convergence de réserves d\'hydrocarbures confirmées, d\'un positionnement atlantique stratégique, d\'un dividende démographique jeune et d\'une infrastructure numérique en accélération crée une opportunité structurelle à l\'échelle générationnelle. Cette plateforme documente, analyse et structure les voies par lesquelles le capital souverain et institutionnel peut s\'engager avec les classes d\'actifs émergentes d\'Afrique de l\'Ouest.',
      quote: '«La transformation structurelle des marchés financiers ouest-africains n\'est pas un événement futur. Elle est déjà en cours — et nécessite des cadres institutionnels à la hauteur de son ambition.»',
      readRwa: 'Lire l\'Analyse ARR & Infrastructure Numérique',
      stat1: '36Md$', stat1Label: 'Pipeline IDE Projeté 2024–2030',
      stat2: '15', stat2Label: 'Économies Membres CEDEAO',
      stat3: '420M', stat3Label: 'Base de Consommateurs Régionale',
      macroLabel: 'Indicateur Macro',
      macroBody: 'Croissance du PIB projetée à 8–10% TCAC suite à la montée en puissance de la production d\'hydrocarbures (2024–2028)',
    },
    sectors: {
      label: 'Secteurs Stratégiques', title: 'Thèmes Prioritaires d\'Allocation du Capital',
      subtitle: 'Analyse structurée des secteurs d\'investissement à conviction la plus haute du Sénégal et de la CEDEAO.',
      fullAnalysis: 'Analyse Sectorielle Complète',
      energyLabel: 'Énergie & Gaz', energyTitle: 'Hydrocarbures & Transition Renouvelable',
      energySummary: 'Le GNL Greater Tortue Ahmeyim et la capacité solaire émergente positionnent le Sénégal comme exportateur d\'énergie et leader de la transition.',
      energyTag: 'Haute Conviction',
      portsLabel: 'Ports & Logistique', portsTitle: 'Infrastructure de la Porte Atlantique',
      portsSummary: 'L\'expansion du Port de Dakar et les corridors logistiques régionaux constituent le tissu conjonctif des ambitions commerciales intra-régionales de la CEDEAO.',
      portsTag: 'Stratégique',
      realEstateLabel: 'Immobilier', realEstateTitle: 'Développement Urbain & Actifs Touristiques',
      realEstateSummary: 'La ville intelligente de Diamniadio, le tourisme côtier de Saly et les développements commerciaux mixtes attirent du capital immobilier institutionnel diversifié.',
      realEstateTag: 'En Croissance',
      agricultureLabel: 'Agriculture', agricultureTitle: 'Chaîne de Valeur Agricole & Sécurité Alimentaire',
      agricultureSummary: 'Les mandats de sécurité alimentaire de la CEDEAO et les programmes de productivité des petits exploitants créent des points d\'entrée pour la finance structurée et l\'investissement d\'impact.',
      agricultureTag: 'Impact',
      fintechLabel: 'Finance Numérique', fintechTitle: 'Fintech & Infrastructure Numérique',
      fintechSummary: 'Les écosystèmes de monnaie mobile alignés sur la BCEAO, les corridors de paiement numérique et les cadres émergents de stablecoin définissent la frontière fintech.',
      fintechTag: 'Émergent',
      miningLabel: 'Mines', miningTitle: 'Phosphates, Or & Minéraux Critiques',
      miningSummary: 'Des gisements de phosphate de classe mondiale et une production d\'or, de plus en plus structurés par la finance mixte et les instruments adossés aux matières premières.',
      miningTag: 'Structurel',
    },
    rwa: {
      label: 'Formation du Capital Numérique',
      title: 'Actifs du Monde Réel & Infrastructure Numérique',
      subtitle: 'Cadres analytiques pour l\'infrastructure tokenisée, les structures adossées aux matières premières et les rails de règlement numérique en Afrique de l\'Ouest.',
      exploreBtn: 'Explorer le Cadre',
    },
    whySenegalTeaser: {
      label: 'CONTEXTE GÉOPOLITIQUE',
      title: 'Pourquoi le Sénégal et la CEDEAO Attirent l\'Attention Institutionnelle',
      body: 'La combinaison de stabilité politique, d\'état de droit constitutionnel, de positionnement géographique atlantique et de richesse pétrolière émergente du Sénégal crée un profil d\'investissement souverain sans égal en Afrique subsaharienne. Le cadre d\'intégration CEDEAO étend cette logique à un bloc de 1 300 milliards de dollars de PIB combiné.',
      cta: 'Lire l\'Analyse Géopolitique Complète',
      stat1Label: 'Indice de Stabilité Politique', stat1Value: 'Tier 1', stat1Sub: 'Classement Afrique de l\'Ouest',
      stat2Label: 'Perspective de Crédit Souverain', stat2Value: 'B+/Stable', stat2Sub: 'Évaluation internationale',
      stat3Label: 'Littoral Atlantique', stat3Value: '700km', stat3Sub: 'Accès maritime stratégique',
      stat4Label: 'Population Jeune', stat4Value: '75%', stat4Sub: 'Moins de 35 ans',
    },
    institutionalCta: {
      label: 'Accès Institutionnel',
      title: 'Accéder au Portail d\'Intelligence Complet',
      body: 'Intelligence sur les flux de transactions, modèles de structuration ARR, cadres de règlement numérique et recherche premium — disponibles pour les partenaires institutionnels vérifiés.',
      btn: 'Demander un Accès Institutionnel',
    },
    auth: {
      lockedTitle: 'Accès Institutionnel Requis',
      lockedBody: 'Ce contenu est réservé aux partenaires institutionnels vérifiés. Connectez-vous ou demandez des identifiants pour accéder aux flux de transactions et aux rapports premium.',
      loginBtn: 'Accéder au Portail',
    },
    login: {
      title: 'Portail d\'Intelligence',
      subtitle: 'Accès institutionnel aux données d\'investissement souverain en Afrique de l\'Ouest',
      emailLabel: 'Email Institutionnel', passwordLabel: 'Mot de passe',
      emailPlaceholder: 'nom@institution.com', passwordPlaceholder: '••••••••',
      submitBtn: 'Connexion au Portail', forgotPassword: 'Identifiants oubliés ?',
      requestAccess: 'Demander un accès institutionnel',
      accessDisclaimer: 'L\'accès est réservé aux investisseurs institutionnels vérifiés, aux entités souveraines et aux organisations de recherche accréditées.',
    },
    footer: {
      tagline: 'Sénégal Capital Intelligence — Recherche d\'Investissement Souverain',
      disclaimer: 'Cette plateforme fournit un contenu analytique et informatif pour les publics institutionnels. Rien ici ne constitue un conseil financier, juridique ou en investissement.',
      copyright: '© 2025 Sénégal Capital Intelligence. Tous droits réservés.',
    },
    whySenegalPage: {
      headerLabel: 'Contexte Géopolitique',
      headerTitle: 'Pourquoi le Sénégal & la CEDEAO Commandent l\'Attention Institutionnelle',
      headerBody: 'Une analyse structurée des facteurs politiques, géographiques, démographiques et économiques qui constituent la thèse d\'investissement souverain ouest-africaine.',
      gdpLabel: 'Projection de Croissance du PIB', gdpValue: '8–10%', gdpDesc: 'TCAC 2024–2028 montée hydrocarbures',
      fdiLabel: 'Attraction IDE', fdiValue: '36Md$+', fdiDesc: 'Estimation pipeline sur 10 ans',
      govLabel: 'Score de Gouvernance', govValue: 'Tier 1', govDesc: 'Indice Mo Ibrahim — Afrique de l\'Ouest',
      creditLabel: 'Perspective de Notation', creditValue: 'Stable', creditDesc: 'Évaluation d\'agences internationales',
      pillarsLabel: 'Six Piliers d\'Investissement',
      pillar1Title: 'Stabilité Politique & État de Droit',
      pillar1Body: 'Le Sénégal maintient une gouvernance démocratique ininterrompue depuis l\'indépendance en 1960 — une distinction unique en Afrique de l\'Ouest. Le transfert constitutionnel du pouvoir, un judiciaire indépendant et des processus électoraux transparents soutiennent les évaluations de solvabilité souveraine.',
      pillar2Title: 'Positionnement Géographique Atlantique',
      pillar2Body: 'Le Sénégal occupe le point le plus occidental de l\'Afrique continentale, offrant un accès maritime atlantique inégalé. Le Port de Dakar sert de porte d\'entrée principale pour les économies enclavées de la CEDEAO — Mali, Burkina Faso, Guinée.',
      pillar3Title: 'Richesse Pétrolière & Transition Énergétique',
      pillar3Body: 'La découverte et le développement du GNL Greater Tortue Ahmeyim (GTA) et du champ pétrolier de Sangomar créent une économie d\'hydrocarbures à double revenu. L\'engagement stratégique vers une transition énergétique gérée positionne le Sénégal comme exportateur de combustibles fossiles et destination d\'investissement en énergie renouvelable.',
      pillar4Title: 'Dividende Démographique',
      pillar4Body: 'Avec 75% de la population de moins de 35 ans, le Sénégal possède une main-d\'œuvre jeune et en urbanisation rapide. Les implications de productivité, combinées à une littératie numérique croissante et une culture entrepreneuriale, constituent un moteur de croissance structurel à long terme.',
      pillar5Title: 'Intégration CEDEAO & Nexus Régional',
      pillar5Body: 'En tant que membre fondateur de la CEDEAO et hôte d\'institutions panafricaines clés, le Sénégal fonctionne comme un nexus politique régional. L\'intégration monétaire UEMOA, le Schéma de Libéralisation du Commerce de la CEDEAO et le rôle de Dakar étendent l\'influence du Sénégal au-delà de ses frontières nationales.',
      pillar6Title: 'Infrastructure Institutionnelle & Financière',
      pillar6Body: 'La BRVM, l\'architecture monétaire BCEAO et les partenariats de financement du développement établis avec la BAD, la Banque mondiale et les prêteurs bilatéraux fournissent un cadre institutionnel mature pour l\'investissement structuré.',
      ecowasLabel: 'Cadre d\'Intégration CEDEAO',
      ecowasTitle: 'La Logique d\'Investissement CEDEAO',
      ecowasBody1: 'Le dossier d\'investissement du Sénégal est amplifié par sa position au sein de la Communauté Économique des États de l\'Afrique de l\'Ouest (CEDEAO), un bloc économique de 15 nations représentant un PIB combiné d\'environ 1 300 milliards de dollars et une base de consommateurs de plus de 420 millions de personnes.',
      ecowasBody2: 'Les investisseurs institutionnels accédant au Sénégal obtiennent une exposition implicite aux chaînes de valeur régionales, aux corridors de transit et aux dynamiques d\'intégration économique.',
      ecowasStat1Label: 'PIB Combiné', ecowasStat1Value: '1 300Md$', ecowasStat1Sub: 'Bloc CEDEAO 15 nations',
      ecowasStat2Label: 'Population', ecowasStat2Value: '420M', ecowasStat2Sub: 'Base de consommateurs régionale',
      ecowasStat3Label: 'Intégration Commerciale', ecowasStat3Value: '~15%', ecowasStat3Sub: 'Part du commerce intra-régional (en croissance)',
      ecowasStat4Label: 'Progrès Monnaie Commune', ecowasStat4Value: 'ECO', ecowasStat4Sub: 'Agenda de monnaie unique ouest-africaine',
      quote: '«La convergence de la richesse pétrolière, du dynamisme démographique et de la profondeur institutionnelle de la CEDEAO positionne le Sénégal non comme un risque de marché frontière émergent — mais comme une thèse d\'investissement structurelle de longue durée.»',
      quoteSource: 'Sénégal Capital Intelligence — Cadre d\'Investissement Géopolitique, 2025',
    },
    sectorsPage: {
      headerLabel: 'Analyse Stratégique', headerTitle: 'Secteurs d\'Investissement Prioritaires',
      headerBody: 'Analyse structurée des thèmes d\'investissement à plus haute conviction du Sénégal et de la CEDEAO, avec contexte des marchés de capitaux, alignement institutionnel et cadres de risque.',
      capitalMarketOpp: 'Opportunité de Marché des Capitaux', institutionalAlignment: 'Alignement Institutionnel',
      riskConsiderations: 'Considérations de Risque',
      asianPartnerAngle: 'Angle de Partenariat Asiatique', asianPartnerCountries: 'Chine · Singapour · Hong Kong',
      asianPartnerBody: 'Les institutions de financement du développement asiatiques et les véhicules de capital liés aux États souverains ont démontré un intérêt croissant pour ce secteur dans le cadre de cadres d\'investissement Sud-Sud plus larges.',
      keyMetric: 'Indicateur Clé',
      dealFlowTitle: 'Intelligence sur les Flux de Transactions',
      dealFlowBody: 'Le pipeline actif de transactions, les structures de term sheets et les opportunités de co-investissement sont disponibles exclusivement pour les partenaires institutionnels vérifiés.',
      dealFlowBtn: 'Accéder au Portail de Transactions',
    },
    rwaPage: {
      headerLabel: 'Formation du Capital Numérique',
      headerTitle: 'Actifs du Monde Réel & Formation du Capital Numérique',
      headerBody: 'Cadres analytiques pour la tokenisation de l\'infrastructure, des matières premières, de l\'immobilier et des chaînes de valeur agricoles d\'Afrique de l\'Ouest — structurés pour l\'engagement institutionnel.',
      assetClassLabel: 'Classe d\'Actifs', assetClassValue: 'ARR', assetClassDesc: 'Cadres de tokenisation d\'actifs réels applicables au contexte du marché ouest-africain',
      regStatusLabel: 'Statut Réglementaire', regStatusValue: 'Conceptuel', regStatusDesc: 'Toutes les références réglementaires sont analytiques et ne constituent pas de guidance juridique',
      instScopeLabel: 'Portée Institutionnelle', instScopeValue: 'BCEAO–BOAD', instScopeDesc: 'Alignement institutionnel primaire à travers l\'architecture réglementaire UEMOA et CEDEAO',
      strategicOpp: 'Opportunité Stratégique', capitalMarketImpact: 'Impact sur les Marchés de Capitaux',
      regConsiderations: 'Considérations Réglementaires', instAlignment: 'Alignement Institutionnel',
      asianPartnerAngle: '🌏 Angle de Partenariat Asiatique',
      frameworkStatus: 'Statut du Cadre',
      structuralAnalysis: 'Analyse Structurelle', regulatoryMapping: 'Cartographie Réglementaire',
      institutionalOutreach: 'Sensibilisation Institutionnelle', dealStructuring: 'Structuration de Transactions',
      stablecoinLabel: 'Règlement Numérique',
      stablecoinTitle: 'Analyse du Cadre de Règlement par Stablecoin & Transfrontalier',
      stablecoinBody: 'Un cadre analytique dédié couvrant les structures de transfert de fonds par stablecoin, les rails de règlement commercial intra-CEDEAO, les concepts de règlement adossés à l\'USD vs aux matières premières, et l\'alignement de conformité BCEAO.',
      stablecoinBtn: 'Lire l\'Analyse du Cadre de Règlement',
    },
    partnershipsPage: {
      headerLabel: 'Écosystème Institutionnel',
      headerTitle: 'Architecture Institutionnelle Soutenant l\'Investissement',
      headerBody: 'L\'investissabilité du Sénégal repose sur un écosystème institutionnel sophistiqué couvrant les ministères gouvernementaux, les banques multilatérales de développement et les autorités financières régionales.',
      ministriesLabel: 'Ministères & Institutions', ministriesTitle: 'Partenaires Institutionnels Clés',
      coreMandates: 'Mandats Principaux',
      dealStructuringLabel: 'Structuration de Transactions',
      dealStructuringTitle: 'Structures d\'Investissement Disponibles au Sénégal',
      dealStructuringBody: 'Des concessions PPP à l\'émission de Sukuk et la finance mixte, le Sénégal offre l\'un des menus de structuration d\'investissement les plus sophistiqués d\'Afrique de l\'Ouest.',
      suitableFor: 'Convient pour',
      regionalLabel: 'Organismes Régionaux & Continentaux',
      platformAlignment: 'Alignement Plateforme',
      stat1: '15+', stat1Label: 'Partenaires Institutionnels Cartographiés',
      stat2: '5', stat2Label: 'IFD Multilatérales Actives au Sénégal',
      stat3: 'UEMOA', stat3Label: 'Cadre de l\'Union Monétaire',
      stat4: 'ZLECAf', stat4Label: 'Contexte de Libre-Échange Continental',
    },
    insightsPage: {
      headerLabel: 'Intelligence Analytique',
      headerTitle: 'Cadre de Règlement par Stablecoin & Transfrontalier',
      headerBody: 'Examen analytique des architectures de règlement numérique pour le commerce, les transferts de fonds et la finance institutionnelle en Afrique de l\'Ouest — structuré pour un engagement institutionnel soucieux de la conformité.',
      remittancesLabel: 'Transferts Annuels', remittancesValue: '2,7Md$', remittancesDesc: 'Flux de transferts au Sénégal — cas d\'utilisation clé des stablecoins',
      frictionLabel: 'Coût de Friction de Règlement', frictionValue: '7–9%', frictionDesc: 'Frais de transaction moyens — corridors de transfert traditionnels',
      tradeLabel: 'Potentiel Commercial CEDEAO', tradeValue: '3×', tradeDesc: 'Potentiel estimé de croissance du commerce intra-régional avec règlement sans friction',
      institutionalNote: 'Note Institutionnelle',
      institutionalNoteBody: 'Cette analyse est de nature conceptuelle et analytique. Elle ne constitue pas un conseil en investissement, une guidance réglementaire ou une approbation d\'instruments d\'actifs numériques spécifiques.',
      alignmentFramework: 'Cadre d\'Alignement',
      premiumTitle: 'Documents Complets du Cadre',
      premiumBody: 'Les documents analytiques complets sur l\'architecture de règlement numérique, y compris la cartographie réglementaire et les modèles de structuration institutionnelle, sont disponibles dans le portail de recherche premium.',
      premiumBtn: 'Accéder aux Documents du Cadre',
    },
    leadershipPage: {
      headerLabel: 'Contexte Institutionnel',
      headerTitle: 'Contexte de Leadership & Gouvernance',
      headerBody: 'Profils analytiques des décideurs clés façonnant la politique d\'investissement, l\'environnement réglementaire et le cadre de formation du capital du Sénégal et de la CEDEAO.',
      institutionalContext: 'Contexte Institutionnel',
      policyFocus: 'Domaines de Politique',
      disclaimer: 'Les profils de leadership sont fournis à des fins d\'information et de contexte institutionnel uniquement. Toutes les descriptions sont basées sur des informations publiquement disponibles et une évaluation analytique.',
      advisorLabel: 'Conseiller Stratégique',
      carloSubtitle: 'Pont Capital Afrique de l\'Ouest–Asie',
      carloBio1: 'Depuis plus de deux décennies, Carlo Trotta opère à l\'intersection des relations institutionnelles ouest-africaines et des marchés de capitaux asiatiques — une position rare et très recherchée à une époque où l\'accès aux marchés frontières détermine l\'alpha.',
      carloBio2: 'Son modèle de conseil repose sur trois piliers : des relations gouvernementales profondes cultivées sur 20 ans à travers le Sénégal, la Côte d\'Ivoire et le secrétariat de la CEDEAO ; un accès direct aux marchés de capitaux via les family offices et fonds institutionnels de Hong Kong et Singapour ; et une capacité rigoureuse de structuration de transactions couvrant PPP, JV, Sukuk et finance mixte.',
      carloQuote: '«Les opportunités les plus rentables en Afrique ne sont pas cachées — elles sont inaccessibles sans la bonne architecture institutionnelle.»',
      requestSession: 'Demander une Session de Conseil',
      yearsLabel: 'Années en Afrique de l\'Ouest', yearsSub: 'Mandats de Conseil',
      ecowasLabel: 'CEDEAO', ecowasSub: 'Conseiller Certifié',
      servicesLabel: 'Catégories de Services', servicesTitle: 'Modèle de Conseil & Capacités',
      timelineLabel: 'Parcours', timelineTitle: 'Deux Décennies d\'Historique de Transactions',
      dossiersTitle: 'Dossiers Investisseurs',
      dossiersBody: 'Des dossiers institutionnels complets sur les décideurs clés et l\'analyse de la trajectoire politique sont disponibles pour les partenaires institutionnels vérifiés.',
      dossiersBtn: 'Accéder aux Dossiers Investisseurs',
    },
    dealFlowPage: {
      headerLabel: 'Intelligence Premium', headerTitle: 'Intelligence sur les Flux de Transactions',
      headerBody: 'Pipeline actif d\'opportunités d\'investissement institutionnel à travers le Sénégal et la CEDEAO — analyses structurées pour le déploiement de capital souverain et institutionnel.',
      activeOpp: 'Opportunités Actives', activeOppDesc: 'Transactions actuellement dans le pipeline actif',
      totalCapital: 'Capital Total Recherché', totalCapitalDesc: 'Besoin en capital agrégé à travers le pipeline',
      sectorsCovered: 'Secteurs Couverts', sectorsCoveredDesc: 'Secteurs stratégiques avec flux de transactions actif',
      totalPipeline: 'Pipeline Total', totalPipelineDesc: 'Transactions dans le pipeline d\'intelligence actif',
      signInPrompt: 'Connectez-vous pour accéder au pipeline complet incluant',
      accessPortal: 'Accéder au Portail d\'Intelligence →',
      verificationPending: 'Vérification en Cours',
      verificationPendingBody: '— Votre accès institutionnel est en cours d\'examen. Certaines transactions nécessitent un statut vérifié. Vous serez notifié une fois approuvé.',
      accessTiers: 'Niveaux d\'Accès :', authenticated: 'Authentifié', verifiedInstitutional: 'Institutionnel Vérifié',
      fullAccess: '✓ Accès Complet',
      filterPipeline: 'Filtrer le Pipeline', allStages: 'Toutes les Étapes',
      noDeals: 'Aucune transaction ne correspond aux filtres actuels', clearFilters: 'Effacer les filtres',
      capital: 'Capital', targetReturn: 'Rendement Cible', timeline: 'Calendrier',
      fullBrief: 'Brief d\'Investissement Complet', report: 'Rapport',
      institutionalOnly: 'Institutionnel Uniquement', awaitingApproval: 'En Attente d\'Approbation Admin',
      premiumTitle: 'Rapports de Recherche Premium',
      premiumBody: 'Accédez aux documents de recherche institutionnelle au format PDF pour chaque opportunité de transaction active.',
      viewSampleReport: 'Voir un Rapport Exemple',
    },
  },

  wo: {
    nav: {
      home: 'Kër gi', whySenegal: 'Ndax Senegaal', sectors: 'Domeen yi', rwa: 'ARR & Dijital',
      partnerships: 'Liggéeyantelu', insights: 'Xam-xam', leadership: 'Kuugël',
      login: 'Dugg', signIn: 'Dugub',
    },
    hero: {
      kicker: 'Xam-xam bu Njëkk ci Jëf-jël bu góor',
      headline: 'Senegaal ak Afrik Sowwu-Atlantic: Tëraleel Ngóor-Ngóor',
      subheadline: 'Xam-xam bu dëkk ci jëf-jël yi ci Senegaal ak CEDEAO — lëkkalees ngir ñi jëffe doom-tëraantu, doom-diwaan ak nguun bu góor ci adul yëpp.',
      cta: 'Xool Jëf-jël yi', ctaSecondary: 'Dëlëstu Wér ak Dëkk',
      stat1Value: '$36Md+', stat1Label: 'Piib IDE',
      stat2Value: '15', stat2Label: 'Reew CEDEAO',
      stat3Value: '420M', stat3Label: 'Marché Reewël',
      scroll: 'Wàññi',
    },
    manifesto: {
      label: 'Mëngelu Estratejik',
      title: 'Ci Nataal yu Dëkk Ngir Njëkk Dijital: Teetal Waxtu bi Ëpp ci Ngóor-Ngóor wi ci Afrik Sowwu',
      body: 'Senegaal nekk ci bunt bu mak. Jëfandikoo hydrocarbure yi, dem-dem Atlantic, weer bi xaj bu xaj ak dijital bi waral jëf-jël bu mak ci fukk-fukk. Baajeef bi di seetlu, seetaan ak teetal yoonu nguun bu dëkk ak bu dëkk-dëkk di mën jëfandikoo ci njëkk yu Afrik Sowwu.',
      quote: '«Wëlbatiku marché bu nguun bi ci Afrik Sowwu du lu ñëw. Moom daaw ne — te waral cadre yi ëpp ci xëllam.»',
      readRwa: 'Jàng Seetaale ARR & Dijital',
      stat1: '$36Md', stat1Label: 'Piib IDE 2024–2030',
      stat2: '15', stat2Label: 'Doom CEDEAO yi',
      stat3: '420M', stat3Label: 'Ñi Jëfe ci Reewël',
      macroLabel: 'Nataal Macro',
      macroBody: 'Yokkuteg PIB 8–10% TCAC gannaaw hydrocarbure yi (2024–2028)',
    },
    sectors: {
      label: 'Domeen yu Estratejik', title: 'Suxali Mbëgël bu Bax',
      subtitle: 'Seetaale domeen yi ëpp ci Senegaal ak CEDEAO ngir jëf-jël.',
      fullAnalysis: 'Seetaale Domeen bu Mat',
      energyLabel: 'Energi & Gaas', energyTitle: 'Hydrocarbure & Wëlbati Renouvelable',
      energySummary: 'GNL Greater Tortue Ahmeyim ak solaire bi taxaw Senegaal ci export ak wëlbati.',
      energyTag: 'Jëf bu Mak',
      portsLabel: 'Pors & Logistik', portsTitle: 'Infrastructuur Bunt Atlantik',
      portsSummary: 'Expansion Port de Dakar ak yoon yi di liggéeyal commerce intra-CEDEAO.',
      portsTag: 'Estratejik',
      realEstateLabel: 'Imobilye', realEstateTitle: 'Dëkkukaay & Turizm',
      realEstateSummary: 'Diamniadio, Saly ak imobilye bu mélange jël nguun bu dëkk-dëkk.',
      realEstateTag: 'Di Yokk',
      agricultureLabel: 'Agrikiltir', agricultureTitle: 'Chaîne de Valeur Agrikol & Sécurité Alimentaire',
      agricultureSummary: 'Mandat sécurité alimentaire CEDEAO ak suxali productivité di créer yoon ngir nguun.',
      agricultureTag: 'Impact',
      fintechLabel: 'Finaans Dijital', fintechTitle: 'Fintech & Dijital',
      fintechSummary: 'Mobile money BCEAO, corridors paiement dijital ak cadre stablecoin di teetal frontière fintech.',
      fintechTag: 'Bu Ñëw',
      miningLabel: 'Mines', miningTitle: 'Phosphate, Wurus & Minéral',
      miningSummary: 'Gisement phosphate bu mak ak production wurus, di liggéeyal finance mixte ak instruments.',
      miningTag: 'Structurel',
    },
    rwa: {
      label: 'Ngóor-ngóor Dijital',
      title: 'Njëkk yu Dëkk & Dijital',
      subtitle: 'Xam-xam ci njëkk yu tokenize, commodity ak digital settlement ci Afrik Sowwu.',
      exploreBtn: 'Xool Cadre bi',
    },
    whySenegalTeaser: {
      label: 'CONTEXTE GÉOPOLITIK',
      title: 'Ndax Senegaal ak CEDEAO Di Jël Xalaat Dëkk-Dëkk',
      body: 'Senegaal jël stabilité politique, droit constitutionnel, dem-dem Atlantik ak pétrole yi di ñëw — profil bu amul kem ci Afrik subsaharienne. Cadre CEDEAO bi yéegalaat logik bi ci bloc 1 300 milliards.',
      cta: 'Jàng Seetaale Géopolitik bi Mat',
      stat1Label: 'Indice Stabilité Politique', stat1Value: 'Tier 1', stat1Sub: 'Rang Afrik Sowwu',
      stat2Label: 'Crédit Souverain', stat2Value: 'B+/Stable', stat2Sub: 'Évaluation adunaneel',
      stat3Label: 'Littoral Atlantik', stat3Value: '700km', stat3Sub: 'Accès maritime estratejik',
      stat4Label: 'Xale yi', stat4Value: '75%', stat4Sub: 'Lu weesu 35 at',
    },
    institutionalCta: {
      label: 'Sàll Dëkk-Dëkk',
      title: 'Dugg ci Portail Xam-Xam bi Mat',
      body: 'Xam-xam ci flux transaction, modèle ARR, cadre règlement dijital ak recherche premium — jotna ñi am sàll dëkk-dëkk.',
      btn: 'Dëlëstu Sàll Dëkk-Dëkk',
    },
    auth: {
      lockedTitle: 'Jëfandikoo Dëkk Waral',
      lockedBody: 'Baajeef bi nekk ci ñi am sàll dëkk rekk. Dugub walla dëlëstu ngir xool raportu yi.',
      loginBtn: 'Dugg Portail bi',
    },
    login: {
      title: 'Portail Xam-Xam', subtitle: 'Sàll ci xam-xam njëkk Afrik Sowwu',
      emailLabel: 'Email Dëkk', passwordLabel: 'Mottël',
      emailPlaceholder: 'tur@dëkk.com', passwordPlaceholder: '••••••••',
      submitBtn: 'Dugub ci Portail', forgotPassword: 'Mellu sant bi?',
      requestAccess: 'Dëlëstu sàll',
      accessDisclaimer: 'Sàll bi nekk ci ñi am dëkk ak soxor yi rekk.',
    },
    footer: {
      tagline: 'Senegaal Capital Intelligence — Xam-Xam Njëkk bu Dëkk',
      disclaimer: 'Baajeef bi di xam-xam rekk, du sàngal jëf-jël walla dëkk-dëkk.',
      copyright: '© 2025 Senegaal Capital Intelligence. Mbooloo yépp seen.',
    },
    whySenegalPage: {
      headerLabel: 'Contexte Géopolitik',
      headerTitle: 'Ndax Senegaal & CEDEAO Di Jël Xalaat Dëkk-Dëkk',
      headerBody: 'Seetaale ci politik, géographie, démographie ak ekonomi yi di teetal thèse njëkk Afrik Sowwu.',
      gdpLabel: 'Yokkute PIB', gdpValue: '8–10%', gdpDesc: 'TCAC 2024–2028 hydrocarbure',
      fdiLabel: 'Jël IDE', fdiValue: '$36Md+', fdiDesc: 'Seetaale piib 10 at',
      govLabel: 'Score Gouvernance', govValue: 'Tier 1', govDesc: 'Indice Mo Ibrahim',
      creditLabel: 'Notation Crédit', creditValue: 'Stable', creditDesc: 'Évaluation adunaneel',
      pillarsLabel: 'Juróom Benn Poto Njëkk',
      pillar1Title: 'Stabilité Politique & Droit', pillar1Body: 'Senegaal am na gouvernance démocratique ci 1960 — njëkk bu am solo ci Afrik Sowwu.',
      pillar2Title: 'Dem-dem Géographik Atlantik', pillar2Body: 'Senegaal nekk ci bunt bu sowwu Afrik, am na accès maritime Atlantik bu am solo.',
      pillar3Title: 'Alal Pétrole & Wëlbati Energi', pillar3Body: 'GTA GNL ak Sangomar di créer ekonomi hydrocarbure bu ñaari yoon.',
      pillar4Title: 'Dividende Démographik', pillar4Body: '75% population lu weesu 35 at, Senegaal am na liggéeykatu xaj.',
      pillar5Title: 'Intégration CEDEAO', pillar5Body: 'Senegaal fondateur CEDEAO, nexus politique régional.',
      pillar6Title: 'Infrastructuur Dëkk-Dëkk & Finaans', pillar6Body: 'BRVM, BCEAO ak partenariat BAD, Banque mondiale di joxe cadre institutionnel bu leer.',
      ecowasLabel: 'Cadre Intégration CEDEAO',
      ecowasTitle: 'Logik Njëkk CEDEAO',
      ecowasBody1: 'Senegaal nekk ci CEDEAO, bloc 15 reew ak PIB 1 300 milliards ak 420 millions nit.',
      ecowasBody2: 'Ñi jëfe ci Senegaal am na exposition ci chaîne de valeur ak corridors régionaux.',
      ecowasStat1Label: 'PIB Yépp', ecowasStat1Value: '$1,3T', ecowasStat1Sub: 'Bloc CEDEAO 15 reew',
      ecowasStat2Label: 'Nit ñi', ecowasStat2Value: '420M', ecowasStat2Sub: 'Consommateurs reewël',
      ecowasStat3Label: 'Intégration Commerce', ecowasStat3Value: '~15%', ecowasStat3Sub: 'Commerce intra-régional',
      ecowasStat4Label: 'Monnaie Commune', ecowasStat4Value: 'ECO', ecowasStat4Sub: 'Monnaie unique Afrik Sowwu',
      quote: '«Jëlëjëlël pétrole, démographie ak CEDEAO taxaw Senegaal ci thèse njëkk bu mak.»',
      quoteSource: 'Senegaal Capital Intelligence — Cadre Géopolitik, 2025',
    },
    sectorsPage: {
      headerLabel: 'Seetaale Estratejik', headerTitle: 'Domeen Njëkk yu Bax',
      headerBody: 'Seetaale ci domeen njëkk yi ëpp ci Senegaal ak CEDEAO, ak contexte marché, alignement dëkk-dëkk ak cadre risque.',
      capitalMarketOpp: 'Opportunité Marché', institutionalAlignment: 'Alignement Dëkk-Dëkk',
      riskConsiderations: 'Xalaat ci Risque',
      asianPartnerAngle: 'Angle Partenariat Azii', asianPartnerCountries: 'Chine · Singapour · Hong Kong',
      asianPartnerBody: 'Dëkk-dëkk financement Azii am na intérêt bu yokk ci domeen bi.',
      keyMetric: 'Nataal bu Bax',
      dealFlowTitle: 'Xam-xam ci Flux Transaction',
      dealFlowBody: 'Pipeline transaction, term sheets ak co-investissement jotna ñi am sàll dëkk-dëkk.',
      dealFlowBtn: 'Dugg ci Portail Transaction',
    },
    rwaPage: {
      headerLabel: 'Ngóor-ngóor Dijital',
      headerTitle: 'Njëkk yu Dëkk & Capital Dijital',
      headerBody: 'Cadre analitik ngir tokenisation infrastructure, matières premières, imobilye ak chaîne agrikol ci Afrik Sowwu.',
      assetClassLabel: 'Classe Njëkk', assetClassValue: 'ARR', assetClassDesc: 'Cadre tokenisation njëkk yu dëkk',
      regStatusLabel: 'Statut Réglementaire', regStatusValue: 'Conceptuel', regStatusDesc: 'Références analytiques rekk',
      instScopeLabel: 'Portée Dëkk-Dëkk', instScopeValue: 'BCEAO–BOAD', instScopeDesc: 'Alignement UEMOA ak CEDEAO',
      strategicOpp: 'Opportunité Estratejik', capitalMarketImpact: 'Impact Marché',
      regConsiderations: 'Xalaat Réglementaire', instAlignment: 'Alignement Dëkk-Dëkk',
      asianPartnerAngle: '🌏 Angle Partenariat Azii',
      frameworkStatus: 'Statut Cadre',
      structuralAnalysis: 'Seetaale Structurel', regulatoryMapping: 'Carte Réglementaire',
      institutionalOutreach: 'Jëlëjëlël Dëkk-Dëkk', dealStructuring: 'Structuration Transaction',
      stablecoinLabel: 'Règlement Dijital',
      stablecoinTitle: 'Seetaale Cadre Stablecoin & Transfrontalier',
      stablecoinBody: 'Cadre analitik ci stablecoin, commerce intra-CEDEAO, règlement USD vs commodity ak conformité BCEAO.',
      stablecoinBtn: 'Jàng Seetaale Règlement',
    },
    partnershipsPage: {
      headerLabel: 'Écosystème Dëkk-Dëkk',
      headerTitle: 'Architecture Dëkk-Dëkk bu Soutenir Njëkk',
      headerBody: 'Njëkk ci Senegaal taxaw ci écosystème dëkk-dëkk bu jëf ministères, banques multilatérales ak autorités financières.',
      ministriesLabel: 'Ministères & Dëkk-Dëkk', ministriesTitle: 'Partenaires Dëkk-Dëkk yu Bax',
      coreMandates: 'Mandats Principaux',
      dealStructuringLabel: 'Structuration Transaction',
      dealStructuringTitle: 'Structures Njëkk ci Senegaal',
      dealStructuringBody: 'PPP, Sukuk ak finance mixte — Senegaal am na menu njëkk bu leer.',
      suitableFor: 'Dafa baax ngir',
      regionalLabel: 'Dëkk-Dëkk Régional & Continental',
      platformAlignment: 'Alignement Plateforme',
      stat1: '15+', stat1Label: 'Partenaires Dëkk-Dëkk',
      stat2: '5', stat2Label: 'IFD Multilatérales',
      stat3: 'UEMOA', stat3Label: 'Union Monétaire',
      stat4: 'ZLECAf', stat4Label: 'Libre-Échange Continental',
    },
    insightsPage: {
      headerLabel: 'Xam-Xam Analitik',
      headerTitle: 'Cadre Stablecoin & Règlement Transfrontalier',
      headerBody: 'Seetaale ci architecture règlement dijital ngir commerce, transferts ak finance dëkk-dëkk ci Afrik Sowwu.',
      remittancesLabel: 'Transferts ci At', remittancesValue: '$2,7Md', remittancesDesc: 'Flux transferts Senegaal',
      frictionLabel: 'Coût Friction', frictionValue: '7–9%', frictionDesc: 'Frais transaction traditionnels',
      tradeLabel: 'Potentiel Commerce', tradeValue: '3×', tradeDesc: 'Yokkute commerce intra-régional',
      institutionalNote: 'Note Dëkk-Dëkk',
      institutionalNoteBody: 'Seetaale bi di conceptuel, du conseil njëkk.',
      alignmentFramework: 'Cadre Alignement',
      premiumTitle: 'Baajeef Cadre bu Mat',
      premiumBody: 'Baajeef analitik bu mat ci architecture règlement dijital, ak cartographie réglementaire ak modèles structuration, jotna ci portail premium.',
      premiumBtn: 'Dugg ci Baajeef Cadre',
    },
    leadershipPage: {
      headerLabel: 'Contexte Dëkk-Dëkk',
      headerTitle: 'Leadership & Gouvernance',
      headerBody: 'Profil analitik ci ñi ngëm yi di teetal politique njëkk, environnement réglementaire ak cadre capital ci Senegaal ak CEDEAO.',
      institutionalContext: 'Contexte Dëkk-Dëkk',
      policyFocus: 'Domeen Politique',
      disclaimer: 'Profil leadership yi di xam-xam rekk. Yépp baseewu ci information publique.',
      advisorLabel: 'Conseiller Estratejik',
      carloSubtitle: 'Pont Capital Afrik Sowwu–Azii',
      carloBio1: 'Ci ñaari fukki at, Carlo Trotta liggéeyal ci jëlëjëlël dëkk-dëkk Afrik Sowwu ak marché capital Azii.',
      carloBio2: 'Modèle conseil bi taxaw ci ñett poto: relations gouvernement ci 20 at ci Senegaal, Côte d\'Ivoire ak CEDEAO; accès marché capital ci Hong Kong ak Singapour; ak structuration transaction PPP, JV, Sukuk ak finance mixte.',
      carloQuote: '«Opportunités yi ëpp ci Afrik amul ni ñu nëbb — amul ni ñu dugg sàns architecture dëkk-dëkk bu baax.»',
      requestSession: 'Dëlëstu Session Conseil',
      yearsLabel: 'At ci Afrik Sowwu', yearsSub: 'Mandats Conseil',
      ecowasLabel: 'CEDEAO', ecowasSub: 'Conseiller Certifié',
      servicesLabel: 'Catégories Service', servicesTitle: 'Modèle Conseil & Jëfandikoo',
      timelineLabel: 'Parcours', timelineTitle: 'Ñaari Fukki At ci Transaction',
      dossiersTitle: 'Dossiers Njëfkat',
      dossiersBody: 'Dossier dëkk-dëkk bu mat ci ñi ngëm ak seetaale politique jotna ñi am sàll.',
      dossiersBtn: 'Dugg ci Dossiers Njëfkat',
    },
    dealFlowPage: {
      headerLabel: 'Xam-Xam Premium', headerTitle: 'Xam-xam ci Flux Transaction',
      headerBody: 'Pipeline actif ci opportunités njëkk dëkk-dëkk ci Senegaal ak CEDEAO — seetaale structuré ngir déploiement capital.',
      activeOpp: 'Opportunités Actives', activeOppDesc: 'Transactions ci pipeline actif',
      totalCapital: 'Capital Yépp', totalCapitalDesc: 'Besoin capital agrégé',
      sectorsCovered: 'Domeen yi Couvert', sectorsCoveredDesc: 'Domeen estratejik ak flux actif',
      totalPipeline: 'Pipeline Yépp', totalPipelineDesc: 'Transactions ci pipeline xam-xam',
      signInPrompt: 'Dugub ngir xool pipeline bi mat ak',
      accessPortal: 'Dugg ci Portail Xam-Xam →',
      verificationPending: 'Vérification Di Dem',
      verificationPendingBody: '— Sàll dëkk-dëkk moo ngi di seetaat. Yëna xam ba ñu ko mën.',
      accessTiers: 'Niveaux Sàll:', authenticated: 'Authentifié', verifiedInstitutional: 'Dëkk-Dëkk Vérifié',
      fullAccess: '✓ Sàll bu Mat',
      filterPipeline: 'Filtrer Pipeline', allStages: 'Yépp Étapes',
      noDeals: 'Amul transaction bu jëm ak filtre yi', clearFilters: 'Jéllël filtre yi',
      capital: 'Capital', targetReturn: 'Rendement Cible', timeline: 'Calendrier',
      fullBrief: 'Brief Njëkk bu Mat', report: 'Rapor',
      institutionalOnly: 'Dëkk-Dëkk Rekk', awaitingApproval: 'Di Xaar Approbation',
      premiumTitle: 'Rapor Recherche Premium',
      premiumBody: 'Dugg ci baajeef recherche dëkk-dëkk PDF ngir bépp transaction.',
      viewSampleReport: 'Xool Rapor Exemple',
    },
  },

  zh: {
    nav: {
      home: '首页', whySenegal: '为何选择塞内加尔', sectors: '战略行业', rwa: '实物资产与数字化',
      partnerships: '机构合作', insights: '深度研究', leadership: '领导力',
      login: '登录', signIn: '登录系统',
    },
    hero: {
      kicker: '主权级投资情报',
      headline: '西非资本形成的前沿阵地',
      subheadline: '针对塞内加尔和西非经共体投资机会的战略分析——专为机构合作伙伴、主权财富基金及全球资本量身定制。',
      cta: '探索投资机会', ctaSecondary: '申请机构访问权限',
      stat1Value: '360亿美元+', stat1Label: 'FDI管道',
      stat2Value: '15', stat2Label: '西非经共体国家',
      stat3Value: '4.2亿', stat3Label: '区域市场',
      scroll: '向下滚动',
    },
    manifesto: {
      label: '战略宣言',
      title: '从自然资源到数字资产：构建西非资本形成的下一阶段',
      body: '塞内加尔正处于历史性转折点。经证实的油气储量、大西洋战略地位、年轻的人口红利与快速发展的数字基础设施相互交汇，创造出代际规模的结构性机遇。本平台记录、分析并构建主权和机构资本参与西非新兴资产类别的路径——从基础设施代币化到跨境数字结算框架。',
      quote: '"西非资本市场的结构性转型不是未来事件。它已经在进行中——需要与其雄心相匹配的制度框架。"',
      readRwa: '阅读实物资产与数字基础设施分析',
      stat1: '360亿美元', stat1Label: '2024-2030年预测FDI规模',
      stat2: '15个', stat2Label: '西非经共体成员经济体',
      stat3: '4.2亿', stat3Label: '区域消费者基础',
      macroLabel: '宏观指标',
      macroBody: '随着油气产量提升，GDP增长预计为8-10%的复合年增长率（2024-2028年）',
    },
    sectors: {
      label: '战略行业', title: '优先资本配置主题',
      subtitle: '对塞内加尔和西非经共体最高确信度投资行业的结构化分析。',
      fullAnalysis: '完整行业分析',
      energyLabel: '能源与天然气', energyTitle: '油气与可再生能源转型',
      energySummary: 'Greater Tortue Ahmeyim液化天然气和新兴太阳能产能将塞内加尔定位为双轨能源出口国和国内转型领导者。',
      energyTag: '高确信度',
      portsLabel: '港口与物流', portsTitle: '大西洋门户基础设施',
      portsSummary: '达喀尔港扩建和区域物流走廊是西非经共体区域内贸易雄心的连接纽带。',
      portsTag: '战略性',
      realEstateLabel: '房地产', realEstateTitle: '城市发展与旅游资产',
      realEstateSummary: 'Diamniadio智慧城市、Saly沿海旅游和多功能商业开发吸引多元化的机构房地产资本。',
      realEstateTag: '增长中',
      agricultureLabel: '农业', agricultureTitle: '农业价值链与粮食安全',
      agricultureSummary: '西非经共体粮食安全授权和小农生产力计划为结构化融资和影响力投资创造切入点。',
      agricultureTag: '影响力',
      fintechLabel: '数字金融', fintechTitle: '金融科技与数字基础设施',
      fintechSummary: '与BCEAO对齐的移动支付生态系统、数字支付走廊和新兴稳定币框架定义了金融科技前沿。',
      fintechTag: '新兴',
      miningLabel: '矿业', miningTitle: '磷酸盐、黄金与关键矿产',
      miningSummary: '世界级磷酸盐矿藏和黄金生产，日益通过混合融资和大宗商品支撑工具进行结构化。',
      miningTag: '结构性',
    },
    rwa: {
      label: '数字资本形成',
      title: '实物资产与数字金融基础设施',
      subtitle: '西非代币化基础设施、大宗商品支撑结构及数字结算轨道的分析框架。',
      exploreBtn: '探索框架',
    },
    whySenegalTeaser: {
      label: '地缘政治背景',
      title: '为何塞内加尔和西非经共体值得机构关注',
      body: '塞内加尔政治稳定、宪法法治、大西洋地理位置和新兴油气财富的组合，创造了撒哈拉以南非洲无可匹敌的主权投资特征。西非经共体一体化框架将这一逻辑延伸至1.3万亿美元的GDP集团。',
      cta: '阅读完整地缘政治分析',
      stat1Label: '政治稳定指数', stat1Value: '第一梯队', stat1Sub: '西非排名',
      stat2Label: '主权信用展望', stat2Value: 'B+/稳定', stat2Sub: '国际评估',
      stat3Label: '大西洋海岸线', stat3Value: '700公里', stat3Sub: '战略海上通道',
      stat4Label: '青年人口', stat4Value: '75%', stat4Sub: '35岁以下',
    },
    institutionalCta: {
      label: '机构访问',
      title: '访问完整情报门户',
      body: '交易流情报、实物资产结构化模型、数字结算框架和高级研究——面向经验证的机构合作伙伴开放。',
      btn: '申请机构访问权限',
    },
    auth: {
      lockedTitle: '需要机构访问权限',
      lockedBody: '此内容仅供经过认证的机构合作伙伴访问。请登录或申请凭证以获取交易流情报和高级研究报告。',
      loginBtn: '访问情报门户',
    },
    login: {
      title: '情报门户', subtitle: '西非主权投资数据机构访问权限',
      emailLabel: '机构邮箱', passwordLabel: '密码',
      emailPlaceholder: 'name@institution.com', passwordPlaceholder: '••••••••',
      submitBtn: '登录门户', forgotPassword: '忘记凭证？',
      requestAccess: '申请机构访问权限',
      accessDisclaimer: '访问权限仅限于经验证的机构投资者、主权实体和授权研究机构。',
    },
    footer: {
      tagline: '塞内加尔资本情报——主权级投资研究',
      disclaimer: '本平台为机构受众提供分析和信息内容。本文不构成任何财务、法律或投资建议。',
      copyright: '© 2025 塞内加尔资本情报。保留所有权利。',
    },
    whySenegalPage: {
      headerLabel: '地缘政治背景',
      headerTitle: '为何塞内加尔与西非经共体值得机构关注',
      headerBody: '对构成西非主权投资论题的政治、地理、人口和经济因素的结构化分析。',
      gdpLabel: 'GDP增长预测', gdpValue: '8-10%', gdpDesc: '2024-2028年油气增长复合年增长率',
      fdiLabel: 'FDI吸引', fdiValue: '360亿美元+', fdiDesc: '十年管道估计',
      govLabel: '治理评分', govValue: '第一梯队', govDesc: 'Mo Ibrahim指数——西非',
      creditLabel: '信用评级展望', creditValue: '稳定', creditDesc: '国际机构评估',
      pillarsLabel: '六大投资支柱',
      pillar1Title: '政治稳定与法治', pillar1Body: '塞内加尔自1960年独立以来保持了不间断的民主治理——在西非独一无二。宪法权力交接、独立司法和透明选举进程支撑着主权信用评估。',
      pillar2Title: '大西洋地理定位', pillar2Body: '塞内加尔占据非洲大陆最西端，提供无与伦比的大西洋海上通道。达喀尔港是西非经共体内陆经济体——马里、布基纳法索、几内亚——的主要门户。',
      pillar3Title: '油气财富与能源转型', pillar3Body: 'Greater Tortue Ahmeyim (GTA) 液化天然气和Sangomar油田的发现和开发创造了双收入油气经济。',
      pillar4Title: '人口红利', pillar4Body: '75%的人口在35岁以下，塞内加尔拥有年轻且快速城市化的劳动力。',
      pillar5Title: '西非经共体一体化与区域中心', pillar5Body: '作为西非经共体创始成员和泛非重要机构所在地，塞内加尔是区域政策中心。',
      pillar6Title: '制度与金融基础设施', pillar6Body: 'BRVM、BCEAO货币架构以及与非洲开发银行、世界银行的成熟发展融资伙伴关系提供了成熟的制度框架。',
      ecowasLabel: '西非经共体一体化框架',
      ecowasTitle: '西非经共体投资逻辑',
      ecowasBody1: '塞内加尔的投资论题因其在西非经共体（15个国家的经济集团，合计GDP约1.3万亿美元，消费者基础超过4.2亿人）中的位置而得到增强。',
      ecowasBody2: '进入塞内加尔的机构投资者获得对区域价值链、转运走廊和经济一体化动态的隐含敞口。',
      ecowasStat1Label: '合计GDP', ecowasStat1Value: '1.3万亿美元', ecowasStat1Sub: '西非经共体15国集团',
      ecowasStat2Label: '人口', ecowasStat2Value: '4.2亿', ecowasStat2Sub: '区域消费者基础',
      ecowasStat3Label: '贸易一体化', ecowasStat3Value: '约15%', ecowasStat3Sub: '区域内贸易份额（增长中）',
      ecowasStat4Label: '共同货币进展', ecowasStat4Value: 'ECO', ecowasStat4Sub: '西非统一货币议程',
      quote: '"油气财富、人口活力和西非经共体制度深度的交汇，将塞内加尔定位为结构性长期投资论题，而非新兴市场前沿风险。"',
      quoteSource: '塞内加尔资本情报——地缘政治投资框架，2025',
    },
    sectorsPage: {
      headerLabel: '战略分析', headerTitle: '优先投资行业',
      headerBody: '对塞内加尔和西非经共体最高确信度投资主题的结构化分析，包含资本市场背景、机构对齐和风险框架。',
      capitalMarketOpp: '资本市场机会', institutionalAlignment: '机构对齐',
      riskConsiderations: '风险考量',
      asianPartnerAngle: '亚洲合作角度', asianPartnerCountries: '中国 · 新加坡 · 香港',
      asianPartnerBody: '亚洲发展金融机构和主权关联资本工具对该行业表现出日益浓厚的兴趣，作为更广泛南南投资框架的一部分。',
      keyMetric: '关键指标',
      dealFlowTitle: '交易流情报',
      dealFlowBody: '活跃交易管道、条款清单结构和共同投资机会仅面向经验证的机构合作伙伴开放。',
      dealFlowBtn: '访问交易流门户',
    },
    rwaPage: {
      headerLabel: '数字资本形成',
      headerTitle: '实物资产与数字资本形成',
      headerBody: '西非基础设施、大宗商品、房地产和农业价值链代币化的分析框架——为机构参与而构建。',
      assetClassLabel: '资产类别', assetClassValue: 'RWA', assetClassDesc: '适用于西非市场的实物资产代币化框架',
      regStatusLabel: '监管状态', regStatusValue: '概念性', regStatusDesc: '所有监管参考均为分析性质，不构成法律指导',
      instScopeLabel: '机构范围', instScopeValue: 'BCEAO-BOAD', instScopeDesc: '跨UEMOA和西非经共体监管架构的主要机构对齐',
      strategicOpp: '战略机会', capitalMarketImpact: '资本市场影响',
      regConsiderations: '监管考量', instAlignment: '机构对齐',
      asianPartnerAngle: '🌏 亚洲合作角度',
      frameworkStatus: '框架状态',
      structuralAnalysis: '结构分析', regulatoryMapping: '监管映射',
      institutionalOutreach: '机构外联', dealStructuring: '交易结构化',
      stablecoinLabel: '数字结算',
      stablecoinTitle: '稳定币与跨境结算框架分析',
      stablecoinBody: '专门分析框架，涵盖稳定币汇款结构、西非经共体内贸易结算轨道、美元支撑与大宗商品支撑结算概念，以及BCEAO合规对齐。',
      stablecoinBtn: '阅读结算框架分析',
    },
    partnershipsPage: {
      headerLabel: '机构生态系统',
      headerTitle: '支持投资的机构架构',
      headerBody: '塞内加尔的可投资性建立在涵盖政府部委、多边开发银行和区域金融当局的成熟机构生态系统之上。',
      ministriesLabel: '部委与机构', ministriesTitle: '关键机构合作伙伴',
      coreMandates: '核心职责',
      dealStructuringLabel: '交易结构化',
      dealStructuringTitle: '塞内加尔可用的投资结构',
      dealStructuringBody: '从PPP特许经营到伊斯兰债券发行和混合融资，塞内加尔提供西非最成熟的投资结构化菜单之一。',
      suitableFor: '适用于',
      regionalLabel: '区域与大陆机构',
      platformAlignment: '平台对齐',
      stat1: '15+', stat1Label: '已映射的机构合作伙伴',
      stat2: '5', stat2Label: '活跃在塞内加尔的多边开发金融机构',
      stat3: 'UEMOA', stat3Label: '货币联盟框架',
      stat4: 'AfCFTA', stat4Label: '大陆自由贸易背景',
    },
    insightsPage: {
      headerLabel: '分析情报',
      headerTitle: '稳定币与跨境结算框架',
      headerBody: '对西非贸易、汇款和机构金融的数字结算架构的分析考察——为注重合规的机构参与而构建。',
      remittancesLabel: '年汇款额', remittancesValue: '27亿美元', remittancesDesc: '塞内加尔汇款流入——稳定币关键用例',
      frictionLabel: '结算摩擦成本', frictionValue: '7-9%', frictionDesc: '传统汇款走廊平均交易费',
      tradeLabel: '西非经共体贸易潜力', tradeValue: '3倍', tradeDesc: '无摩擦结算下区域内贸易增长潜力',
      institutionalNote: '机构说明',
      institutionalNoteBody: '本分析为概念性和分析性质。不构成投资建议、监管指导或对特定数字资产工具的认可。',
      alignmentFramework: '对齐框架',
      premiumTitle: '完整框架文件',
      premiumBody: '关于数字结算架构的完整分析文件，包括监管映射和机构结构化模型，可在高级研究门户中获取。',
      premiumBtn: '访问框架文件',
    },
    leadershipPage: {
      headerLabel: '机构背景',
      headerTitle: '领导力与治理背景',
      headerBody: '塑造塞内加尔和西非经共体投资政策、监管环境和资本形成框架的关键决策者分析概况。',
      institutionalContext: '机构背景',
      policyFocus: '政策重点领域',
      disclaimer: '领导力概况仅供信息和机构背景目的。所有描述均基于公开信息和分析评估。',
      advisorLabel: '战略顾问',
      carloSubtitle: '西非-亚洲资本桥梁',
      carloBio1: '二十多年来，Carlo Trotta一直在西非机构关系和亚洲资本市场的交汇处运营——在前沿市场准入决定超额收益的时代，这是一个稀缺且高需求的定位。',
      carloBio2: '他的顾问模式建立在三大支柱之上：在塞内加尔、科特迪瓦和西非经共体秘书处培育了20年的深厚政府关系；通过香港和新加坡家族办公室及机构基金的直接资本市场准入；以及涵盖PPP、合资、伊斯兰债券和混合融资的严格交易结构化能力。',
      carloQuote: '"非洲最高收益的机会并非隐藏——它们需要正确的机构架构才能进入。"',
      requestSession: '申请顾问咨询',
      yearsLabel: '在西非的年数', yearsSub: '顾问授权',
      ecowasLabel: '西非经共体', ecowasSub: '认证顾问',
      servicesLabel: '服务类别', servicesTitle: '顾问模式与能力',
      timelineLabel: '业绩记录', timelineTitle: '二十年交易历史',
      dossiersTitle: '投资者档案',
      dossiersBody: '关于关键决策者和政策轨迹分析的全面机构档案面向经验证的机构合作伙伴开放。',
      dossiersBtn: '访问投资者档案',
    },
    dealFlowPage: {
      headerLabel: '高级情报', headerTitle: '交易流情报',
      headerBody: '塞内加尔和西非经共体的机构投资机会活跃管道——为主权和机构资本部署提供结构化分析。',
      activeOpp: '活跃机会', activeOppDesc: '当前活跃管道中的交易',
      totalCapital: '总寻求资本', totalCapitalDesc: '管道中的总资本需求',
      sectorsCovered: '覆盖行业', sectorsCoveredDesc: '具有活跃交易流的战略行业',
      totalPipeline: '管道总量', totalPipelineDesc: '活跃情报管道中的交易',
      signInPrompt: '登录以访问完整管道，包括',
      accessPortal: '访问情报门户 →',
      verificationPending: '验证待处理',
      verificationPendingBody: '——您的机构访问正在审核中。部分交易需要验证状态。批准后将通知您。',
      accessTiers: '访问层级：', authenticated: '已认证', verifiedInstitutional: '已验证机构',
      fullAccess: '✓ 完全访问',
      filterPipeline: '筛选管道', allStages: '所有阶段',
      noDeals: '没有符合当前筛选条件的交易', clearFilters: '清除筛选',
      capital: '资本', targetReturn: '目标回报', timeline: '时间线',
      fullBrief: '完整投资简报', report: '报告',
      institutionalOnly: '仅机构', awaitingApproval: '等待管理员批准',
      premiumTitle: '高级研究报告',
      premiumBody: '获取每个活跃交易机会的PDF格式机构研究文档。',
      viewSampleReport: '查看示例报告',
    },
  },

  it: {
    nav: {
      home: 'Home', whySenegal: 'Perché il Senegal', sectors: 'Settori', rwa: 'RWA & Digitale',
      partnerships: 'Partnership', insights: 'Analisi', leadership: 'Leadership',
      login: 'Accedi', signIn: 'Accedi',
    },
    hero: {
      kicker: 'Intelligence d\'Investimento di Livello Sovrano',
      headline: 'La Frontiera della Formazione del Capitale in Africa Occidentale',
      subheadline: 'Intelligence strategica sulle opportunità d\'investimento in Senegal e ECOWAS — strutturata per partner istituzionali, fondi sovrani e capitale globale.',
      cta: 'Esplora le Opportunità', ctaSecondary: 'Richiedi Accesso Istituzionale',
      stat1Value: '$36Mrd+', stat1Label: 'Pipeline IDE',
      stat2Value: '15', stat2Label: 'Nazioni ECOWAS',
      stat3Value: '420M', stat3Label: 'Mercato Regionale',
      scroll: 'Scorri',
    },
    manifesto: {
      label: 'Manifesto Strategico',
      title: 'Dalle Risorse Naturali agli Asset Digitali: Strutturare la Prossima Fase della Formazione del Capitale in Africa Occidentale',
      body: 'Il Senegal si trova a un punto di svolta fondamentale. La convergenza di riserve di idrocarburi confermate, un posizionamento atlantico strategico, un dividendo demografico giovane e un\'infrastruttura digitale in rapida accelerazione crea un\'opportunità strutturale di portata generazionale. Questa piattaforma documenta, analizza e struttura i percorsi attraverso cui il capitale sovrano e istituzionale può interagire con le classi di asset emergenti dell\'Africa Occidentale.',
      quote: '"La trasformazione strutturale dei mercati dei capitali dell\'Africa Occidentale non è un evento futuro. È già in corso — e richiede framework istituzionali all\'altezza della sua ambizione."',
      readRwa: 'Leggi l\'Analisi RWA & Infrastruttura Digitale',
      stat1: '$36Mrd', stat1Label: 'Pipeline IDE Proiettato 2024–2030',
      stat2: '15', stat2Label: 'Economie Membri ECOWAS',
      stat3: '420M', stat3Label: 'Base di Consumatori Regionali',
      macroLabel: 'Indicatore Macro',
      macroBody: 'Crescita del PIL prevista all\'8–10% CAGR in seguito all\'avvio della produzione di idrocarburi (2024–2028)',
    },
    sectors: {
      label: 'Settori Strategici', title: 'Temi Prioritari di Allocazione del Capitale',
      subtitle: 'Analisi strutturata dei settori d\'investimento a più alta convinzione di Senegal ed ECOWAS per allocazione istituzionale.',
      fullAnalysis: 'Analisi Settoriale Completa',
      energyLabel: 'Energia & Gas', energyTitle: 'Idrocarburi & Transizione Rinnovabile',
      energySummary: 'Il GNL Greater Tortue Ahmeyim e la capacità solare emergente posizionano il Senegal come esportatore energetico a doppio binario e leader nella transizione.',
      energyTag: 'Alta Convinzione',
      portsLabel: 'Porti & Logistica', portsTitle: 'Infrastruttura della Porta Atlantica',
      portsSummary: 'L\'espansione del Porto di Dakar e i corridoi logistici regionali costituiscono il tessuto connettivo delle ambizioni commerciali intra-regionali dell\'ECOWAS.',
      portsTag: 'Strategico',
      realEstateLabel: 'Immobiliare', realEstateTitle: 'Sviluppo Urbano & Asset Turistici',
      realEstateSummary: 'La smart city di Diamniadio, il turismo costiero di Saly e gli sviluppi commerciali misti attraggono capitale immobiliare istituzionale diversificato.',
      realEstateTag: 'In Crescita',
      agricultureLabel: 'Agricoltura', agricultureTitle: 'Catena del Valore Agricola & Sicurezza Alimentare',
      agricultureSummary: 'I mandati di sicurezza alimentare dell\'ECOWAS e i programmi di produttività dei piccoli agricoltori creano punti di ingresso per la finanza strutturata e l\'investimento a impatto.',
      agricultureTag: 'Impatto',
      fintechLabel: 'Finanza Digitale', fintechTitle: 'Fintech & Infrastruttura Digitale',
      fintechSummary: 'Ecosistemi di moneta mobile allineati alla BCEAO, corridoi di pagamento digitale e framework emergenti per stablecoin definiscono la frontiera fintech.',
      fintechTag: 'Emergente',
      miningLabel: 'Minerario', miningTitle: 'Fosfati, Oro & Minerali Critici',
      miningSummary: 'Giacimenti di fosfato di livello mondiale e produzione aurifera, sempre più strutturati attraverso finanza mista e strumenti garantiti da materie prime.',
      miningTag: 'Strutturale',
    },
    rwa: {
      label: 'Formazione di Capitale Digitale',
      title: 'Asset del Mondo Reale & Infrastruttura Digitale',
      subtitle: 'Framework analitici per infrastrutture tokenizzate, strutture garantite da materie prime e rail di regolamento digitale in Africa Occidentale.',
      exploreBtn: 'Esplora il Framework',
    },
    whySenegalTeaser: {
      label: 'CONTESTO GEOPOLITICO',
      title: 'Perché Senegal ed ECOWAS Meritano Attenzione Istituzionale',
      body: 'La combinazione di stabilità politica, stato di diritto costituzionale, posizionamento geografico atlantico e ricchezza petrolifera emergente del Senegal crea un profilo di investimento sovrano senza pari nell\'Africa subsahariana. Il framework di integrazione ECOWAS estende questa logica a un blocco da 1.300 miliardi di dollari di PIL combinato.',
      cta: 'Leggi l\'Analisi Geopolitica Completa',
      stat1Label: 'Indice di Stabilità Politica', stat1Value: 'Tier 1', stat1Sub: 'Classifica Africa Occidentale',
      stat2Label: 'Outlook Credito Sovrano', stat2Value: 'B+/Stabile', stat2Sub: 'Valutazione internazionale',
      stat3Label: 'Costa Atlantica', stat3Value: '700km', stat3Sub: 'Accesso marittimo strategico',
      stat4Label: 'Popolazione Giovane', stat4Value: '75%', stat4Sub: 'Sotto i 35 anni',
    },
    institutionalCta: {
      label: 'Accesso Istituzionale',
      title: 'Accedi al Portale Intelligence Completo',
      body: 'Intelligence sul flusso di operazioni, modelli di strutturazione RWA, framework di regolamento digitale e ricerca premium — disponibili per partner istituzionali verificati.',
      btn: 'Richiedi Accesso Istituzionale',
    },
    auth: {
      lockedTitle: 'Accesso Istituzionale Richiesto',
      lockedBody: 'Questo contenuto è disponibile esclusivamente per partner istituzionali verificati. Accedi o richiedi credenziali per accedere all\'intelligence sul flusso di operazioni e ai report premium.',
      loginBtn: 'Accedi al Portale Intelligence',
    },
    login: {
      title: 'Portale Intelligence', subtitle: 'Accesso istituzionale ai dati d\'investimento sovrano dell\'Africa Occidentale',
      emailLabel: 'Email Istituzionale', passwordLabel: 'Password',
      emailPlaceholder: 'nome@istituzione.com', passwordPlaceholder: '••••••••',
      submitBtn: 'Accedi al Portale', forgotPassword: 'Credenziali dimenticate?',
      requestAccess: 'Richiedi accesso istituzionale',
      accessDisclaimer: 'L\'accesso è riservato a investitori istituzionali verificati, entità sovrane e organizzazioni di ricerca accreditate.',
    },
    footer: {
      tagline: 'Senegal Capital Intelligence — Ricerca d\'Investimento di Livello Sovrano',
      disclaimer: 'Questa piattaforma fornisce contenuti analitici e informativi per il pubblico istituzionale. Niente qui costituisce consulenza finanziaria, legale o d\'investimento.',
      copyright: '© 2025 Senegal Capital Intelligence. Tutti i diritti riservati.',
    },
    whySenegalPage: {
      headerLabel: 'Contesto Geopolitico',
      headerTitle: 'Perché Senegal ed ECOWAS Meritano Attenzione Istituzionale',
      headerBody: 'Un\'analisi strutturata dei fattori politici, geografici, demografici ed economici che costituiscono la tesi d\'investimento sovrano dell\'Africa Occidentale.',
      gdpLabel: 'Proiezione Crescita PIL', gdpValue: '8–10%', gdpDesc: 'CAGR 2024–2028 rampa idrocarburi',
      fdiLabel: 'Attrazione IDE', fdiValue: '$36Mrd+', fdiDesc: 'Stima pipeline a 10 anni',
      govLabel: 'Punteggio Governance', govValue: 'Tier 1', govDesc: 'Indice Mo Ibrahim — Africa Occidentale',
      creditLabel: 'Outlook Rating', creditValue: 'Stabile', creditDesc: 'Valutazione agenzie internazionali',
      pillarsLabel: 'Sei Pilastri d\'Investimento',
      pillar1Title: 'Stabilità Politica & Stato di Diritto',
      pillar1Body: 'Il Senegal ha mantenuto una governance democratica ininterrotta dall\'indipendenza nel 1960 — una distinzione unica in Africa Occidentale. Il trasferimento costituzionale del potere, una magistratura indipendente e processi elettorali trasparenti sostengono le valutazioni di affidabilità creditizia sovrana.',
      pillar2Title: 'Posizionamento Geografico Atlantico',
      pillar2Body: 'Il Senegal occupa il punto più occidentale dell\'Africa continentale, offrendo un accesso marittimo atlantico senza pari. Il Porto di Dakar è il principale gateway per le economie senza sbocco al mare dell\'ECOWAS.',
      pillar3Title: 'Ricchezza Petrolifera & Transizione Energetica',
      pillar3Body: 'La scoperta e lo sviluppo del GNL Greater Tortue Ahmeyim (GTA) e del giacimento petrolifero di Sangomar creano un\'economia a doppio reddito da idrocarburi.',
      pillar4Title: 'Dividendo Demografico',
      pillar4Body: 'Con il 75% della popolazione sotto i 35 anni, il Senegal possiede una forza lavoro giovane e in rapida urbanizzazione.',
      pillar5Title: 'Integrazione ECOWAS & Nexus Regionale',
      pillar5Body: 'Come membro fondatore dell\'ECOWAS e sede di istituzioni panafricane chiave, il Senegal funziona come nexus politico regionale.',
      pillar6Title: 'Infrastruttura Istituzionale & Finanziaria',
      pillar6Body: 'La BRVM, l\'architettura monetaria BCEAO e le partnership di finanza allo sviluppo consolidate con AfDB, Banca Mondiale e prestatori bilaterali forniscono un framework istituzionale maturo.',
      ecowasLabel: 'Framework di Integrazione ECOWAS',
      ecowasTitle: 'La Logica d\'Investimento ECOWAS',
      ecowasBody1: 'Il caso d\'investimento del Senegal è amplificato dalla sua posizione nell\'ECOWAS, un blocco economico di 15 nazioni con un PIL combinato di circa 1.300 miliardi di dollari e una base di consumatori di oltre 420 milioni di persone.',
      ecowasBody2: 'Gli investitori istituzionali che accedono al Senegal ottengono un\'esposizione implicita alle catene del valore regionali, ai corridoi di transito e alle dinamiche di integrazione economica.',
      ecowasStat1Label: 'PIL Combinato', ecowasStat1Value: '$1,3T', ecowasStat1Sub: 'Blocco ECOWAS 15 nazioni',
      ecowasStat2Label: 'Popolazione', ecowasStat2Value: '420M', ecowasStat2Sub: 'Base consumatori regionale',
      ecowasStat3Label: 'Integrazione Commerciale', ecowasStat3Value: '~15%', ecowasStat3Sub: 'Quota commercio intra-regionale (in crescita)',
      ecowasStat4Label: 'Progresso Valuta Comune', ecowasStat4Value: 'ECO', ecowasStat4Sub: 'Agenda valuta unica africana occidentale',
      quote: '"La convergenza di ricchezza petrolifera, dinamismo demografico e profondità istituzionale dell\'ECOWAS posiziona il Senegal non come rischio di mercato frontiera emergente — ma come tesi d\'investimento strutturale di lunga durata."',
      quoteSource: 'Senegal Capital Intelligence — Framework d\'Investimento Geopolitico, 2025',
    },
    sectorsPage: {
      headerLabel: 'Analisi Strategica', headerTitle: 'Settori d\'Investimento Prioritari',
      headerBody: 'Analisi strutturata dei temi d\'investimento a più alta convinzione di Senegal ed ECOWAS, con contesto dei mercati dei capitali, allineamento istituzionale e framework di rischio.',
      capitalMarketOpp: 'Opportunità di Mercato dei Capitali', institutionalAlignment: 'Allineamento Istituzionale',
      riskConsiderations: 'Considerazioni di Rischio',
      asianPartnerAngle: 'Angolo Partnership Asiatico', asianPartnerCountries: 'Cina · Singapore · Hong Kong',
      asianPartnerBody: 'Le istituzioni finanziarie di sviluppo asiatiche e i veicoli di capitale sovrano hanno dimostrato un interesse crescente in questo settore come parte di più ampi framework d\'investimento Sud-Sud.',
      keyMetric: 'Metrica Chiave',
      dealFlowTitle: 'Intelligence sul Flusso di Operazioni',
      dealFlowBody: 'Pipeline attivo di operazioni, strutture di term sheet e opportunità di co-investimento sono disponibili esclusivamente per partner istituzionali verificati.',
      dealFlowBtn: 'Accedi al Portale Operazioni',
    },
    rwaPage: {
      headerLabel: 'Formazione di Capitale Digitale',
      headerTitle: 'Asset del Mondo Reale & Formazione di Capitale Digitale',
      headerBody: 'Framework analitici per la tokenizzazione di infrastrutture, materie prime, immobili e catene del valore agricole dell\'Africa Occidentale — strutturati per l\'engagement istituzionale.',
      assetClassLabel: 'Classe di Asset', assetClassValue: 'RWA', assetClassDesc: 'Framework di tokenizzazione di asset reali applicabili al contesto del mercato dell\'Africa Occidentale',
      regStatusLabel: 'Status Regolamentare', regStatusValue: 'Concettuale', regStatusDesc: 'Tutti i riferimenti normativi sono analitici e non costituiscono guida legale',
      instScopeLabel: 'Ambito Istituzionale', instScopeValue: 'BCEAO–BOAD', instScopeDesc: 'Allineamento istituzionale primario attraverso l\'architettura normativa UEMOA ed ECOWAS',
      strategicOpp: 'Opportunità Strategica', capitalMarketImpact: 'Impatto sui Mercati dei Capitali',
      regConsiderations: 'Considerazioni Normative', instAlignment: 'Allineamento Istituzionale',
      asianPartnerAngle: '🌏 Angolo Partnership Asiatico',
      frameworkStatus: 'Status del Framework',
      structuralAnalysis: 'Analisi Strutturale', regulatoryMapping: 'Mappatura Normativa',
      institutionalOutreach: 'Outreach Istituzionale', dealStructuring: 'Strutturazione Operazioni',
      stablecoinLabel: 'Regolamento Digitale',
      stablecoinTitle: 'Analisi del Framework Stablecoin & Regolamento Transfrontaliero',
      stablecoinBody: 'Un framework analitico dedicato che copre strutture di rimesse in stablecoin, rail di regolamento commerciale intra-ECOWAS, concetti di regolamento garantiti da USD vs materie prime e allineamento di conformità BCEAO.',
      stablecoinBtn: 'Leggi l\'Analisi del Framework di Regolamento',
    },
    partnershipsPage: {
      headerLabel: 'Ecosistema Istituzionale',
      headerTitle: 'Architettura Istituzionale a Supporto degli Investimenti',
      headerBody: 'L\'investibilità del Senegal è sostenuta da un sofisticato ecosistema istituzionale che copre ministeri governativi, banche multilaterali di sviluppo e autorità finanziarie regionali.',
      ministriesLabel: 'Ministeri & Istituzioni', ministriesTitle: 'Partner Istituzionali Chiave',
      coreMandates: 'Mandati Principali',
      dealStructuringLabel: 'Strutturazione Operazioni',
      dealStructuringTitle: 'Strutture d\'Investimento Disponibili in Senegal',
      dealStructuringBody: 'Dalle concessioni PPP all\'emissione di Sukuk e alla finanza mista, il Senegal offre uno dei menù di strutturazione degli investimenti più sofisticati dell\'Africa Occidentale.',
      suitableFor: 'Adatto per',
      regionalLabel: 'Organismi Regionali & Continentali',
      platformAlignment: 'Allineamento Piattaforma',
      stat1: '15+', stat1Label: 'Partner Istituzionali Mappati',
      stat2: '5', stat2Label: 'IFD Multilaterali Attive in Senegal',
      stat3: 'UEMOA', stat3Label: 'Framework Unione Monetaria',
      stat4: 'AfCFTA', stat4Label: 'Contesto Libero Scambio Continentale',
    },
    insightsPage: {
      headerLabel: 'Intelligence Analitica',
      headerTitle: 'Framework Stablecoin & Regolamento Transfrontaliero',
      headerBody: 'Esame analitico delle architetture di regolamento digitale per il commercio, le rimesse e la finanza istituzionale dell\'Africa Occidentale — strutturato per l\'engagement istituzionale attento alla conformità.',
      remittancesLabel: 'Rimesse Annuali', remittancesValue: '$2,7Mrd', remittancesDesc: 'Flussi di rimesse del Senegal — caso d\'uso chiave delle stablecoin',
      frictionLabel: 'Costo di Frizione nel Regolamento', frictionValue: '7–9%', frictionDesc: 'Commissione media di transazione — corridoi di rimessa tradizionali',
      tradeLabel: 'Potenziale Commerciale ECOWAS', tradeValue: '3×', tradeDesc: 'Potenziale stimato di crescita del commercio intra-regionale con regolamento senza frizioni',
      institutionalNote: 'Nota Istituzionale',
      institutionalNoteBody: 'Questa analisi è di natura concettuale e analitica. Non costituisce consulenza d\'investimento, guida normativa o approvazione di strumenti specifici di asset digitali.',
      alignmentFramework: 'Framework di Allineamento',
      premiumTitle: 'Documenti Completi del Framework',
      premiumBody: 'Documenti analitici completi sull\'architettura di regolamento digitale, inclusa la mappatura normativa e i modelli di strutturazione istituzionale, sono disponibili nel portale di ricerca premium.',
      premiumBtn: 'Accedi ai Documenti del Framework',
    },
    leadershipPage: {
      headerLabel: 'Contesto Istituzionale',
      headerTitle: 'Contesto di Leadership & Governance',
      headerBody: 'Profili analitici dei decisori chiave che plasmano la politica d\'investimento, l\'ambiente normativo e il framework di formazione del capitale del Senegal e dell\'ECOWAS.',
      institutionalContext: 'Contesto Istituzionale',
      policyFocus: 'Aree di Politica',
      disclaimer: 'I profili di leadership sono forniti esclusivamente a scopo informativo e di contesto istituzionale. Tutte le descrizioni si basano su informazioni pubblicamente disponibili e valutazione analitica.',
      advisorLabel: 'Consulente Strategico',
      carloSubtitle: 'Ponte Capitale Africa Occidentale–Asia',
      carloBio1: 'Da oltre due decenni, Carlo Trotta opera all\'intersezione tra le relazioni istituzionali dell\'Africa Occidentale e i mercati dei capitali asiatici — una posizione rara e molto richiesta in un\'era in cui l\'accesso ai mercati di frontiera determina l\'alpha.',
      carloBio2: 'Il suo modello di consulenza si basa su tre pilastri: relazioni governative profonde coltivate in 20 anni in Senegal, Costa d\'Avorio e il segretariato ECOWAS; accesso diretto ai mercati dei capitali attraverso family office e fondi istituzionali di Hong Kong e Singapore; e una rigorosa capacità di strutturazione di operazioni che copre PPP, JV, Sukuk e finanza mista.',
      carloQuote: '"Le opportunità più redditizie in Africa non sono nascoste — sono inaccessibili senza la giusta architettura istituzionale."',
      requestSession: 'Richiedi una Sessione di Consulenza',
      yearsLabel: 'Anni in Africa Occidentale', yearsSub: 'Mandati di Consulenza',
      ecowasLabel: 'ECOWAS', ecowasSub: 'Consulente Certificato',
      servicesLabel: 'Categorie di Servizio', servicesTitle: 'Modello di Consulenza & Capacità',
      timelineLabel: 'Track Record', timelineTitle: 'Due Decenni di Storia delle Operazioni',
      dossiersTitle: 'Dossier Investitori',
      dossiersBody: 'Dossier istituzionali completi sui decisori chiave e analisi della traiettoria politica sono disponibili per partner istituzionali verificati.',
      dossiersBtn: 'Accedi ai Dossier Investitori',
    },
    dealFlowPage: {
      headerLabel: 'Intelligence Premium', headerTitle: 'Intelligence sul Flusso di Operazioni',
      headerBody: 'Pipeline attivo di opportunità d\'investimento istituzionale in Senegal ed ECOWAS — analisi strutturate per il deployment di capitale sovrano e istituzionale.',
      activeOpp: 'Opportunità Attive', activeOppDesc: 'Operazioni attualmente nel pipeline attivo',
      totalCapital: 'Capitale Totale Cercato', totalCapitalDesc: 'Requisito di capitale aggregato nel pipeline',
      sectorsCovered: 'Settori Coperti', sectorsCoveredDesc: 'Settori strategici con flusso di operazioni attivo',
      totalPipeline: 'Pipeline Totale', totalPipelineDesc: 'Operazioni nel pipeline di intelligence attivo',
      signInPrompt: 'Accedi per vedere il pipeline completo inclusi',
      accessPortal: 'Accedi al Portale Intelligence →',
      verificationPending: 'Verifica in Corso',
      verificationPendingBody: '— Il tuo accesso istituzionale è in fase di revisione. Alcune operazioni richiedono lo stato verificato. Sarai notificato quando approvato.',
      accessTiers: 'Livelli di Accesso:', authenticated: 'Autenticato', verifiedInstitutional: 'Istituzionale Verificato',
      fullAccess: '✓ Accesso Completo',
      filterPipeline: 'Filtra Pipeline', allStages: 'Tutte le Fasi',
      noDeals: 'Nessuna operazione corrisponde ai filtri attuali', clearFilters: 'Cancella filtri',
      capital: 'Capitale', targetReturn: 'Rendimento Target', timeline: 'Timeline',
      fullBrief: 'Brief d\'Investimento Completo', report: 'Report',
      institutionalOnly: 'Solo Istituzionale', awaitingApproval: 'In Attesa di Approvazione Admin',
      premiumTitle: 'Report di Ricerca Premium',
      premiumBody: 'Accedi a documenti di ricerca istituzionale in formato PDF per ogni opportunità di operazione attiva.',
      viewSampleReport: 'Vedi Report di Esempio',
    },
  },
};

export default translations;
