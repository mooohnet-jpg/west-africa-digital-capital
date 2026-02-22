export type Language = 'en' | 'fr' | 'zh';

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
    // Sector page data
    energyBody: string; energyOpp: string; energyRisk: string; energyAlign: string; energyStat: string; energyStatLabel: string;
    logisticsBody: string; logisticsOpp: string; logisticsRisk: string; logisticsAlign: string; logisticsStat: string; logisticsStatLabel: string;
    realestateBody: string; realestateOpp: string; realestateRisk: string; realestateAlign: string; realestateStat: string; realestateStatLabel: string;
    agricultureBody: string; agricultureOpp: string; agricultureRisk: string; agricultureAlign: string; agricultureStat: string; agricultureStatLabel: string;
    fintechBody: string; fintechOpp: string; fintechRisk: string; fintechAlign: string; fintechStat: string; fintechStatLabel: string;
    miningBody: string; miningOpp: string; miningRisk: string; miningAlign: string; miningStat: string; miningStatLabel: string;
  };
  // RWA page
  rwaPage: {
    headerLabel: string; headerTitle: string; headerBody: string;
    assetClassLabel: string; assetClassValue: string; assetClassDesc: string;
    regStatusLabel: string; regStatusValue: string; regStatusDesc: string;
    instScopeLabel: string; instScopeValue: string; instScopeDesc: string;
    strategicOpp: string; capitalMarketImpact: string; regConsiderations: string;
    instAlignment: string; asianPartnerAngle: string;
    frameworkStatus: string; structuralAnalysis: string; regulatoryMapping: string;
    institutionalOutreach: string; dealStructuring: string;
    stablecoinLabel: string; stablecoinTitle: string; stablecoinBody: string; stablecoinBtn: string;
    // subsection data
    infraLabel: string; infraTitle: string; infraOpp: string; infraCapital: string; infraReg: string; infraInst: string; infraAsian: string; infraStat1V: string; infraStat1L: string; infraStat2V: string; infraStat2L: string;
    miningLabel: string; miningTitle: string; miningOpp: string; miningCapital: string; miningReg: string; miningInst: string; miningAsian: string; miningStat1V: string; miningStat1L: string; miningStat2V: string; miningStat2L: string;
    realestateLabel: string; realestateTitle: string; realestateOpp: string; realestateCapital: string; realestateReg: string; realestateInst: string; realestateAsian: string; realestateStat1V: string; realestateStat1L: string; realestateStat2V: string; realestateStat2L: string;
    agriLabel: string; agriTitle: string; agriOpp: string; agriCapital: string; agriReg: string; agriInst: string; agriAsian: string; agriStat1V: string; agriStat1L: string; agriStat2V: string; agriStat2L: string;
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
    headerLabel: string; headerTitle: string; headerBody: string;
    remittancesLabel: string; remittancesValue: string; remittancesDesc: string;
    frictionLabel: string; frictionValue: string; frictionDesc: string;
    tradeLabel: string; tradeValue: string; tradeDesc: string;
    institutionalNote: string; institutionalNoteBody: string; alignmentFramework: string;
    premiumTitle: string; premiumBody: string; premiumBtn: string;
    // stablecoin sections
    sec1Title: string; sec1Body: string; sec1Callout: string;
    sec2Title: string; sec2Body: string; sec2Callout: string;
    sec3Title: string; sec3Body: string; sec3Callout: string;
    sec4Title: string; sec4Body: string; sec4Callout: string;
    sec5Title: string; sec5Body: string; sec5Callout: string;
    // alignment items
    align1: string; align2: string; align3: string; align4: string;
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
      energyBody: 'The Greater Tortue Ahmeyim LNG project, developed with BP and Kosmos Energy, represents Senegal\'s entry into the global liquefied natural gas market. Simultaneously, the country\'s solar irradiance potential and regional power deficit position renewable energy as a parallel and complementary investment vector. SENELEC\'s grid expansion and rural electrification mandates create structured PPP frameworks for institutional capital.',
      energyOpp: 'Gas-to-power monetization, LNG export infrastructure, utility-scale solar, grid modernization bonds',
      energyRisk: 'Production ramp timelines, commodity price exposure, grid integration complexity',
      energyAlign: 'Ministry of Energy, BOAD, AfDB, OMVG framework',
      energyStat: '$15B+', energyStatLabel: 'Estimated LNG Project Capital Value',
      logisticsBody: 'Port de Dakar\'s deep-water capacity and its strategic position as West Africa\'s premier Atlantic gateway underpin the region\'s logistics infrastructure thesis. The Dakar-Bamako corridor, Trans-Saharan connectivity ambitions, and dry port development represent a multi-decade infrastructure buildout with sovereign backing and ECOWAS trade mandate alignment.',
      logisticsOpp: 'Port concessions, logistics park development, cold chain infrastructure, corridor road bonds',
      logisticsRisk: 'Cross-border regulatory coordination, landlocked dependency on Malian transit volumes',
      logisticsAlign: 'Port Autonome de Dakar, ECOWAS Trade Facilitation Framework, BOAD',
      logisticsStat: '420M', logisticsStatLabel: 'ECOWAS Regional Consumer Base Served',
      realestateBody: 'The Diamniadio smart city project, positioned 30km from central Dakar, constitutes a sovereign-sponsored urban development initiative that integrates institutional real estate, technology infrastructure, and planned community frameworks. Saly and the Petite Côte remain West Africa\'s primary sun-and-sea leisure investment destination, with growing interest from Middle Eastern, European, and Chinese hospitality groups.',
      realestateOpp: 'Commercial office development, hospitality assets, REIT-eligible residential structures, industrial parks',
      realestateRisk: 'Development timeline risk, title registration complexity, FX liquidity in property exits',
      realestateAlign: 'Ministère de l\'Urbanisme, APIX (Investment Promotion Agency)',
      realestateStat: '8%', realestateStatLabel: 'Prime Commercial Yield — Dakar CBD',
      agricultureBody: 'ECOWAS food security frameworks and Senegal\'s PRACAS agricultural development plan create structured entry points for impact-aligned institutional capital. Key value chains include groundnut processing, horticulture export (mangoes, green beans), aquaculture, and cotton textile integration. Smallholder productivity enhancement through structured warehouse receipt financing and agricultural value chain bonds are nascent but growing instruments.',
      agricultureOpp: 'Agri-processing facility investment, warehouse receipt structures, irrigation infrastructure, export logistics',
      agricultureRisk: 'Climate vulnerability, smallholder fragmentation, commodity price cycles',
      agricultureAlign: 'Ministère de l\'Agriculture, BOAD, West Africa Agricultural Investment Platform',
      agricultureStat: '30%', agricultureStatLabel: 'GDP Contribution from Agriculture Sector',
      fintechBody: 'West Africa\'s mobile money penetration, led by Orange Money, Wave, and MTN Mobile Money, establishes a digital financial infrastructure that is foundational for broader financial services development. BCEAO\'s digital currency research, regional payment interoperability mandates, and growing institutional interest in ECOWAS-aligned fintech frameworks create a structured innovation environment.',
      fintechOpp: 'Digital payment rails, microinsurance platforms, SME lending infrastructure, regulatory sandbox participation',
      fintechRisk: 'Regulatory alignment across UEMOA zone, AML/KYC compliance at scale, infrastructure reliability',
      fintechAlign: 'BCEAO, UEMOA Fintech Framework, AfDB Digital Infrastructure Initiative',
      fintechStat: '45%', fintechStatLabel: 'Mobile Money Penetration — Senegal',
      miningBody: 'Senegal\'s phosphate deposits at Matam and Thiès represent world-class assets in a critical global fertilizer supply chain context. Gold production through mining operations in eastern Senegal, and emerging interest in graphite, lithium-adjacent minerals, and manganese, creates a diversified critical minerals thesis with increasing structured finance and commodity-backed instrument applicability.',
      miningOpp: 'Royalty financing, streaming structures, critical mineral offtake agreements, processing facility development',
      miningRisk: 'Environmental permitting complexity, artisanal mining conflicts, global commodity cycle exposure',
      miningAlign: 'Ministère des Mines, Code Minier 2016, West Africa Geological Survey',
      miningStat: '2.8M', miningStatLabel: 'Tonnes Annual Phosphate Production Capacity',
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
      infraLabel: 'A — Infrastructure Tokenization', infraTitle: 'Energy, Ports & Logistics Corridor Tokenization',
      infraOpp: 'The tokenization of large-scale infrastructure assets — gas-to-power projects, deepwater port concessions, and regional logistics corridors — presents a structurally distinct pathway to broaden the investor base for assets that have historically been accessible only to development finance institutions and large sovereign funds.',
      infraCapital: 'Fractional participation enables pension funds, family offices, and institutional investors in Asia and the Gulf to access long-duration infrastructure returns with liquidity optionality. Secondary market development for tokenized infrastructure bonds is an emerging but high-potential capital market innovation.',
      infraReg: 'Regulatory frameworks for tokenized securities remain at an early stage across UEMOA jurisdiction. Conceptual alignment with BCEAO digital asset consultation frameworks and the OHADA commercial law modernization agenda will be necessary. Sandbox mechanisms are being explored.',
      infraInst: 'BCEAO digital payment research, Ministère des Infrastructures, BOAD infrastructure bond programs, and the West Africa Infrastructure Development Fund provide the institutional architecture for structured engagement.',
      infraAsian: 'Hong Kong SFC tokenization frameworks and Singapore MAS Project Guardian provide regulatory precedents. Chinese infrastructure finance institutions (AIIB, Exim Bank) and Singaporean family office capital have expressed analytical interest in West African infrastructure tokenized structures.',
      infraStat1V: '$4.2B', infraStat1L: 'GTA LNG Capex', infraStat2V: '700km', infraStat2L: 'Atlantic Coastline Asset Base',
      miningLabel: 'B — Mining & Commodity-Backed Structures', miningTitle: 'Tokenized Gold Output & Structured Offtake Financing',
      miningOpp: 'Senegal\'s gold production capacity and ECOWAS\'s broader critical mineral endowment create a basis for commodity-backed digital instruments. Tokenized gold output certificates, structured offtake financing with embedded digital settlement, and blended finance integration with multilateral guarantee facilities represent a convergence of traditional commodity finance and digital capital markets architecture.',
      miningCapital: 'Commodity-backed digital tokens provide transparent, auditable asset backing for structured notes that can attract impact-aligned capital and diversified institutional allocation. Yield enhancement through royalty streaming and offtake prepayment structures improves risk-adjusted returns relative to plain-vanilla debt.',
      miningReg: 'Commodity-backed token structures must navigate BCEAO foreign exchange regulations, UEMOA cross-border capital flow rules, and LBMA or equivalent commodity certification standards. Legal opinion and regulatory no-action frameworks are prerequisites.',
      miningInst: 'Ministère des Mines, Code Minier framework, BOAD blended finance guarantees, and multilateral development bank co-financing facilities (AfDB, World Bank IFC) provide the institutional support architecture.',
      miningAsian: 'Singapore-based commodity trading firms, Hong Kong-listed gold streaming entities, and Chinese state-linked mining investment vehicles are among the potential co-investors in structured commodity-backed West African asset programs.',
      miningStat1V: '2.8M T', miningStat1L: 'Annual Phosphate Capacity', miningStat2V: '18T', miningStat2L: 'Annual Gold Production',
      realestateLabel: 'C — Real Estate & Tourism Tokenization', realestateTitle: 'Mixed-Use Development & Eco-Resort Fractional Models',
      realestateOpp: 'The Petite Côte tourism corridor, Saly resort zone, and Diamniadio urban development area present institutional-grade real estate assets amenable to fractional ownership structures enabled by distributed ledger technology.',
      realestateCapital: 'Fractional real estate ownership lowers minimum investment thresholds, enabling broader participation from retail and family office capital alongside institutional anchors.',
      realestateReg: 'Senegalese property law and land title registration frameworks (Plan Foncier Rural) are evolving. Tokenized real estate requires clear legal mapping of on-chain ownership to civil law title rights.',
      realestateInst: 'APIX, Ministère de l\'Urbanisme, Caisse des Dépôts et Consignations (CDC) Sénégal, and institutional developers active in Diamniadio provide the investment facilitation ecosystem.',
      realestateAsian: 'Chinese hospitality groups (BTG Hotels, Jinjiang), Singaporean real estate investment managers, and Hong Kong-based family offices with African exposure are active observers of Senegalese premium real estate development.',
      realestateStat1V: '8%', realestateStat1L: 'Prime Yield — Dakar CBD', realestateStat2V: '850km²', realestateStat2L: 'Petite Côte Development Zone',
      agriLabel: 'D — Agricultural Value Chain Digitalization', agriTitle: 'Digital Finance Integration Across Agri Value Chains',
      agriOpp: 'The digitalization of Senegal\'s agricultural value chains — from smallholder production data through to export logistics and commodity price discovery — creates the infrastructure backbone for structured agricultural finance.',
      agriCapital: 'Digital agricultural finance infrastructure reduces information asymmetry, lowers transaction costs, and enables institutional capital to flow into agricultural lending at scale through intermediated structures.',
      agriReg: 'BCEAO mobile money frameworks, UEMOA agricultural finance regulations, and national commodity exchange development policies provide the conceptual regulatory environment.',
      agriInst: 'Ministère de l\'Agriculture (PRACAS II), BOAD agricultural guarantee facilities, Agence de Régulation des Marchés (ARM), and FAO/IFAD co-investment programs.',
      agriAsian: 'Chinese agribusiness state enterprises, Singapore\'s Olam International, and Japanese trading houses (sogo shosha) active in West African food systems are the primary Asian partnership vector.',
      agriStat1V: '30%', agriStat1L: 'GDP Contribution — Agriculture', agriStat2V: '60%+', agriStat2L: 'Employed Population in Agri-sector',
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
      sec1Title: 'Stablecoins for Remittances',
      sec1Body: 'West Africa receives approximately $25 billion in remittances annually, with Senegal accounting for an estimated $2.7 billion. Traditional remittance corridors are characterized by high transaction costs (average 7–9% fee across key corridors) and multi-day settlement times. Stablecoin-mediated remittance rails — operating on compliant, regulated blockchain infrastructure — present a structurally superior alternative: near-instant settlement, sub-1% transaction costs at scale, and full transparency for compliance monitoring.',
      sec1Callout: 'The institutional case rests not on technology novelty but on measurable welfare improvement and margin compression opportunity in a high-volume, high-frequency payment flow.',
      sec2Title: 'Intra-ECOWAS Trade Settlement Rails',
      sec2Body: 'Intra-regional trade within ECOWAS represents approximately 15% of total trade volume — well below potential given geographic proximity and integration mandates. A significant portion of this shortfall is attributable to settlement friction: correspondent banking delays, FX conversion costs across multiple currencies (CFA franc, Ghanaian cedi, Nigerian naira, Gambian dalasi), and limited cross-border payment infrastructure. Digital settlement rails — whether stablecoin-based or CBDC-mediated — offer a structural solution to settlement friction.',
      sec2Callout: 'BCEAO\'s digital currency research and the ECOWAS payment system integration agenda provide the institutional framework within which digital settlement innovation is expected to occur.',
      sec3Title: 'USD-Backed vs Commodity-Backed Settlement Concepts',
      sec3Body: 'Two conceptual models for ECOWAS-aligned digital settlement instruments merit analytical consideration. USD-backed stablecoins (Tether/USDT, Circle/USDC) provide settlement certainty and liquidity depth but introduce dependency on USD monetary policy and US financial system access. Commodity-backed settlement instruments — theoretically collateralized by West African gold, phosphate, or energy assets — present a regional sovereignty logic but face significant practical challenges: valuation mechanisms, custody infrastructure, and liquidity provision at scale.',
      sec3Callout: 'The practical near-term pathway is likely a hybrid architecture: USD-backed instruments for international trade settlement, with commodity-backed structures as a longer-term, sovereignty-focused innovation track.',
      sec4Title: 'Compliance Alignment & Regional Banking Frameworks',
      sec4Body: 'Any digital settlement framework operating within ECOWAS jurisdictions must align with BCEAO EME (Electronic Money Issuer) regulations, GIABA (Inter-Governmental Action Group Against Money Laundering) AML standards, and national financial intelligence unit frameworks. Institutional-grade compliance architecture — including KYC/KYB, transaction monitoring, and sanctions screening — is a non-negotiable prerequisite for regulated deployment.',
      sec4Callout: 'The compliance architecture for digital settlement is as much a competitive advantage as the settlement technology itself — institutions that invest early in regulatory alignment will capture disproportionate market positioning.',
      sec5Title: 'Institutional-Grade Custody & Transparency Models',
      sec5Body: 'For sovereign entities, central banks, and institutional investors to engage with digital settlement infrastructure, institutional-grade custody solutions — cold storage, multi-signature authorization, independent audit, and proof-of-reserve mechanisms — are essential trust infrastructure. Leading custodians operating in compliant digital asset frameworks provide the archetype for West Africa-relevant custody models.',
      sec5Callout: 'Custody transparency, real-time proof-of-reserve reporting, and institutional-grade insurance coverage are the foundations of sovereign confidence in digital settlement infrastructure.',
      align1: 'BCEAO Digital Currency Research', align2: 'ECOWAS Payment Interoperability', align3: 'GIABA AML Standards', align4: 'UEMOA Financial Inclusion',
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
      energyBody: 'Le projet GNL Greater Tortue Ahmeyim, développé avec BP et Kosmos Energy, représente l\'entrée du Sénégal sur le marché mondial du gaz naturel liquéfié. Parallèlement, le potentiel d\'irradiance solaire du pays et le déficit énergétique régional positionnent les énergies renouvelables comme un vecteur d\'investissement complémentaire. L\'expansion du réseau de la SENELEC et les mandats d\'électrification rurale créent des cadres PPP structurés pour le capital institutionnel.',
      energyOpp: 'Monétisation gaz-vers-électricité, infrastructure d\'exportation GNL, solaire à grande échelle, obligations de modernisation du réseau',
      energyRisk: 'Délais de montée en production, exposition aux prix des matières premières, complexité d\'intégration au réseau',
      energyAlign: 'Ministère de l\'Énergie, BOAD, BAD, cadre OMVG',
      energyStat: '15Md$+', energyStatLabel: 'Valeur Estimée du Capital du Projet GNL',
      logisticsBody: 'La capacité en eau profonde du Port de Dakar et sa position stratégique en tant que première porte d\'entrée atlantique de l\'Afrique de l\'Ouest soutiennent la thèse d\'infrastructure logistique de la région. Le corridor Dakar-Bamako, les ambitions de connectivité transsaharienne et le développement de ports secs représentent un programme d\'infrastructure sur plusieurs décennies avec soutien souverain.',
      logisticsOpp: 'Concessions portuaires, développement de parcs logistiques, infrastructure de chaîne du froid, obligations routières de corridor',
      logisticsRisk: 'Coordination réglementaire transfrontalière, dépendance aux volumes de transit maliens',
      logisticsAlign: 'Port Autonome de Dakar, Cadre de Facilitation du Commerce CEDEAO, BOAD',
      logisticsStat: '420M', logisticsStatLabel: 'Base de Consommateurs Régionale CEDEAO Desservie',
      realestateBody: 'Le projet de ville intelligente de Diamniadio, situé à 30 km du centre de Dakar, constitue une initiative de développement urbain parrainée par l\'État intégrant immobilier institutionnel, infrastructure technologique et cadres communautaires planifiés. Saly et la Petite Côte restent la première destination d\'investissement de loisirs balnéaires d\'Afrique de l\'Ouest.',
      realestateOpp: 'Développement de bureaux commerciaux, actifs hôteliers, structures résidentielles éligibles aux REIT, parcs industriels',
      realestateRisk: 'Risque de délai de développement, complexité d\'enregistrement des titres, liquidité FX dans les sorties immobilières',
      realestateAlign: 'Ministère de l\'Urbanisme, APIX (Agence de Promotion des Investissements)',
      realestateStat: '8%', realestateStatLabel: 'Rendement Commercial Prime — CBD Dakar',
      agricultureBody: 'Les cadres de sécurité alimentaire de la CEDEAO et le plan de développement agricole PRACAS du Sénégal créent des points d\'entrée structurés pour le capital institutionnel aligné sur l\'impact. Les chaînes de valeur clés comprennent la transformation de l\'arachide, l\'horticulture d\'exportation, l\'aquaculture et l\'intégration textile du coton.',
      agricultureOpp: 'Investissement en installations agro-industrielles, structures de récépissés d\'entrepôt, infrastructure d\'irrigation, logistique d\'exportation',
      agricultureRisk: 'Vulnérabilité climatique, fragmentation des petits exploitants, cycles des prix des matières premières',
      agricultureAlign: 'Ministère de l\'Agriculture, BOAD, Plateforme d\'Investissement Agricole d\'Afrique de l\'Ouest',
      agricultureStat: '30%', agricultureStatLabel: 'Contribution au PIB du Secteur Agricole',
      fintechBody: 'La pénétration du mobile money en Afrique de l\'Ouest, menée par Orange Money, Wave et MTN Mobile Money, établit une infrastructure financière numérique fondamentale pour le développement plus large des services financiers. La recherche sur les monnaies numériques de la BCEAO et les mandats d\'interopérabilité des paiements régionaux créent un environnement d\'innovation structuré.',
      fintechOpp: 'Rails de paiement numérique, plateformes de micro-assurance, infrastructure de prêt aux PME, participation aux bacs à sable réglementaires',
      fintechRisk: 'Alignement réglementaire dans la zone UEMOA, conformité LBC/KYC à grande échelle, fiabilité de l\'infrastructure',
      fintechAlign: 'BCEAO, Cadre Fintech UEMOA, Initiative d\'Infrastructure Numérique BAD',
      fintechStat: '45%', fintechStatLabel: 'Pénétration du Mobile Money — Sénégal',
      miningBody: 'Les gisements de phosphate du Sénégal à Matam et Thiès représentent des actifs de classe mondiale dans le contexte critique de la chaîne d\'approvisionnement mondiale en engrais. La production d\'or dans l\'est du Sénégal et l\'intérêt émergent pour le graphite, les minéraux adjacents au lithium et le manganèse créent une thèse diversifiée de minéraux critiques.',
      miningOpp: 'Financement de redevances, structures de streaming, accords d\'offtake de minéraux critiques, développement d\'installations de transformation',
      miningRisk: 'Complexité des permis environnementaux, conflits miniers artisanaux, exposition aux cycles mondiaux des matières premières',
      miningAlign: 'Ministère des Mines, Code Minier 2016, Étude Géologique d\'Afrique de l\'Ouest',
      miningStat: '2,8M', miningStatLabel: 'Tonnes de Capacité Annuelle de Production de Phosphate',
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
      infraLabel: 'A — Tokenisation d\'Infrastructure', infraTitle: 'Tokenisation des Corridors Énergie, Ports & Logistique',
      infraOpp: 'La tokenisation d\'actifs d\'infrastructure à grande échelle — projets de conversion gaz-électricité, concessions portuaires en eau profonde et corridors logistiques régionaux — ouvre une voie structurellement distincte pour élargir la base d\'investisseurs pour des actifs historiquement accessibles uniquement aux institutions de financement du développement et aux grands fonds souverains.',
      infraCapital: 'La participation fractionnée permet aux fonds de pension, family offices et investisseurs institutionnels d\'Asie et du Golfe d\'accéder à des rendements d\'infrastructure de longue durée avec une optionalité de liquidité. Le développement de marchés secondaires pour les obligations d\'infrastructure tokenisées est une innovation émergente mais à fort potentiel.',
      infraReg: 'Les cadres réglementaires pour les titres tokenisés en sont encore à un stade précoce dans la juridiction UEMOA. Un alignement conceptuel avec les cadres de consultation BCEAO sur les actifs numériques et l\'agenda de modernisation du droit commercial OHADA sera nécessaire.',
      infraInst: 'La recherche BCEAO sur les paiements numériques, le Ministère des Infrastructures, les programmes d\'obligations d\'infrastructure de la BOAD et le Fonds de Développement des Infrastructures d\'Afrique de l\'Ouest fournissent l\'architecture institutionnelle.',
      infraAsian: 'Les cadres de tokenisation de la SFC de Hong Kong et le Project Guardian de la MAS de Singapour fournissent des précédents réglementaires. Les institutions de financement d\'infrastructure chinoises (AIIB, Exim Bank) et le capital des family offices singapouriens ont exprimé un intérêt analytique.',
      infraStat1V: '4,2Md$', infraStat1L: 'Capex GTA LNG', infraStat2V: '700km', infraStat2L: 'Base d\'Actifs du Littoral Atlantique',
      miningLabel: 'B — Structures Minières & Adossées aux Matières Premières', miningTitle: 'Production d\'Or Tokenisée & Financement d\'Offtake Structuré',
      miningOpp: 'La capacité de production aurifère du Sénégal et la dotation plus large de la CEDEAO en minéraux critiques créent une base pour des instruments numériques adossés aux matières premières.',
      miningCapital: 'Les tokens numériques adossés aux matières premières fournissent un soutien d\'actifs transparent et auditable pour des notes structurées pouvant attirer du capital aligné sur l\'impact et une allocation institutionnelle diversifiée.',
      miningReg: 'Les structures de tokens adossées aux matières premières doivent naviguer les réglementations de change de la BCEAO, les règles de flux de capitaux transfrontaliers de l\'UEMOA et les normes de certification LBMA ou équivalentes.',
      miningInst: 'Le Ministère des Mines, le cadre du Code Minier, les garanties de finance mixte de la BOAD et les facilités de cofinancement des banques multilatérales de développement (BAD, Banque Mondiale IFC).',
      miningAsian: 'Les sociétés de négoce de matières premières basées à Singapour, les entités de streaming aurifère cotées à Hong Kong et les véhicules d\'investissement minier liés à l\'État chinois figurent parmi les co-investisseurs potentiels.',
      miningStat1V: '2,8M T', miningStat1L: 'Capacité Annuelle de Phosphate', miningStat2V: '18T', miningStat2L: 'Production Annuelle d\'Or',
      realestateLabel: 'C — Tokenisation Immobilière & Touristique', realestateTitle: 'Développement Mixte & Modèles Fractionnels d\'Éco-Resort',
      realestateOpp: 'Le corridor touristique de la Petite Côte, la zone balnéaire de Saly et la zone de développement urbain de Diamniadio présentent des actifs immobiliers de qualité institutionnelle adaptés à des structures de propriété fractionnée.',
      realestateCapital: 'La propriété immobilière fractionnée abaisse les seuils d\'investissement minimum, permettant une participation plus large du capital retail et des family offices aux côtés d\'ancres institutionnelles.',
      realestateReg: 'Le droit de la propriété sénégalais et les cadres d\'enregistrement des titres fonciers (Plan Foncier Rural) sont en évolution. L\'immobilier tokenisé nécessite une cartographie juridique claire de la propriété on-chain vers les droits de titre en droit civil.',
      realestateInst: 'APIX, Ministère de l\'Urbanisme, Caisse des Dépôts et Consignations (CDC) Sénégal et les promoteurs institutionnels actifs à Diamniadio.',
      realestateAsian: 'Les groupes hôteliers chinois (BTG Hotels, Jinjiang), les gestionnaires d\'investissement immobilier singapouriens et les family offices de Hong Kong avec une exposition africaine sont des observateurs actifs.',
      realestateStat1V: '8%', realestateStat1L: 'Rendement Prime — Dakar CBD', realestateStat2V: '850km²', realestateStat2L: 'Zone de Développement Petite Côte',
      agriLabel: 'D — Numérisation de la Chaîne de Valeur Agricole', agriTitle: 'Intégration de la Finance Numérique dans les Chaînes de Valeur Agricoles',
      agriOpp: 'La numérisation des chaînes de valeur agricoles du Sénégal — des données de production des petits exploitants à la logistique d\'exportation et à la découverte des prix des matières premières — crée l\'épine dorsale infrastructurelle du financement agricole structuré.',
      agriCapital: 'L\'infrastructure de finance agricole numérique réduit l\'asymétrie d\'information, abaisse les coûts de transaction et permet au capital institutionnel de s\'investir dans le prêt agricole à grande échelle.',
      agriReg: 'Les cadres de monnaie mobile de la BCEAO, les réglementations de finance agricole de l\'UEMOA et les politiques nationales de développement des bourses de matières premières fournissent l\'environnement réglementaire conceptuel.',
      agriInst: 'Ministère de l\'Agriculture (PRACAS II), facilités de garantie agricole de la BOAD, Agence de Régulation des Marchés (ARM) et programmes de co-investissement FAO/FIDA.',
      agriAsian: 'Les entreprises d\'État agroalimentaires chinoises, Olam International de Singapour et les maisons de commerce japonaises (sogo shosha) actives dans les systèmes alimentaires ouest-africains sont le principal vecteur de partenariat asiatique.',
      agriStat1V: '30%', agriStat1L: 'Contribution au PIB — Agriculture', agriStat2V: '60%+', agriStat2L: 'Population Employée dans le Secteur Agricole',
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
      sec1Title: 'Stablecoins pour les Transferts de Fonds',
      sec1Body: 'L\'Afrique de l\'Ouest reçoit environ 25 milliards de dollars de transferts de fonds par an, le Sénégal en représentant environ 2,7 milliards. Les corridors de transfert traditionnels se caractérisent par des coûts de transaction élevés (frais moyens de 7 à 9 %) et des délais de règlement de plusieurs jours. Les rails de transfert médiés par stablecoin — opérant sur une infrastructure blockchain conforme et réglementée — présentent une alternative structurellement supérieure.',
      sec1Callout: 'L\'argumentaire institutionnel ne repose pas sur la nouveauté technologique mais sur l\'amélioration mesurable du bien-être et l\'opportunité de compression des marges dans un flux de paiement à haut volume et haute fréquence.',
      sec2Title: 'Rails de Règlement Commercial Intra-CEDEAO',
      sec2Body: 'Le commerce intra-régional au sein de la CEDEAO représente environ 15 % du volume commercial total — bien en deçà du potentiel compte tenu de la proximité géographique et des mandats d\'intégration. Une part significative de ce déficit est attribuable à la friction de règlement. Les rails de règlement numérique — qu\'ils soient basés sur des stablecoins ou médiés par des CBDC — offrent une solution structurelle.',
      sec2Callout: 'La recherche de la BCEAO sur les monnaies numériques et l\'agenda d\'intégration des systèmes de paiement CEDEAO fournissent le cadre institutionnel dans lequel l\'innovation en matière de règlement numérique devrait se produire.',
      sec3Title: 'Concepts de Règlement Adossés à l\'USD vs aux Matières Premières',
      sec3Body: 'Deux modèles conceptuels d\'instruments de règlement numérique alignés sur la CEDEAO méritent une considération analytique. Les stablecoins adossés à l\'USD offrent certitude de règlement et profondeur de liquidité mais introduisent une dépendance à la politique monétaire américaine. Les instruments adossés aux matières premières présentent une logique de souveraineté régionale mais font face à des défis pratiques significatifs.',
      sec3Callout: 'La voie pratique à court terme est probablement une architecture hybride : instruments adossés à l\'USD pour le règlement commercial international, avec des structures adossées aux matières premières comme piste d\'innovation à plus long terme.',
      sec4Title: 'Alignement de Conformité & Cadres Bancaires Régionaux',
      sec4Body: 'Tout cadre de règlement numérique opérant dans les juridictions CEDEAO doit s\'aligner sur les réglementations EME de la BCEAO, les normes AML du GIABA et les cadres des unités nationales de renseignement financier. L\'architecture de conformité de qualité institutionnelle est un prérequis non négociable.',
      sec4Callout: 'L\'architecture de conformité pour le règlement numérique est autant un avantage concurrentiel que la technologie de règlement elle-même — les institutions qui investissent tôt dans l\'alignement réglementaire captureront un positionnement de marché disproportionné.',
      sec5Title: 'Modèles de Custody & Transparence de Qualité Institutionnelle',
      sec5Body: 'Pour que les entités souveraines, les banques centrales et les investisseurs institutionnels s\'engagent avec l\'infrastructure de règlement numérique, des solutions de custody de qualité institutionnelle — stockage à froid, autorisation multi-signature, audit indépendant et mécanismes de preuve de réserves — sont une infrastructure de confiance essentielle.',
      sec5Callout: 'La transparence de custody, le reporting en temps réel de preuve de réserves et la couverture d\'assurance de qualité institutionnelle sont les fondements de la confiance souveraine dans l\'infrastructure de règlement numérique.',
      align1: 'Recherche BCEAO sur les Monnaies Numériques', align2: 'Interopérabilité des Paiements CEDEAO', align3: 'Normes AML du GIABA', align4: 'Inclusion Financière UEMOA',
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
      energyBody: 'Greater Tortue Ahmeyim液化天然气项目由BP和Kosmos Energy共同开发，标志着塞内加尔进入全球液化天然气市场。与此同时，该国的太阳辐射潜力和区域电力缺口将可再生能源定位为平行且互补的投资方向。SENELEC的电网扩展和农村电气化任务为机构资本创造了结构化的PPP框架。',
      energyOpp: '燃气发电货币化、液化天然气出口基础设施、公用事业级太阳能、电网现代化债券',
      energyRisk: '产量爬升时间表、大宗商品价格敞口、电网整合复杂性',
      energyAlign: '能源部、BOAD、非洲开发银行、OMVG框架',
      energyStat: '150亿美元+', energyStatLabel: '液化天然气项目估计资本价值',
      logisticsBody: '达喀尔港的深水容量及其作为西非首要大西洋门户的战略位置支撑着该区域的物流基础设施论题。达喀尔-巴马科走廊、跨撒哈拉连接愿景和内陆港开发代表了由主权支持和西非经共体贸易授权对齐的数十年基础设施建设计划。',
      logisticsOpp: '港口特许经营、物流园区开发、冷链基础设施、走廊公路债券',
      logisticsRisk: '跨境监管协调、对马里过境量的内陆依赖',
      logisticsAlign: '达喀尔自治港、西非经共体贸易便利化框架、BOAD',
      logisticsStat: '4.2亿', logisticsStatLabel: '服务的西非经共体区域消费者基础',
      realestateBody: 'Diamniadio智慧城市项目位于达喀尔市中心30公里处，是一项由国家赞助的城市发展计划，整合了机构房地产、技术基础设施和规划社区框架。Saly和Petite Côte仍然是西非首要的海滨休闲投资目的地，来自中东、欧洲和中国酒店集团的兴趣日益增长。',
      realestateOpp: '商业办公开发、酒店资产、符合REIT条件的住宅结构、工业园区',
      realestateRisk: '开发时间线风险、产权登记复杂性、房产退出中的外汇流动性',
      realestateAlign: '城市规划部、APIX（投资促进署）',
      realestateStat: '8%', realestateStatLabel: '优质商业收益率——达喀尔CBD',
      agricultureBody: '西非经共体粮食安全框架和塞内加尔的PRACAS农业发展计划为影响力导向的机构资本创造了结构化切入点。关键价值链包括花生加工、园艺出口（芒果、四季豆）、水产养殖和棉花纺织一体化。通过结构化仓单融资和农业价值链债券提升小农生产力是新兴但增长中的工具。',
      agricultureOpp: '农产品加工设施投资、仓单结构、灌溉基础设施、出口物流',
      agricultureRisk: '气候脆弱性、小农分散化、大宗商品价格周期',
      agricultureAlign: '农业部、BOAD、西非农业投资平台',
      agricultureStat: '30%', agricultureStatLabel: '农业部门对GDP的贡献',
      fintechBody: '西非的移动支付渗透率由Orange Money、Wave和MTN Mobile Money引领，建立了对更广泛金融服务发展至关重要的数字金融基础设施。BCEAO的数字货币研究、区域支付互操作性授权以及对西非经共体对齐金融科技框架日益增长的机构兴趣创造了结构化的创新环境。',
      fintechOpp: '数字支付轨道、微保险平台、中小企业贷款基础设施、监管沙盒参与',
      fintechRisk: 'UEMOA区域内的监管对齐、大规模反洗钱/KYC合规、基础设施可靠性',
      fintechAlign: 'BCEAO、UEMOA金融科技框架、非洲开发银行数字基础设施倡议',
      fintechStat: '45%', fintechStatLabel: '移动支付渗透率——塞内加尔',
      miningBody: '塞内加尔在Matam和Thiès的磷酸盐矿藏代表了全球化肥供应链中的世界级资产。塞内加尔东部的黄金生产，以及对石墨、锂相关矿物和锰的新兴兴趣，创造了日益适用结构化融资和大宗商品支撑工具的多元化关键矿产论题。',
      miningOpp: '特许权使用费融资、流媒体结构、关键矿产购买协议、加工设施开发',
      miningRisk: '环境许可复杂性、手工采矿冲突、全球大宗商品周期敞口',
      miningAlign: '矿业部、2016年矿业法典、西非地质调查局',
      miningStat: '280万', miningStatLabel: '吨年磷酸盐生产能力',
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
      infraLabel: 'A — 基础设施代币化', infraTitle: '能源、港口与物流走廊代币化',
      infraOpp: '大型基础设施资产的代币化——燃气发电项目、深水港特许经营和区域物流走廊——为扩大投资者基础提供了结构上独特的途径，这些资产历来仅对发展金融机构和大型主权基金开放。',
      infraCapital: '分额参与使养老基金、家族办公室和亚洲及海湾地区的机构投资者能够获得具有流动性期权的长期基础设施回报。代币化基础设施债券的二级市场发展是一项新兴但高潜力的资本市场创新。',
      infraReg: '代币化证券的监管框架在UEMOA管辖范围内仍处于早期阶段。需要与BCEAO数字资产咨询框架和OHADA商法现代化议程进行概念对齐。正在探索沙盒机制。',
      infraInst: 'BCEAO数字支付研究、基础设施部、BOAD基础设施债券计划和西非基础设施发展基金提供了结构化参与的制度架构。',
      infraAsian: '香港证监会代币化框架和新加坡金管局Project Guardian提供了监管先例。中国基础设施融资机构（亚投行、进出口银行）和新加坡家族办公室资本已表达了分析兴趣。',
      infraStat1V: '42亿美元', infraStat1L: 'GTA液化天然气资本支出', infraStat2V: '700公里', infraStat2L: '大西洋海岸线资产基础',
      miningLabel: 'B — 矿业与大宗商品支撑结构', miningTitle: '代币化黄金产出与结构化购买融资',
      miningOpp: '塞内加尔的黄金生产能力和西非经共体更广泛的关键矿产禀赋为大宗商品支撑的数字工具创造了基础。代币化黄金产出证书、嵌入数字结算的结构化购买融资，以及与多边担保设施的混合融资整合，代表了传统大宗商品金融和数字资本市场架构的融合。',
      miningCapital: '大宗商品支撑的数字代币为结构化票据提供透明、可审计的资产支撑，能够吸引影响力导向的资本和多元化的机构配置。',
      miningReg: '大宗商品支撑的代币结构必须应对BCEAO外汇法规、UEMOA跨境资本流动规则以及LBMA或同等大宗商品认证标准。',
      miningInst: '矿业部、矿业法典框架、BOAD混合融资担保以及多边开发银行联合融资设施（非洲开发银行、世界银行IFC）提供机构支持架构。',
      miningAsian: '新加坡大宗商品贸易公司、香港上市黄金流媒体实体和中国国有矿业投资工具是西非结构化大宗商品支撑资产计划的潜在共同投资者。',
      miningStat1V: '280万吨', miningStat1L: '年磷酸盐产能', miningStat2V: '18吨', miningStat2L: '年黄金产量',
      realestateLabel: 'C — 房地产与旅游代币化', realestateTitle: '混合用途开发与生态度假村分额模型',
      realestateOpp: 'Petite Côte旅游走廊、Saly度假区和Diamniadio城市发展区呈现出适合通过分布式账本技术实现分额所有权结构的机构级房地产资产。',
      realestateCapital: '分额房地产所有权降低了最低投资门槛，使零售和家族办公室资本能够与机构锚点一起更广泛地参与。',
      realestateReg: '塞内加尔财产法和土地产权登记框架（农村土地计划）正在演变。代币化房地产需要将链上所有权清晰地法律映射到民法产权。',
      realestateInst: 'APIX、城市规划部、塞内加尔存款与托管基金（CDC）以及活跃在Diamniadio的机构开发商提供投资促进生态系统。',
      realestateAsian: '中国酒店集团（BTG Hotels、锦江）、新加坡房地产投资管理人和具有非洲敞口的香港家族办公室是塞内加尔优质房地产开发的活跃观察者。',
      realestateStat1V: '8%', realestateStat1L: '优质收益率——达喀尔CBD', realestateStat2V: '850km²', realestateStat2L: 'Petite Côte开发区',
      agriLabel: 'D — 农业价值链数字化', agriTitle: '农业价值链中的数字金融整合',
      agriOpp: '塞内加尔农业价值链的数字化——从小农生产数据到出口物流和大宗商品价格发现——为结构化农业金融创造了基础设施骨干。',
      agriCapital: '数字农业金融基础设施减少了信息不对称，降低了交易成本，使机构资本能够通过中介结构大规模流入农业贷款。',
      agriReg: 'BCEAO移动支付框架、UEMOA农业金融法规和国家大宗商品交易所发展政策提供了概念性监管环境。',
      agriInst: '农业部（PRACAS II）、BOAD农业担保设施、市场监管署（ARM）和FAO/IFAD联合投资计划。',
      agriAsian: '中国国有农业企业、新加坡的Olam International和活跃在西非食品体系的日本贸易商社是主要的亚洲合作向量。',
      agriStat1V: '30%', agriStat1L: 'GDP贡献——农业', agriStat2V: '60%+', agriStat2L: '农业部门就业人口',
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
      sec1Title: '用于汇款的稳定币',
      sec1Body: '西非每年收到约250亿美元的汇款，其中塞内加尔约占27亿美元。传统汇款走廊以高交易成本（关键走廊平均7-9%的费用）和多日结算时间为特征。基于稳定币的汇款轨道——在合规、受监管的区块链基础设施上运行——提供了结构上更优越的替代方案。',
      sec1Callout: '机构论证不在于技术新颖性，而在于可衡量的福利改善和高频高量支付流中的利润压缩机会。',
      sec2Title: '西非经共体内贸易结算轨道',
      sec2Body: '西非经共体内部区域内贸易约占总贸易量的15%——考虑到地理邻近性和一体化授权，远低于潜力。这一缺口的很大一部分可归因于结算摩擦。数字结算轨道——无论是基于稳定币还是CBDC介导——为结算摩擦提供了结构性解决方案。',
      sec2Callout: 'BCEAO的数字货币研究和西非经共体支付系统一体化议程提供了数字结算创新预期发生的制度框架。',
      sec3Title: '美元支撑与大宗商品支撑结算概念',
      sec3Body: '两种与西非经共体对齐的数字结算工具概念模型值得分析考虑。美元支撑的稳定币提供结算确定性和流动性深度，但引入了对美元货币政策的依赖。大宗商品支撑的结算工具呈现区域主权逻辑，但面临重大实际挑战。',
      sec3Callout: '实际的近期路径可能是混合架构：用于国际贸易结算的美元支撑工具，以及作为更长期、主权导向创新轨道的大宗商品支撑结构。',
      sec4Title: '合规对齐与区域银行框架',
      sec4Body: '任何在西非经共体管辖范围内运营的数字结算框架都必须与BCEAO EME法规、GIABA反洗钱标准和国家金融情报单位框架保持一致。机构级合规架构是受监管部署的不可协商的先决条件。',
      sec4Callout: '数字结算的合规架构与结算技术本身一样具有竞争优势——早期投资于监管对齐的机构将获得不成比例的市场定位。',
      sec5Title: '机构级托管与透明度模型',
      sec5Body: '为使主权实体、中央银行和机构投资者参与数字结算基础设施，机构级托管解决方案——冷存储、多签名授权、独立审计和储备证明机制——是必不可少的信任基础设施。',
      sec5Callout: '托管透明度、实时储备证明报告和机构级保险覆盖是主权对数字结算基础设施信心的基石。',
      align1: 'BCEAO数字货币研究', align2: '西非经共体支付互操作性', align3: 'GIABA反洗钱标准', align4: 'UEMOA金融包容',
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

};

export default translations;
