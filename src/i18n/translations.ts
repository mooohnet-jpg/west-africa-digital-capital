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
    myPortal: string;
    dealFlowIntelligence: string;
    premiumReports: string;
    signOut: string;
    authenticated: string;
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
    title: string; subtitle: string;
    emailLabel: string; passwordLabel: string;
    emailPlaceholder: string; passwordPlaceholder: string;
    submitBtn: string; forgotPassword: string;
    requestAccess: string; accessDisclaimer: string;
    signupHeading: string; signupSub: string; signupBtn: string;
    forgotHeading: string; forgotSub: string; forgotBtn: string;
    leftPanelTitle: string; leftPanelDesc: string;
    feature1: string; feature2: string; feature3: string; feature4: string; feature5: string;
    returnToPlatform: string; signInTab: string;
    securePortalLabel: string; passwordResetLabel: string;
    fullNameLabel: string; fullNamePlaceholder: string;
    institutionLabel: string; institutionPlaceholder: string;
    processing: string; backToSignIn: string;
    successReset: string; successSignup: string;
    errorInvalidCredentials: string; errorPasswordLength: string;
  };
  // Footer
  footer: {
    tagline: string; disclaimer: string; copyright: string;
    platformLabel: string; intelligenceLabel: string;
    linkHome: string; linkWhySenegal: string; linkSectors: string; linkRwa: string; linkPartnerships: string; linkLeadership: string;
    intelDealFlow: string; intelRwaModels: string; intelDigitalSettlement: string; intelDossiers: string; intelPremiumReports: string;
    privacyPolicy: string; termsOfUse: string; institutionalAccess: string;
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
    sovereigntyLabel: string; sovereigntyTitle: string; sovereigntyBody: string;
    sov1Title: string; sov1Body: string; sov2Title: string; sov2Body: string;
    sov3Title: string; sov3Body: string; sov4Title: string; sov4Body: string;
    sov5Title: string; sov5Body: string;
    ctaPillar1Title: string; ctaPillar1Desc: string;
    ctaPillar2Title: string; ctaPillar2Desc: string;
    ctaPillar3Title: string; ctaPillar3Desc: string;
  };
  // Partnerships page
  partnershipsPage: {
    headerLabel: string; headerTitle: string; headerBody: string;
    ministriesLabel: string; ministriesTitle: string; coreMandates: string;
    dealStructuringLabel: string; dealStructuringTitle: string; dealStructuringBody: string;
    suitableFor: string; regionalLabel: string; platformAlignment: string;
    stat1: string; stat1Label: string; stat2: string; stat2Label: string;
    stat3: string; stat3Label: string; stat4: string; stat4Label: string;
    min1Name: string; min1Role: string; min1Desc: string; min1M1: string; min1M2: string; min1M3: string;
    min2Name: string; min2Role: string; min2Desc: string; min2M1: string; min2M2: string; min2M3: string;
    min3Name: string; min3Role: string; min3Desc: string; min3M1: string; min3M2: string; min3M3: string;
    min4Name: string; min4Role: string; min4Desc: string; min4M1: string; min4M2: string; min4M3: string;
    min5Name: string; min5Role: string; min5Desc: string; min5M1: string; min5M2: string; min5M3: string;
    min6Name: string; min6Role: string; min6Desc: string; min6M1: string; min6M2: string; min6M3: string;
    struct1Full: string; struct1Desc: string; struct1S1: string; struct1S2: string; struct1S3: string;
    struct2Full: string; struct2Desc: string; struct2S1: string; struct2S2: string; struct2S3: string;
    struct3Full: string; struct3Desc: string; struct3S1: string; struct3S2: string; struct3S3: string;
    struct4Full: string; struct4Desc: string; struct4S1: string; struct4S2: string; struct4S3: string;
    legCategory: string;
    leg1Name: string; leg1FullName: string; leg1Role: string; leg1Alignment: string;
    leg2Name: string; leg2FullName: string; leg2Role: string; leg2Alignment: string;
    leg3Name: string; leg3FullName: string; leg3Role: string; leg3Alignment: string;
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
    headerLabel: string; headerTitle: string; headerBody: string;
    institutionalContext: string; policyFocus: string; disclaimer: string;
    advisorLabel: string; carloSubtitle: string; carloBio1: string; carloBio2: string;
    carloQuote: string; requestSession: string;
    yearsLabel: string; yearsSub: string;
    servicesLabel: string; servicesTitle: string;
    dossiersTitle: string; dossiersBody: string; dossiersBtn: string;
    leader1Name: string; leader1Title: string; leader1Context: string; leader1Focus: string;
    leader2Name: string; leader2Title: string; leader2Context: string; leader2Focus: string;
    leader3Name: string; leader3Title: string; leader3Context: string; leader3Focus: string;
    leader4Name: string; leader4Title: string; leader4Context: string; leader4Focus: string;
    // Ministers
    minister1Name: string; minister1Title: string; minister1Context: string; minister1Focus: string;
    minister2Name: string; minister2Title: string; minister2Context: string; minister2Focus: string;
    minister3Name: string; minister3Title: string; minister3Context: string; minister3Focus: string;
    minister4Name: string; minister4Title: string; minister4Context: string; minister4Focus: string;
    ministersLabel: string;
    svc1Title: string; svc1Desc: string;
    svc2Title: string; svc2Desc: string;
    svc3Title: string; svc3Desc: string;
    svc4Title: string; svc4Desc: string;
    // Amar Niang
    amarLabel: string; amarSubtitle: string; amarBio1: string; amarBio2: string;
    amarQuote: string; amarYearsLabel: string; amarYearsSub: string;
    collaborationTitle: string; collaborationBody: string;
  };
  // Deal Flow page
  dealFlowPage: {
    headerLabel: string; headerTitle: string; headerBody: string;
    activeOpp: string; activeOppDesc: string;
    totalCapital: string; totalCapitalDesc: string;
    sectorsCovered: string; sectorsCoveredDesc: string;
    totalPipeline: string; totalPipelineDesc: string;
    signInPrompt: string; accessPortal: string;
    verificationPending: string; verificationPendingBody: string;
    accessTiers: string; authenticated: string; verifiedInstitutional: string; fullAccess: string;
    filterPipeline: string; allStages: string;
    noDeals: string; clearFilters: string;
    capital: string; targetReturn: string; timeline: string;
    fullBrief: string; report: string;
    institutionalOnly: string; awaitingApproval: string;
    premiumTitle: string; premiumBody: string; viewSampleReport: string;
    stageOrigination: string; stageStructuring: string; stageDueDiligence: string; stageTermSheet: string; stageClosing: string;
  };
  // Premium Pages
  rwaModelsPage: {
    headerLabel: string; headerTitle: string; headerDesc: string;
    backToPortal: string;
    sukukTitle: string; sukukDesc: string; sukukMetricLabel: string; sukukMetricValue: string;
    jvTitle: string; jvDesc: string; jvMetricLabel: string; jvMetricValue: string;
    blendedTitle: string; blendedDesc: string; blendedMetricLabel: string; blendedMetricValue: string;
    tokenizedTitle: string; tokenizedDesc: string; tokenizedMetricLabel: string; tokenizedMetricValue: string;
    revBondTitle: string; revBondDesc: string; revBondMetricLabel: string; revBondMetricValue: string;
    suitSovereign: string; suitInfraSPV: string; suitIslamicInst: string;
    suitDFI: string; suitPE: string; suitStrategic: string;
    suitPension: string; suitInsurance: string; suitSWF: string;
    suitDigitalFund: string; suitFamilyOffice: string; suitRetail: string;
    suitFixedIncome: string; suitInfraFund: string; suitCentralBank: string;
  };
  digitalSettlementPage: {
    headerLabel: string; headerTitle: string; headerDesc: string;
    backToPortal: string; institutionalImplications: string;
    cbdcTitle: string; cbdcBody: string; cbdcStatus: string;
    cbdcImp1: string; cbdcImp2: string; cbdcImp3: string;
    stablecoinTitle: string; stablecoinBody: string; stablecoinStatus: string;
    stableImp1: string; stableImp2: string; stableImp3: string;
    crossBorderTitle: string; crossBorderBody: string; crossBorderStatus: string;
    crossImp1: string; crossImp2: string; crossImp3: string;
    smartTitle: string; smartBody: string; smartStatus: string;
    smartImp1: string; smartImp2: string; smartImp3: string;
    regTitle: string; regBody: string; regStatus: string;
    regImp1: string; regImp2: string; regImp3: string;
  };
  investorDossiersPage: {
    headerLabel: string; headerTitle: string; headerDesc: string;
    backToPortal: string; countryProfilesLabel: string; sectorBriefsLabel: string;
    gdpLabel: string; growthLabel: string; populationLabel: string; ratingLabel: string;
    capitalOppLabel: string; keyPlayersLabel: string;
    senegalName: string; senegalGDP: string; senegalGrowth: string; senegalPop: string; senegalRating: string;
    senegalSectors: string; senegalH1: string; senegalH2: string; senegalH3: string;
    civName: string; civGDP: string; civGrowth: string; civPop: string; civRating: string;
    civSectors: string; civH1: string; civH2: string; civH3: string;
    ghanaName: string; ghanaGDP: string; ghanaGrowth: string; ghanaPop: string; ghanaRating: string;
    ghanaSectors: string; ghanaH1: string; ghanaH2: string; ghanaH3: string;
    energySector: string; energyOverview: string; energyCapOpp: string; energyPlayers: string;
    agriSector: string; agriOverview: string; agriCapOpp: string; agriPlayers: string;
    fintechSector: string; fintechOverview: string; fintechCapOpp: string; fintechPlayers: string;
  };
  premiumReportsPage: {
    headerLabel: string; headerTitle: string; headerDesc: string;
    backToPortal: string; verificationRequired: string; verificationBody: string;
    completeVerification: string; noReports: string; noReportsBody: string;
  };
  // Portal page
  portalPage: {
    headerLabel: string; welcomePrefix: string;
    institutionalPartner: string;
    verifiedLabel: string; pendingLabel: string; rejectedLabel: string;
    verifiedBody: string; pendingBody: string; rejectedBody: string;
    updateApplication: string;
    inquiriesTitle: string; inquiriesSubmitted: string;
    noInquiriesTitle: string; noInquiriesLink: string;
    documentsTitle: string; noDocuments: string;
    aiSuggestionsTitle: string; aiSuggestionsLoading: string; aiSuggestionsEmpty: string;
    quickLinksTitle: string;
    linkDealFlow: string; linkSubmitProposal: string; linkRwaModels: string;
    linkDigitalSettlement: string; linkDossiers: string; linkPremiumReports: string; linkInsights: string;
  };
  // Proposals
  proposalPage: {
    headerLabel: string; headerTitle: string; headerDesc: string;
    backToPortal: string;
    titleLabel: string; titlePlaceholder: string;
    sectorLabel: string; sectorPlaceholder: string;
    typeLabel: string; typePlaceholder: string;
    countryLabel: string; countryPlaceholder: string;
    summaryLabel: string; summaryPlaceholder: string;
    detailLabel: string; detailPlaceholder: string;
    capitalLabel: string; capitalPlaceholder: string;
    returnLabel: string; returnPlaceholder: string;
    timelineLabel: string; timelinePlaceholder: string;
    tagsLabel: string; tagsPlaceholder: string;
    submitBtn: string; submittingBtn: string; saveDraft: string;
    aiAnalysis: string; aiAnalyzing: string;
    enrichData: string; enriching: string;
    riskAssessment: string; financialForecast: string;
    irrLabel: string; npvLabel: string; paybackLabel: string;
    lowRisk: string; medRisk: string; highRisk: string;
    successSubmit: string; successDraft: string;
    worldBankData: string; imfData: string;
    typeDeal: string; typeTender: string; typePartnership: string; typeInfrastructure: string;
  };
  accessRequestPage: {
    title: string; subtitle: string; returnToPlat: string;
    submittedTitle: string; submittedBody: string; submittedVerify: string; submittedGoToSignIn: string;
    step1: string; step2: string; step3: string; step4: string; step5: string;
    orgDetailsTitle: string; instNameLabel: string; instNamePlaceholder: string;
    instTypeLabel: string; instTypePlaceholder: string;
    countryLabel: string; countryPlaceholder: string;
    aumLabel: string; aumPlaceholder: string;
    roleTitle: string; firstNameLabel: string; firstNamePlaceholder: string;
    lastNameLabel: string; lastNamePlaceholder: string;
    profTitleLabel: string; profTitlePlaceholder: string;
    roleCatLabel: string; roleCatPlaceholder: string;
    instEmailLabel: string; instEmailPlaceholder: string; instEmailNote: string;
    passwordLabel: string; passwordPlaceholder: string;
    areasTitle: string; areasSubtitle: string;
    horizonLabel: string; horizonPlaceholder: string;
    horizon1: string; horizon2: string; horizon3: string; horizon4: string;
    complianceTitle: string; complianceBody: string;
    complianceCheck: string; ndaCheck: string; complianceNote: string;
    reviewTitle: string;
    reviewInstitution: string; reviewCountry: string; reviewAum: string;
    reviewName: string; reviewTitleField: string; reviewRole: string;
    reviewEmail: string; reviewAreas: string; reviewHorizon: string;
    reviewCompliance: string;
    submitBtn: string; submittingBtn: string;
    backBtn: string; continueBtn: string;
    alreadyHaveAccess: string; signInLink: string;
    area1: string; area2: string; area3: string; area4: string;
    area5: string; area6: string; area7: string; area8: string;
    role1: string; role2: string; role3: string; role4: string;
    role5: string; role6: string; role7: string; role8: string;
    instType1: string; instType2: string; instType3: string; instType4: string;
    instType5: string; instType6: string; instType7: string; instType8: string; instType9: string;
  };
}

const translations: Record<Language, TranslationSet> = {
  en: {
    nav: {
      home: 'Home', whySenegal: 'Why Senegal', sectors: 'Sectors', rwa: 'RWA & Digital',
      partnerships: 'Partnerships', insights: 'Insights', leadership: 'Leadership',
      login: 'Login', signIn: 'Sign In',
      myPortal: 'My Portal', dealFlowIntelligence: 'Deal Flow Intelligence',
      premiumReports: 'Premium Reports', signOut: 'Sign Out', authenticated: 'Authenticated',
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
      body: 'Senegal\'s combination of political stability, constitutional rule-of-law, Atlantic geographic positioning, and producing hydrocarbon assets creates a sovereign investment profile without peer in Sub-Saharan Africa. The ECOWAS integration framework extends that logic to a bloc of $800B+ nominal / $1.3T+ PPP combined GDP.',
      cta: 'Read the Full Geopolitical Case',
      stat1Label: 'Political Stability Index', stat1Value: 'Tier 1', stat1Sub: 'West Africa ranking',
      stat2Label: 'Sovereign Credit Outlook', stat2Value: 'B+ / B1', stat2Sub: 'S&P / Moody\'s — fiscal stabilization underway',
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
      signupHeading: 'Request Institutional Access', signupSub: 'Create your account to access premium intelligence.', signupBtn: 'Create Institutional Account',
      forgotHeading: 'Reset Credentials', forgotSub: 'Enter your institutional email to receive reset instructions.', forgotBtn: 'Send Reset Instructions',
      leftPanelTitle: 'Sovereign-Grade Investment Intelligence Portal',
      leftPanelDesc: 'Access institutional research on Senegal and ECOWAS investment opportunities, real world asset structures, and digital settlement frameworks.',
      feature1: 'Deal Flow Intelligence & Pipeline Tracking', feature2: 'RWA & Tokenization Structuring Models',
      feature3: 'Stablecoin & Digital Settlement Framework Papers', feature4: 'Institutional Investor Dossiers', feature5: 'Premium PDF-Ready Research Reports',
      returnToPlatform: 'Return to Platform', signInTab: 'Sign In',
      securePortalLabel: 'Secure Portal', passwordResetLabel: 'Password Reset',
      fullNameLabel: 'Full Name', fullNamePlaceholder: 'Your full name',
      institutionLabel: 'Institution', institutionPlaceholder: 'Your institution or fund name',
      processing: 'Processing…', backToSignIn: '← Back to Sign In',
      successReset: 'Password reset instructions have been sent to your institutional email. Please check your inbox.',
      successSignup: 'Account created. Please check your email to verify your account before signing in.',
      errorInvalidCredentials: 'Invalid email or password. Please check your credentials.',
      errorPasswordLength: 'Password must be at least 8 characters.',
    },
    footer: {
      tagline: 'Senegal Capital Intelligence — Sovereign-Grade Investment Research',
      disclaimer: 'This platform provides analytical and informational content for institutional audiences. Nothing herein constitutes financial, legal, or investment advice. All regulatory references are conceptual.',
      copyright: '© 2026 Senegal Capital Intelligence. All rights reserved.',
      platformLabel: 'Platform', intelligenceLabel: 'Intelligence Portal',
      linkHome: 'Home', linkWhySenegal: 'Why Senegal', linkSectors: 'Strategic Sectors', linkRwa: 'RWA & Digital', linkPartnerships: 'Partnerships', linkLeadership: 'Leadership',
      intelDealFlow: 'Deal Flow Intelligence', intelRwaModels: 'RWA Structuring Models', intelDigitalSettlement: 'Digital Settlement Framework', intelDossiers: 'Investor Dossiers', intelPremiumReports: 'Premium Reports',
      privacyPolicy: 'Privacy Policy', termsOfUse: 'Terms of Use', institutionalAccess: 'Institutional Access',
    },
    whySenegalPage: {
      headerLabel: 'Geopolitical Context',
      headerTitle: 'Why Senegal & ECOWAS Command Institutional Attention',
      headerBody: 'A structured analysis of the political, geographic, demographic, and economic factors that constitute the West African sovereign investment thesis.',
      gdpLabel: 'GDP Growth Projection', gdpValue: '8–10%', gdpDesc: 'CAGR 2024–2028 hydrocarbon ramp',
      fdiLabel: 'FDI Attraction', fdiValue: '$36B+', fdiDesc: '10-year pipeline estimate',
      govLabel: 'Governance Score', govValue: 'Tier 1', govDesc: 'Mo Ibrahim Index — West Africa',
      creditLabel: 'Credit Rating Outlook', creditValue: 'B+ / B1', creditDesc: 'S&P / Moody\'s — fiscal stabilization underway',
      pillarsLabel: 'Six Investment Pillars',
      pillar1Title: 'Political Stability & Rule of Law',
      pillar1Body: 'Senegal has maintained uninterrupted democratic governance since independence in 1960 — a singular distinction in West Africa. Constitutional transfer of power, an independent judiciary, and transparent electoral processes underpin sovereign creditworthiness assessments.',
      pillar2Title: 'Atlantic Geographic Positioning',
      pillar2Body: 'Senegal occupies the westernmost point of continental Africa, providing unmatched Atlantic maritime access. Port de Dakar serves as the primary gateway for ECOWAS landlocked economies — Mali, Burkina Faso, Guinea — representing captive transit volume of regional significance.',
      pillar3Title: 'Hydrocarbon Wealth & Energy Transition',
      pillar3Body: 'Senegal is now a producing hydrocarbon economy. The Sangomar field achieved first oil in June 2024 at roughly 100,000 barrels per day, while Greater Tortue Ahmeyim (GTA) has moved into LNG production and export. Strategic commitment to a managed energy transition positions Senegal as both a hydrocarbon exporter and a renewable energy investment destination.',
      pillar4Title: 'Demographic Dividend',
      pillar4Body: 'With 75% of the population under 35, Senegal possesses a young and rapidly urbanizing workforce. The productivity implications, combined with growing digital literacy and entrepreneurship culture, constitute a structural long-term growth driver for domestic consumption and services sectors.',
      pillar5Title: 'ECOWAS Integration & Regional Nexus',
      pillar5Body: 'As a founding ECOWAS member and host of key pan-African institutions, Senegal functions as a regional policy nexus. UEMOA monetary integration, the ECOWAS Trade Liberalization Scheme, and Dakar\'s role as host city for major continental institutions extend Senegal\'s influence beyond its national borders.',
      pillar6Title: 'Institutional & Financial Infrastructure',
      pillar6Body: 'The BRVM (Bourse Régionale des Valeurs Mobilières), BCEAO monetary architecture, and established development finance partnerships with AfDB, World Bank, and bilateral lenders provide a mature institutional framework for structured investment and capital market development.',
      ecowasLabel: 'ECOWAS Integration Framework',
      ecowasTitle: 'The ECOWAS Investment Logic',
      ecowasBody1: 'Senegal\'s investment case is compounded by its position within the Economic Community of West African States (ECOWAS), a 15-nation economic bloc representing a combined GDP of approximately $800 billion nominal — over $1.3 trillion on a purchasing-power-parity basis — and a consumer base of over 420 million people. The ECOWAS Trade Liberalization Scheme, the UEMOA monetary union\'s CFA franc stability mechanism, and the bloc\'s Common External Tariff create a structured regional integration framework that amplifies national investment theses.',
      ecowasBody2: 'Institutional investors accessing Senegal gain implicit exposure to regional value chains, transit corridors, and economic integration dynamics that extend the investable opportunity set well beyond national borders.',
      ecowasStat1Label: 'Combined GDP', ecowasStat1Value: '$800B+', ecowasStat1Sub: 'Nominal — $1.3T+ PPP, ECOWAS 15-nation bloc',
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
      sovereigntyLabel: 'Tokenization & Sovereign Development',
      sovereigntyTitle: 'The Transformative Promise of Tokenization for West African Sovereignty',
      sovereigntyBody: 'Tokenization of real world assets represents far more than a financial innovation — it is a structural pathway toward economic sovereignty, financial independence, and equitable development for Senegal and the broader ECOWAS region. By converting physical assets into programmable digital instruments, West African nations gain unprecedented control over their own resources, capital formation processes, and revenue distribution mechanisms.',
      sov1Title: 'Liquidity Liberation & Capital Access',
      sov1Body: 'Tokenization unlocks liquidity trapped in illiquid asset classes — infrastructure, real estate, mining concessions, and agricultural value chains. Fractional ownership enables Senegalese and ECOWAS assets to attract global capital at scale while retaining domestic control over asset governance. This represents a fundamental shift from dependency on foreign development finance toward self-directed capital formation, with secondary markets providing continuous price discovery and exit optionality previously unavailable to frontier market assets.',
      sov2Title: 'New Financial Instruments & Market Sovereignty',
      sov2Body: 'Digital asset structures enable the creation of entirely new financial instruments calibrated to West African economic realities: commodity-backed settlement tokens, infrastructure revenue-share certificates, agricultural yield tokens, and tourism fractional ownership units. These instruments bypass traditional intermediary structures that have historically extracted disproportionate value from African capital flows, replacing them with transparent, programmable, and auditable on-chain mechanisms that serve local economic interests.',
      sov3Title: 'Financial Freedom & Resource Control',
      sov3Body: 'Tokenization empowers Senegal and ECOWAS nations to maintain sovereign control over their natural resources, infrastructure assets, and development projects. Smart contract-enabled governance ensures that revenue flows, profit-sharing mechanisms, and reinvestment obligations are encoded directly into the asset structure — eliminating the opacity and information asymmetry that have historically characterized foreign resource extraction arrangements. Nations become architects of their own capital markets rather than price-takers in externally dominated financial systems.',
      sov4Title: 'Community Revenue Sharing & Inclusive Development',
      sov4Body: 'Programmable token structures enable direct revenue sharing with local communities affected by infrastructure development, mining operations, and agricultural commercialization. Smart contracts can automatically distribute a percentage of asset returns to community development funds, local government budgets, and social infrastructure programs — creating a transparent, accountable, and equitable mechanism for ensuring that economic growth translates into broad-based welfare improvement rather than concentrated elite capture.',
      sov5Title: 'Independence & Self-Determined Development',
      sov5Body: 'The ultimate promise of West African tokenization is a development path defined by the region itself — not dictated by external conditionality, foreign monetary policy dependence, or extractive capital arrangements. By building sovereign digital capital market infrastructure, Senegal positions itself as a pioneer of a new model: one where frontier economies leverage technology to achieve financial independence, attract investment on their own terms, and retain the value created by their resources, labor, and strategic geographic position within their own borders and for the benefit of their own citizens.',
      ctaPillar1Title: 'Financial Independence', ctaPillar1Desc: 'Tokenized assets unlock sovereign capital formation — reducing dependence on external financing and building local wealth pools.',
      ctaPillar2Title: 'Shared Opportunities', ctaPillar2Desc: 'Fractional ownership democratizes investment — enabling communities, diaspora, and local institutions to participate in national development.',
      ctaPillar3Title: 'New Development Path', ctaPillar3Desc: 'Digital capital markets create an alternative trajectory — leapfrogging legacy financial infrastructure for faster, more equitable growth.',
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
      min1Name: 'Ministry of Finance & Budget', min1Role: 'Fiscal Framework Authority',
      min1Desc: 'Controls tax incentive frameworks within PSE, oversees PPP procurement processes, and signs off on blended finance structures with multilateral co-investors. Key interface for tax holidays in SEZs.',
      min1M1: 'PPP procurement', min1M2: 'Tax incentive codes', min1M3: 'Budget allocation for infrastructure',
      min2Name: 'APIX — Investment Promotion Agency', min2Role: 'First Point of Entry for FDI',
      min2Desc: 'The principal government body handling investment facilitation. APIX manages the one-stop-shop platform, SEZ concessions at Diamniadio, and investor aftercare. ISO-certified processes.',
      min2M1: 'SEZ concession management', min2M2: 'One-stop-shop portal', min2M3: 'Investor aftercare',
      min3Name: 'BCEAO — West African Central Bank', min3Role: 'Monetary & Currency Authority',
      min3Desc: 'The Franc CFA\'s stability under BCEAO provides currency predictability rare in Sub-Saharan Africa. BCEAO also regulates fintech licensing across WAEMU\'s eight member states.',
      min3M1: 'CFA Franc stability', min3M2: 'Fintech licensing (WAEMU)', min3M3: 'Cross-border payment rails',
      min4Name: 'AfDB — African Development Bank', min4Role: 'Multilateral Development Finance',
      min4Desc: 'The continent\'s largest MDB co-invests in energy, transport, and agri-infrastructure with risk-mitigation instruments including guarantees and first-loss tranches for private investors.',
      min4M1: 'First-loss guarantees', min4M2: 'Infrastructure co-financing', min4M3: 'Capacity building grants',
      min5Name: 'IFC — World Bank Group', min5Role: 'Private Sector Development Arm',
      min5Desc: 'IFC\'s Senegal portfolio covers financial inclusion, agri-business, and renewable energy. Its investment creates a bankability signal that unlocks institutional co-investors.',
      min5M1: 'Direct equity investments', min5M2: 'Loan guarantees', min5M3: 'ESG technical assistance',
      min6Name: 'Afreximbank', min6Role: 'Pan-African Export Finance',
      min6Desc: 'Provides trade finance, revolving credit facilities, and structured export finance for manufacturers targeting intra-African and global markets. Key enabler for SEZ export corridors.',
      min6M1: 'Export credit facilities', min6M2: 'Trade insurance', min6M3: 'Intra-Africa trade support',
      struct1Full: 'Public-Private Partnership', struct1Desc: 'Government concession model used for ports, roads, energy infrastructure, and digital parks. APIX manages the procurement framework aligned to IFC performance standards.',
      struct1S1: 'Energy grid expansion', struct1S2: 'Port logistics', struct1S3: 'Digital park concessions',
      struct2Full: 'Joint Venture', struct2Desc: 'Direct equity co-investment with Senegalese public or private partners. Common in industrial manufacturing, agri-processing, and hotel development in tourism zones.',
      struct2S1: 'Manufacturing', struct2S2: 'Agricultural processing', struct2S3: 'Hospitality',
      struct3Full: 'Islamic Finance Instruments', struct3Desc: 'Sharia-compliant sovereign and corporate bonds increasingly used for infrastructure financing. Senegal issued its first Sukuk in 2014 — a model now replicated regionally.',
      struct3S1: 'Sovereign infrastructure bonds', struct3S2: 'Real estate development', struct3S3: 'Trade finance',
      struct4Full: 'Blended Finance', struct4Desc: 'Concessional capital from DFIs (IFC, AfDB, USAID) de-risks private investment through first-loss tranches and guarantees. Standard structure for climate infrastructure.',
      struct4S1: 'Renewable energy', struct4S2: 'Eco-tourism', struct4S3: 'Agri-finance',
      legCategory: 'Regional & Continental Bodies',
      leg1Name: 'BOAD', leg1FullName: 'Banque Ouest-Africaine de Développement',
      leg1Role: 'Regional development bank providing long-term financing for public and private development projects across UEMOA member states. Key co-financing partner for infrastructure and agri-value chain projects.',
      leg1Alignment: 'Infrastructure co-financing, blended finance guarantees, agricultural development lending',
      leg2Name: 'ECOWAS Commission', leg2FullName: 'Economic Community of West African States',
      leg2Role: 'Regional integration body setting trade, investment, and infrastructure policy across 15 West African nations. The ECOWAS Trade Liberalization Scheme and investment policy frameworks define the regulatory architecture for regional capital flows.',
      leg2Alignment: 'Trade liberalization, investment protocols, cross-border infrastructure',
      leg3Name: 'AU & AfCFTA', leg3FullName: 'African Union & African Continental Free Trade Area',
      leg3Role: 'The AfCFTA, as the world\'s largest free trade area by participating countries, creates the continental policy context within which ECOWAS integration gains amplified investment relevance.',
      leg3Alignment: 'Continental free trade, investment facilitation, intellectual property frameworks',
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
      advisorLabel: 'Strategic Advisors',
      carloSubtitle: 'West Africa–Asia Capital Bridge',
      carloBio1: 'For over two decades, Carlo Trotta has operated at the intersection of West African institutional relationships and Asian capital markets — a rare and high-demand position in an era when frontier market access determines alpha.',
      carloBio2: 'His advisory model is built on three pillars: deep government relationships cultivated over 20 years across Senegal, Côte d\'Ivoire, and the ECOWAS secretariat; direct capital market access through Hong Kong and Singapore family offices and institutional funds; and rigorous deal structuring capability spanning PPP, JV, Sukuk, and blended finance.',
      carloQuote: '"The highest-yielding opportunities in Africa aren\'t hidden — they\'re inaccessible without the right institutional architecture."',
      requestSession: 'Request an Advisory Session',
      yearsLabel: 'Years in West Africa', yearsSub: 'Advisory Mandates',
      servicesLabel: 'Service Categories', servicesTitle: 'Advisory Model & Capabilities',
      dossiersTitle: 'Investor Dossiers',
      dossiersBody: 'Comprehensive institutional dossiers on key decision-makers and policy trajectory analysis are available to verified institutional partners.',
      dossiersBtn: 'Access Investor Dossiers',
      amarLabel: 'Senior Banking & Fintech Advisor',
      amarSubtitle: 'Ministry of Finance — Banking & Digital Innovation',
      amarBio1: 'With 25 years of experience across the Senegalese and West African banking sector, Amar Baila Niang is a recognized authority on the intersection of traditional financial institutions and emerging digital innovation. His career spans senior positions at BNP Paribas Senegal and a 15-year advisory relationship with the Ministry of Finance on banking policy and digital fintech strategy.',
      amarBio2: 'Currently serving on the Board of Directors of Banque Islamique du Sénégal, Mr. Niang maintains active consultancy relationships with the BCEAO (Central Bank of West African States) and BOAD (West African Development Bank), providing strategic guidance on monetary innovation, regulatory modernization, and the integration of fintech solutions into the regional financial architecture.',
      amarQuote: '"Financial innovation in West Africa must be built on institutional trust and sovereign alignment — technology alone is not sufficient."',
      amarYearsLabel: 'Years in Banking & Finance', amarYearsSub: 'Senegal & West Africa',
      collaborationTitle: 'Strategic Partnership',
      collaborationBody: 'Amar Baila Niang and Carlo Trotta work in close collaboration to bring financial innovation and economic independence to Senegal, with the shared ambition of extending these benefits across West Africa and ECOWAS member states. Their complementary expertise — institutional banking relationships and international capital market access — creates a unique bridge between sovereign financial reform and global investment capital.',
      leader1Name: 'President Bassirou Diomaye Faye', leader1Title: 'President of the Republic of Senegal',
      leader1Context: 'Elected in March 2024, President Faye\'s administration has articulated a "Sénégal Vision 2050" framework centered on economic sovereignty, hydrocarbon revenue management, and accelerated industrialization. His government\'s positioning on natural resource governance and public investment strategy is a key variable for institutional investors.',
      leader1Focus: 'Economic sovereignty, hydrocarbon revenue governance, industrial policy',
      leader2Name: 'Prime Minister Ousmane Sonko', leader2Title: 'Prime Minister of Senegal',
      leader2Context: 'Prime Minister Sonko has emphasized domestic resource mobilization, renegotiation of hydrocarbon contracts, and a recalibration of Senegal\'s development partnership architecture. His economic policy positions have direct implications for the terms of engagement for foreign institutional capital.',
      leader2Focus: 'Resource contract governance, domestic industrialization, development finance architecture',
      leader3Name: 'Dr. Jean-Claude Kassi Brou (position reference)', leader3Title: 'Former President — ECOWAS Commission',
      leader3Context: 'The ECOWAS Commission leadership shapes the regional integration agenda, trade liberalization framework, and cross-border investment facilitation environment that contextualizes Senegal\'s position within the regional capital formation ecosystem.',
      leader3Focus: 'Regional integration, trade facilitation, ECOWAS monetary agenda',
      leader4Name: 'BCEAO Governor', leader4Title: 'Governor — Banque Centrale des États de l\'Afrique de l\'Ouest',
      leader4Context: 'The BCEAO Governor oversees monetary policy, banking regulation, and digital currency research for the eight-nation UEMOA zone. Monetary stability and regulatory posture on digital assets are critical institutional investment environment determinants.',
      leader4Focus: 'Monetary policy, digital asset regulation, financial system stability',
      ministersLabel: 'Senegal Cabinet',
      minister1Name: 'Cheikh Diba', minister1Title: 'Minister of Finance and Budget',
      minister1Context: 'Appointed in April 2024, Cheikh Diba oversees Senegal\'s fiscal framework, public investment programming, and sovereign debt management. His ministry controls the PPP procurement pipeline, tax incentive structures under the PSE, and co-financing validation with multilateral development partners.',
      minister1Focus: 'Fiscal policy, PPP procurement, sovereign debt management, tax incentives',
      minister2Name: 'Alioune Sall', minister2Title: 'Minister of Digital Economy and Telecommunications',
      minister2Context: 'Leading Senegal\'s digital transformation agenda, Minister Sall oversees the national broadband strategy, fintech regulatory framework development, and the government\'s ambition to connect one million citizens in remote areas via satellite by 2026. His ministry coordinates with BCEAO on digital payment infrastructure and mobile money regulation.',
      minister2Focus: 'Digital infrastructure, fintech regulation, universal connectivity, e-government',
      minister3Name: 'Birame Soulèye Diop', minister3Title: 'Minister of Energy, Petroleum and Mines',
      minister3Context: 'Minister Diop manages Senegal\'s rapidly expanding hydrocarbon portfolio including the Greater Tortue Ahmeyim LNG project and Sangomar oil field. He oversees PETROSEN operations, mining code enforcement, and the country\'s energy transition strategy balancing fossil fuel revenues with renewable energy deployment.',
      minister3Focus: 'Hydrocarbon governance, mining regulation, energy transition, PETROSEN oversight',
      minister4Name: 'Mountaga Diao', minister4Title: 'Minister of Tourism and Crafts',
      minister4Context: 'Minister Diao leads the positioning of tourism and handicrafts at the heart of Senegal\'s blue economy strategy. He oversees the development of Saly-Mbour coastal tourism corridor, eco-tourism frameworks, and artisanal craft export programs that serve as both cultural preservation and economic diversification instruments.',
      minister4Focus: 'Tourism development, blue economy, artisanal crafts, cultural economy',
      svc1Title: 'Market Entry Strategy', svc1Desc: 'From regulatory navigation to partner identification and institutional stakeholder mapping — comprehensive market entry architecture for first-time investors in West Africa.',
      svc2Title: 'Deal Origination & Structuring', svc2Desc: 'PPP bid advisory, JV structuring, Sukuk issuance support, and blended finance arrangement with IFC, AfDB, and bilateral DFIs.',
      svc3Title: 'Institutional Relations', svc3Desc: 'Direct engagement with APIX, Ministries of Finance and Infrastructure, and senior officials across ECOWAS member states.',
      svc4Title: 'Investor Representation', svc4Desc: 'On-the-ground representation for international investors in Hong Kong, Singapore, and China — navigating due diligence and regulatory approvals.',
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
      stageOrigination: 'Origination', stageStructuring: 'Structuring', stageDueDiligence: 'Due Diligence', stageTermSheet: 'Term Sheet', stageClosing: 'Closing',
    },
    rwaModelsPage: {
      headerLabel: 'PREMIUM INTELLIGENCE', headerTitle: 'RWA Structuring Models', headerDesc: 'Institutional-grade structuring frameworks for Real World Asset investment across Senegal and ECOWAS. Each model includes regulatory mapping, capital stack analysis, and Asian partnership alignment.',
      backToPortal: 'Back to Portal',
      sukukTitle: 'Sukuk (Islamic Bond) Structures', sukukDesc: 'Sharia-compliant asset-backed securities enabling infrastructure and real estate financing across WAEMU markets. Senegal issued West Africa\'s first sovereign Sukuk in 2014 (CFA 100 billion), establishing precedent for institutional Islamic finance.', sukukMetricLabel: 'Total Sukuk Issuance (Senegal)', sukukMetricValue: 'CFA 500B+',
      jvTitle: 'Joint Venture (JV) Frameworks', jvDesc: 'Structured co-investment vehicles pairing international capital with local operating partners. JV structures address local content requirements under Senegalese investment code while providing foreign investors with operational expertise and regulatory navigation.', jvMetricLabel: 'Avg. JV Equity Split', jvMetricValue: '60/40',
      blendedTitle: 'Blended Finance Vehicles', blendedDesc: 'Catalytic capital structures combining concessional DFI funding with commercial returns. IFC and AfDB blended facilities de-risk Senegalese infrastructure projects, enabling institutional investors to participate at target returns of 12-18% IRR.', blendedMetricLabel: 'Leverage Ratio (Concessional:Commercial)', blendedMetricValue: '1:4',
      tokenizedTitle: 'Tokenized Real World Asset (RWA) Structures', tokenizedDesc: 'Digital securities representing fractional ownership of physical assets — real estate, mining concessions, agricultural land. Tokenization enables 24/7 secondary market liquidity, programmable dividend distribution, and cross-border settlement via blockchain rails.', tokenizedMetricLabel: 'Projected RWA Market (Africa, 2030)', tokenizedMetricValue: '$50B+',
      revBondTitle: 'Infrastructure Revenue Bonds', revBondDesc: 'Project finance instruments backed by toll road, port, or energy revenue streams. Senegal\'s toll highway concessions (Autoroute de l\'Avenir) and AIBD airport generate predictable cash flows suitable for bond structuring with credit enhancement from MIGA/AfDB guarantees.', revBondMetricLabel: 'Avg. Coupon Range', revBondMetricValue: '6.5–9.2%',
      suitSovereign: 'Sovereign issuers', suitInfraSPV: 'Infrastructure SPVs', suitIslamicInst: 'Islamic institutional investors',
      suitDFI: 'DFIs & bilateral agencies', suitPE: 'Private equity funds', suitStrategic: 'Strategic corporate investors',
      suitPension: 'Pension funds', suitInsurance: 'Insurance companies', suitSWF: 'Sovereign wealth funds',
      suitDigitalFund: 'Digital asset funds', suitFamilyOffice: 'Family offices', suitRetail: 'Retail institutional platforms',
      suitFixedIncome: 'Fixed-income institutional investors', suitInfraFund: 'Infrastructure funds', suitCentralBank: 'Central banks',
    },
    digitalSettlementPage: {
      headerLabel: 'PREMIUM INTELLIGENCE', headerTitle: 'Digital Settlement Framework', headerDesc: 'Comprehensive mapping of digital payment rails, CBDC integration, and blockchain settlement infrastructure for institutional investment across Senegal and WAEMU.',
      backToPortal: 'Back to Portal', institutionalImplications: 'INSTITUTIONAL IMPLICATIONS',
      cbdcTitle: 'CBDC Integration — BCEAO Digital CFA Franc', cbdcBody: 'The BCEAO (Central Bank of West African States) is piloting a digital CFA Franc (e-CFA) as part of its 2025 monetary modernization strategy. The e-CFA would enable programmable settlement, real-time cross-border clearing within WAEMU, and direct central bank settlement for tokenized securities.', cbdcStatus: 'Pilot Phase — Regulatory sandbox active',
      cbdcImp1: 'Programmable money enables automated dividend distribution for tokenized assets', cbdcImp2: 'Reduces T+3 settlement to near-instant for interbank transfers', cbdcImp3: 'Aligns with BIS Project mBridge for cross-border CBDC interoperability',
      stablecoinTitle: 'Stablecoin Settlement Rails', stablecoinBody: 'USD-backed and commodity-backed stablecoins offer institutional-grade settlement alternatives where CBDC infrastructure is still developing. USDC/USDT rails enable 24/7 settlement with on-chain transparency, while CFA-pegged stablecoins (proposed by regional fintechs) could reduce forex friction for intra-ECOWAS trade.', stablecoinStatus: 'Active — Multiple pilots in Senegal, Côte d\'Ivoire',
      stableImp1: 'Remittance cost reduction from 7-9% to under 1% on-chain', stableImp2: 'Institutional custody solutions via Fireblocks, Copper, and Anchorage', stableImp3: 'Regulatory clarity evolving under BCEAO Instruction N°008-2024',
      crossBorderTitle: 'Cross-Border Settlement Architecture', crossBorderBody: 'Pan-African Payment and Settlement System (PAPSS) enables instant cross-border payments in local currencies across 54 African countries. Combined with blockchain-based settlement layers, PAPSS creates the infrastructure for tokenized asset trading across ECOWAS without USD intermediation.', crossBorderStatus: 'Live — 54 countries connected',
      crossImp1: 'Eliminates correspondent banking friction for intra-African investment flows', crossImp2: 'Enables local-currency settlement for tokenized RWA secondary markets', crossImp3: 'Reduces settlement risk through AFREXIMBANK guarantee framework',
      smartTitle: 'Smart Contract Settlement Protocols', smartBody: 'Ethereum L2s (Polygon, Arbitrum) and purpose-built African chains (e.g., Mara Chain) provide programmable settlement infrastructure. Institutional-grade smart contracts automate escrow, milestone-based disbursement, and compliance checks for Senegalese infrastructure deals.', smartStatus: 'Development — Institutional adoption accelerating',
      smartImp1: 'Automated compliance with OHADA business law via on-chain rules', smartImp2: 'Multi-signature governance for JV structures and blended finance vehicles', smartImp3: 'Oracle-integrated cash flow verification for revenue-backed instruments',
      regTitle: 'Regulatory & Compliance Framework', regBody: 'The WAEMU regulatory environment is actively evolving to accommodate digital settlement. BCEAO Instruction N°008-2024 establishes the framework for digital payment services, while the CREPMF (Regional Council for Public Savings and Financial Markets) is developing guidelines for tokenized securities issuance and trading.', regStatus: 'In Progress — Key directives expected 2025-2026',
      regImp1: 'KYC/AML integration with regional identity systems (ECOWAS biometric ID)', regImp2: 'Custody requirements for digital assets held by institutional investors', regImp3: 'Tax treatment clarity for tokenized security dividends and capital gains',
    },
    investorDossiersPage: {
      headerLabel: 'PREMIUM INTELLIGENCE', headerTitle: 'Investor Dossiers', headerDesc: 'Institutional-grade country profiles, sector analysis, and mandate mapping for investment decision-making across Senegal and ECOWAS.',
      backToPortal: 'Back to Portal', countryProfilesLabel: 'COUNTRY PROFILES', sectorBriefsLabel: 'SECTOR INTELLIGENCE BRIEFS',
      gdpLabel: 'GDP', growthLabel: 'Growth', populationLabel: 'Population', ratingLabel: 'Rating',
      capitalOppLabel: 'Capital Opportunity', keyPlayersLabel: 'Key Players',
      senegalName: 'Senegal', senegalGDP: '$28.4B (2024)', senegalGrowth: '8.3% (2024e)', senegalPop: '18.1M', senegalRating: 'B1 (Moody\'s) / B+ (S&P)',
      senegalSectors: 'Oil & Gas (Sangomar),Agriculture,Digital Services,Tourism,Mining',
      senegalH1: 'Sangomar oil field — first oil achieved June 2024, ~100,000 bpd capacity', senegalH2: 'SEZ program: Diamniadio, Sandiara — tax incentives for 15+ years', senegalH3: 'BCEAO regional financial hub status — Dakar as gateway to WAEMU',
      civName: 'Côte d\'Ivoire', civGDP: '$70.0B (2024)', civGrowth: '6.5% (2024e)', civPop: '28.9M', civRating: 'Ba2 (Moody\'s) / BB- (Fitch)',
      civSectors: 'Cocoa processing,Construction,Financial services,Energy',
      civH1: 'Largest WAEMU economy — 40% of regional GDP', civH2: 'Abidjan metro construction — $1.7B Alstom/Bouygues contract', civH3: 'Eurobond issuance track record — strong institutional investor appetite',
      ghanaName: 'Ghana', ghanaGDP: '$72.8B (2024)', ghanaGrowth: '4.7% (2024e)', ghanaPop: '33.5M', ghanaRating: 'Ca (Moody\'s) — restructuring',
      ghanaSectors: 'Gold mining,Oil & Gas,Cocoa,Fintech,Real estate',
      ghanaH1: 'Post-debt restructuring opportunities — distressed asset plays', ghanaH2: 'Ghana Stock Exchange digital transformation underway', ghanaH3: 'Mobile money penetration 67% — largest fintech ecosystem in West Africa',
      energySector: 'Energy & Hydrocarbons', energyOverview: 'Senegal\'s now-producing oil and gas sector (Greater Tortue Ahmeyim LNG in production and export, Sangomar FPSO producing since June 2024) transforms the investment landscape. Combined with 350+ MW solar capacity and regional interconnection plans, the energy sector offers diversified exposure from upstream production to renewable infrastructure.', energyCapOpp: '$12B+ pipeline through 2030', energyPlayers: 'Woodside Energy, BP, Fortesa, PETROSEN',
      agriSector: 'Agriculture & Agribusiness', agriOverview: 'West Africa\'s agricultural value chains — groundnuts, rice, horticulture, fisheries — represent CFA 2.5 trillion in annual output for Senegal alone. Tokenization of agricultural assets (warehouse receipts, commodity futures) enables fractional institutional participation.', agriCapOpp: '$4.2B agri-finance gap (IFC estimate)', agriPlayers: 'SODAGRI, CNCAS, Compagnie Sucrière',
      fintechSector: 'Financial Services & Fintech', fintechOverview: 'The WAEMU fintech ecosystem is the fastest-growing in francophone Africa. Mobile money (Orange Money, Wave, Free Money) processes CFA 18 trillion annually. Digital banking licenses, insurance tech, and crypto-adjacent services present institutional entry points.', fintechCapOpp: '$2.1B addressable market (2025)', fintechPlayers: 'Wave, Orange Money, NSIA, Oragroup',
    },
    premiumReportsPage: {
      headerLabel: 'PREMIUM INTELLIGENCE', headerTitle: 'Premium Reports', headerDesc: 'Institutional research reports, deal teasers, term sheets, and sector analysis documents. Access requires verified institutional status.',
      backToPortal: 'Back to Portal', verificationRequired: 'Verification Required', verificationBody: 'Document downloads are available to verified institutional investors. Your verification status is currently:',
      completeVerification: 'Complete verification →', noReports: 'No reports available yet.', noReportsBody: 'Check back soon.',
    },
    portalPage: {
      headerLabel: 'Investor Portal', welcomePrefix: 'Welcome',
      institutionalPartner: 'Institutional Partner',
      verifiedLabel: 'Verified Institutional', pendingLabel: 'Verification Pending', rejectedLabel: 'Access Rejected',
      verifiedBody: 'You have full access to all institutional deal flow, documents, and research reports.',
      pendingBody: 'Your institutional verification is under review. An administrator will verify your credentials shortly.',
      rejectedBody: 'Your access request was not approved. Please contact us for more information.',
      updateApplication: 'Update Application',
      inquiriesTitle: 'Your Deal Inquiries', inquiriesSubmitted: 'submitted',
      noInquiriesTitle: 'No inquiries yet.', noInquiriesLink: 'Browse Deal Flow →',
      documentsTitle: 'Available Documents', noDocuments: 'No documents available yet.',
      aiSuggestionsTitle: 'AI-Powered Suggestions', aiSuggestionsLoading: 'Generating personalized insights…', aiSuggestionsEmpty: 'Suggestions will appear based on your activity and profile.',
      quickLinksTitle: 'Quick Links',
      linkDealFlow: 'Deal Flow Intelligence', linkSubmitProposal: 'Submit Proposal', linkRwaModels: 'RWA Structuring Models',
      linkDigitalSettlement: 'Digital Settlement Framework', linkDossiers: 'Investor Dossiers', linkPremiumReports: 'Premium Reports', linkInsights: 'Market Insights',
    },
    proposalPage: {
      headerLabel: 'PROPOSAL SUBMISSION', headerTitle: 'Submit Investment Proposal', headerDesc: 'Submit deal, tender, partnership, or infrastructure proposals for AI-powered analysis with financial forecasting, risk assessment, and contextual intelligence.',
      backToPortal: 'Back to Portal',
      titleLabel: 'Proposal Title', titlePlaceholder: 'e.g. Sangomar Downstream Processing Facility',
      sectorLabel: 'Sector', sectorPlaceholder: 'Select sector',
      typeLabel: 'Proposal Type', typePlaceholder: 'Select type',
      countryLabel: 'Target Country', countryPlaceholder: 'e.g. Senegal',
      summaryLabel: 'Executive Summary', summaryPlaceholder: 'Brief overview of the investment opportunity (2-3 sentences)',
      detailLabel: 'Detailed Description', detailPlaceholder: 'Full description including market context, competitive landscape, and value proposition',
      capitalLabel: 'Capital Requirement', capitalPlaceholder: 'e.g. $15M–25M',
      returnLabel: 'Target Return', returnPlaceholder: 'e.g. 14-18% IRR',
      timelineLabel: 'Timeline', timelinePlaceholder: 'e.g. 24-36 months',
      tagsLabel: 'Tags (comma-separated)', tagsPlaceholder: 'e.g. infrastructure, PPP, energy',
      submitBtn: 'Submit Proposal', submittingBtn: 'Submitting…', saveDraft: 'Save as Draft',
      aiAnalysis: 'AI Analysis', aiAnalyzing: 'Analyzing proposal…',
      enrichData: 'Enrich with Economic Data', enriching: 'Fetching data…',
      riskAssessment: 'Risk Assessment', financialForecast: 'Financial Forecast',
      irrLabel: 'Estimated IRR', npvLabel: 'Estimated NPV', paybackLabel: 'Payback Period',
      lowRisk: 'Low', medRisk: 'Medium', highRisk: 'High',
      successSubmit: 'Proposal submitted successfully!', successDraft: 'Draft saved successfully!',
      worldBankData: 'World Bank Data', imfData: 'IMF Forecast',
      typeDeal: 'Deal', typeTender: 'Tender', typePartnership: 'Partnership', typeInfrastructure: 'Infrastructure',
    },
    accessRequestPage: {
      title: 'Institutional Access Request',
      subtitle: 'Complete this structured onboarding form to request verified access to the Senegal Capital Intelligence platform.',
      returnToPlat: 'Return to Platform',
      submittedTitle: 'Access Request Submitted',
      submittedBody: 'Your institutional access request has been submitted for review. Please check your email to verify your account.',
      submittedVerify: 'Our team will verify your credentials and approve your access level within 2 business days.',
      submittedGoToSignIn: 'Go to Sign In',
      step1: 'Organisation', step2: 'Role & Mandate', step3: 'Focus Areas', step4: 'Compliance', step5: 'Submission',
      orgDetailsTitle: 'Organisation Details',
      instNameLabel: 'Institution Name *', instNamePlaceholder: 'e.g. BOAD, IFC Sub-Saharan Africa',
      instTypeLabel: 'Institution Type *', instTypePlaceholder: 'Select institution type',
      countryLabel: 'Country of Registration *', countryPlaceholder: 'e.g. France, Senegal, USA',
      aumLabel: 'AUM / Portfolio Size', aumPlaceholder: 'e.g. USD 500M–1B',
      roleTitle: 'Role & Mandate',
      firstNameLabel: 'First Name *', firstNamePlaceholder: 'Given name',
      lastNameLabel: 'Family Name *', lastNamePlaceholder: 'Surname',
      profTitleLabel: 'Professional Title', profTitlePlaceholder: 'e.g. Head of Emerging Markets',
      roleCatLabel: 'Role Category *', roleCatPlaceholder: 'Select your role',
      instEmailLabel: 'Institutional Email *', instEmailPlaceholder: 'name@institution.com',
      instEmailNote: 'Personal email addresses will not be accepted.',
      passwordLabel: 'Password * (min 8 characters)', passwordPlaceholder: '••••••••',
      areasTitle: 'Areas of Interest',
      areasSubtitle: 'Select all thematic areas relevant to your institution\'s mandate.',
      horizonLabel: 'Investment Horizon', horizonPlaceholder: 'Select horizon',
      horizon1: 'Short-term (<12 months)', horizon2: 'Medium-term (1–3 years)',
      horizon3: 'Long-term (3–10 years)', horizon4: 'Infrastructure / Patient Capital (10+ years)',
      complianceTitle: 'Compliance Acknowledgement',
      complianceBody: 'Access to this platform\'s restricted content constitutes receipt of material non-public information relevant to sovereign capital market operations. By proceeding, you confirm your institution\'s compliance with applicable securities regulations.',
      complianceCheck: 'I confirm that I am an authorised representative of a regulated institutional entity and that my access complies with applicable securities and financial services regulations.',
      ndaCheck: 'I acknowledge that information accessed through this platform is confidential and may not be redistributed without prior written consent.',
      complianceNote: 'This platform complies with EU GDPR, Senegalese Law on Personal Data Protection (Loi n° 2008-12), and applicable FATF standards.',
      reviewTitle: 'Review & Submit',
      reviewInstitution: 'Institution', reviewCountry: 'Country', reviewAum: 'AUM',
      reviewName: 'Name', reviewTitleField: 'Title', reviewRole: 'Role',
      reviewEmail: 'Email', reviewAreas: 'Focus Areas', reviewHorizon: 'Horizon',
      reviewCompliance: '✓ Compliance acknowledged · ✓ Confidentiality accepted',
      submitBtn: 'Submit Access Request', submittingBtn: 'Submitting…',
      backBtn: 'Back', continueBtn: 'Continue',
      alreadyHaveAccess: 'Already have access?', signInLink: 'Sign In',
      area1: 'Energy & Natural Resources', area2: 'Infrastructure Finance',
      area3: 'RWA & Digital Assets', area4: 'Mining & Commodities',
      area5: 'Digital Settlement & Stablecoins', area6: 'Sovereign Debt & Blended Finance',
      area7: 'ECOWAS Regional Integration', area8: 'ESG & Impact Finance',
      role1: 'Portfolio Manager / CIO', role2: 'Investment Analyst',
      role3: 'Sovereign Advisory Mandates', role4: 'Development Finance Institution',
      role5: 'Government / Ministry Official', role6: 'Legal & Compliance Counsel',
      role7: 'Academic / Research Institution', role8: 'Other Institutional Role',
      instType1: 'Pension Fund / Insurance Company', instType2: 'Asset Management Firm',
      instType3: 'Commercial / Investment Bank', instType4: 'Development Finance Institution (DFI)',
      instType5: 'Multilateral Organisation', instType6: 'Government / Sovereign Entity',
      instType7: 'Family Office / Endowment', instType8: 'Research / Policy Institution',
      instType9: 'Other',
    },
  },

  fr: {
    nav: {
      home: 'Accueil', whySenegal: 'Pourquoi le Sénégal', sectors: 'Secteurs', rwa: 'ARR & Numérique',
      partnerships: 'Partenariats', insights: 'Analyses', leadership: 'Leadership',
      login: 'Connexion', signIn: 'Se connecter',
      myPortal: 'Mon Portail', dealFlowIntelligence: 'Intelligence Deal Flow',
      premiumReports: 'Rapports Premium', signOut: 'Déconnexion', authenticated: 'Authentifié',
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
      body: 'La combinaison de stabilité politique, d\'état de droit constitutionnel, de positionnement géographique atlantique et d\'actifs pétroliers désormais en production du Sénégal crée un profil d\'investissement souverain sans égal en Afrique subsaharienne. Le cadre d\'intégration CEDEAO étend cette logique à un bloc de plus de 800 Md$ de PIB nominal combiné (plus de 1 300 Md$ en PPA).',
      cta: 'Lire l\'Analyse Géopolitique Complète',
      stat1Label: 'Indice de Stabilité Politique', stat1Value: 'Tier 1', stat1Sub: 'Classement Afrique de l\'Ouest',
      stat2Label: 'Perspective de Crédit Souverain', stat2Value: 'B+ / B1', stat2Sub: 'S&P / Moody\'s — stabilisation budgétaire en cours',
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
      signupHeading: 'Demande d\'Accès Institutionnel', signupSub: 'Créez votre compte pour accéder à l\'intelligence premium.', signupBtn: 'Créer un Compte Institutionnel',
      forgotHeading: 'Réinitialiser les Identifiants', forgotSub: 'Entrez votre email institutionnel pour recevoir les instructions de réinitialisation.', forgotBtn: 'Envoyer les Instructions',
      leftPanelTitle: 'Portail d\'Intelligence Investissement Souverain',
      leftPanelDesc: 'Accédez à la recherche institutionnelle sur les opportunités d\'investissement au Sénégal et en CEDEAO, les structures d\'actifs réels et les cadres de règlement numérique.',
      feature1: 'Intelligence sur les Flux de Transactions', feature2: 'Modèles de Structuration ARR & Tokenisation',
      feature3: 'Documents sur le Cadre de Règlement Numérique', feature4: 'Dossiers d\'Investisseurs Institutionnels', feature5: 'Rapports de Recherche Premium en PDF',
      returnToPlatform: 'Retour à la Plateforme', signInTab: 'Connexion',
      securePortalLabel: 'Portail Sécurisé', passwordResetLabel: 'Réinitialisation du Mot de Passe',
      fullNameLabel: 'Nom Complet', fullNamePlaceholder: 'Votre nom complet',
      institutionLabel: 'Institution', institutionPlaceholder: 'Nom de votre institution ou fonds',
      processing: 'Traitement…', backToSignIn: '← Retour à la Connexion',
      successReset: 'Les instructions de réinitialisation ont été envoyées à votre email institutionnel. Veuillez vérifier votre boîte de réception.',
      successSignup: 'Compte créé. Veuillez vérifier votre email pour valider votre compte avant de vous connecter.',
      errorInvalidCredentials: 'Email ou mot de passe invalide. Veuillez vérifier vos identifiants.',
      errorPasswordLength: 'Le mot de passe doit contenir au moins 8 caractères.',
    },
    footer: {
      tagline: 'Sénégal Capital Intelligence — Recherche d\'Investissement Souverain',
      disclaimer: 'Cette plateforme fournit un contenu analytique et informatif pour les publics institutionnels. Rien ici ne constitue un conseil financier, juridique ou en investissement.',
      copyright: '© 2026 Sénégal Capital Intelligence. Tous droits réservés.',
      platformLabel: 'Plateforme', intelligenceLabel: 'Portail d\'Intelligence',
      linkHome: 'Accueil', linkWhySenegal: 'Pourquoi le Sénégal', linkSectors: 'Secteurs Stratégiques', linkRwa: 'ARR & Numérique', linkPartnerships: 'Partenariats', linkLeadership: 'Leadership',
      intelDealFlow: 'Intelligence Transactionnelle', intelRwaModels: 'Modèles de Structuration ARR', intelDigitalSettlement: 'Cadre de Règlement Numérique', intelDossiers: 'Dossiers Investisseurs', intelPremiumReports: 'Rapports Premium',
      privacyPolicy: 'Politique de Confidentialité', termsOfUse: 'Conditions d\'Utilisation', institutionalAccess: 'Accès Institutionnel',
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
      pillar3Body: 'Le Sénégal est désormais une économie productrice d\'hydrocarbures. Le champ de Sangomar a atteint sa première production en juin 2024, à environ 100 000 barils par jour, tandis que le projet GNL Greater Tortue Ahmeyim (GTA) est entré en phase de production et d\'exportation. L\'engagement stratégique vers une transition énergétique gérée positionne le Sénégal à la fois comme exportateur d\'hydrocarbures et destination d\'investissement en énergie renouvelable.',
      pillar4Title: 'Dividende Démographique',
      pillar4Body: 'Avec 75% de la population de moins de 35 ans, le Sénégal possède une main-d\'œuvre jeune et en urbanisation rapide. Les implications de productivité, combinées à une littératie numérique croissante et une culture entrepreneuriale, constituent un moteur de croissance structurel à long terme.',
      pillar5Title: 'Intégration CEDEAO & Nexus Régional',
      pillar5Body: 'En tant que membre fondateur de la CEDEAO et hôte d\'institutions panafricaines clés, le Sénégal fonctionne comme un nexus politique régional. L\'intégration monétaire UEMOA, le Schéma de Libéralisation du Commerce de la CEDEAO et le rôle de Dakar étendent l\'influence du Sénégal au-delà de ses frontières nationales.',
      pillar6Title: 'Infrastructure Institutionnelle & Financière',
      pillar6Body: 'La BRVM, l\'architecture monétaire BCEAO et les partenariats de financement du développement établis avec la BAD, la Banque mondiale et les prêteurs bilatéraux fournissent un cadre institutionnel mature pour l\'investissement structuré.',
      ecowasLabel: 'Cadre d\'Intégration CEDEAO',
      ecowasTitle: 'La Logique d\'Investissement CEDEAO',
      ecowasBody1: 'Le dossier d\'investissement du Sénégal est amplifié par sa position au sein de la Communauté Économique des États de l\'Afrique de l\'Ouest (CEDEAO), un bloc économique de 15 nations représentant un PIB combiné d\'environ 800 milliards de dollars en valeur nominale — plus de 1 300 milliards de dollars en parité de pouvoir d\'achat — et une base de consommateurs de plus de 420 millions de personnes.',
      ecowasBody2: 'Les investisseurs institutionnels accédant au Sénégal obtiennent une exposition implicite aux chaînes de valeur régionales, aux corridors de transit et aux dynamiques d\'intégration économique.',
      ecowasStat1Label: 'PIB Combiné', ecowasStat1Value: '800Md$+', ecowasStat1Sub: 'Nominal — plus de 1 300Md$ en PPA, bloc CEDEAO 15 nations',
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
      sovereigntyLabel: 'Tokenisation & Développement Souverain',
      sovereigntyTitle: 'La Promesse Transformatrice de la Tokenisation pour la Souveraineté Ouest-Africaine',
      sovereigntyBody: 'La tokenisation des actifs du monde réel représente bien plus qu\'une innovation financière — c\'est un chemin structurel vers la souveraineté économique, l\'indépendance financière et le développement équitable pour le Sénégal et la région CEDEAO. En convertissant les actifs physiques en instruments numériques programmables, les nations ouest-africaines acquièrent un contrôle sans précédent sur leurs propres ressources, processus de formation du capital et mécanismes de distribution des revenus.',
      sov1Title: 'Libération de la Liquidité & Accès au Capital',
      sov1Body: 'La tokenisation libère la liquidité piégée dans des classes d\'actifs illiquides — infrastructures, immobilier, concessions minières et chaînes de valeur agricoles. La propriété fractionnée permet aux actifs sénégalais et de la CEDEAO d\'attirer du capital mondial à grande échelle tout en conservant le contrôle domestique sur la gouvernance des actifs. Cela représente un passage fondamental de la dépendance au financement du développement étranger vers une formation de capital auto-dirigée.',
      sov2Title: 'Nouveaux Instruments Financiers & Souveraineté des Marchés',
      sov2Body: 'Les structures d\'actifs numériques permettent la création d\'instruments financiers entièrement nouveaux calibrés aux réalités économiques ouest-africaines : tokens de règlement adossés aux matières premières, certificats de partage de revenus d\'infrastructure, tokens de rendement agricole et unités de propriété fractionnelle touristique. Ces instruments contournent les structures d\'intermédiation traditionnelles qui ont historiquement extrait une valeur disproportionnée des flux de capitaux africains.',
      sov3Title: 'Liberté Financière & Contrôle des Ressources',
      sov3Body: 'La tokenisation permet au Sénégal et aux nations de la CEDEAO de maintenir le contrôle souverain sur leurs ressources naturelles, actifs d\'infrastructure et projets de développement. La gouvernance par contrats intelligents garantit que les flux de revenus, les mécanismes de partage des bénéfices et les obligations de réinvestissement sont encodés directement dans la structure de l\'actif — éliminant l\'opacité et l\'asymétrie d\'information.',
      sov4Title: 'Partage des Revenus Communautaires & Développement Inclusif',
      sov4Body: 'Les structures de tokens programmables permettent le partage direct des revenus avec les communautés locales affectées par le développement d\'infrastructures, les opérations minières et la commercialisation agricole. Les contrats intelligents distribuent automatiquement un pourcentage des rendements aux fonds de développement communautaire et aux budgets des gouvernements locaux — créant un mécanisme transparent et équitable.',
      sov5Title: 'Indépendance & Développement Auto-Déterminé',
      sov5Body: 'La promesse ultime de la tokenisation ouest-africaine est une voie de développement définie par la région elle-même — non dictée par des conditionnalités externes, la dépendance à la politique monétaire étrangère ou des arrangements capitalistiques extractifs. En construisant une infrastructure de marché des capitaux numériques souveraine, le Sénégal se positionne comme pionnier d\'un nouveau modèle où les économies frontières exploitent la technologie pour atteindre l\'indépendance financière.',
      ctaPillar1Title: 'Indépendance Financière', ctaPillar1Desc: 'Les actifs tokenisés libèrent la formation de capital souverain — réduisant la dépendance au financement externe et construisant des réserves de richesse locales.',
      ctaPillar2Title: 'Opportunités Partagées', ctaPillar2Desc: 'La propriété fractionnée démocratise l\'investissement — permettant aux communautés, à la diaspora et aux institutions locales de participer au développement national.',
      ctaPillar3Title: 'Nouvelle Voie de Développement', ctaPillar3Desc: 'Les marchés de capitaux numériques créent une trajectoire alternative — devançant l\'infrastructure financière héritée pour une croissance plus rapide et plus équitable.',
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
      min1Name: 'Ministère des Finances & du Budget', min1Role: 'Autorité du Cadre Fiscal',
      min1Desc: 'Contrôle les cadres d\'incitations fiscales au sein du PSE, supervise les processus de marchés PPP et valide les structures de finance mixte avec les co-investisseurs multilatéraux.',
      min1M1: 'Marchés PPP', min1M2: 'Codes d\'incitations fiscales', min1M3: 'Allocation budgétaire pour les infrastructures',
      min2Name: 'APIX — Agence de Promotion des Investissements', min2Role: 'Premier Point d\'Entrée pour les IDE',
      min2Desc: 'L\'organisme gouvernemental principal pour la facilitation des investissements. L\'APIX gère le guichet unique, les concessions ZES à Diamniadio et le suivi des investisseurs.',
      min2M1: 'Gestion des concessions ZES', min2M2: 'Portail guichet unique', min2M3: 'Suivi des investisseurs',
      min3Name: 'BCEAO — Banque Centrale de l\'Afrique de l\'Ouest', min3Role: 'Autorité Monétaire & de Change',
      min3Desc: 'La stabilité du Franc CFA sous la BCEAO offre une prévisibilité monétaire rare en Afrique subsaharienne. La BCEAO réglemente également les licences fintech dans les huit États membres de l\'UEMOA.',
      min3M1: 'Stabilité du Franc CFA', min3M2: 'Licences fintech (UEMOA)', min3M3: 'Rails de paiement transfrontaliers',
      min4Name: 'BAD — Banque Africaine de Développement', min4Role: 'Finance Multilatérale de Développement',
      min4Desc: 'La plus grande banque multilatérale du continent co-investit dans l\'énergie, les transports et l\'agri-infrastructure avec des instruments d\'atténuation des risques incluant garanties et tranches de première perte.',
      min4M1: 'Garanties de première perte', min4M2: 'Co-financement d\'infrastructure', min4M3: 'Subventions de renforcement des capacités',
      min5Name: 'IFC — Groupe de la Banque Mondiale', min5Role: 'Bras de Développement du Secteur Privé',
      min5Desc: 'Le portefeuille IFC au Sénégal couvre l\'inclusion financière, l\'agro-industrie et les énergies renouvelables. Son investissement crée un signal de bancabilité qui débloque les co-investisseurs institutionnels.',
      min5M1: 'Investissements en fonds propres', min5M2: 'Garanties de prêt', min5M3: 'Assistance technique ESG',
      min6Name: 'Afreximbank', min6Role: 'Finance d\'Exportation Panafricaine',
      min6Desc: 'Fournit du financement commercial, des facilités de crédit renouvelables et du financement structuré à l\'exportation pour les fabricants ciblant les marchés intra-africains et mondiaux.',
      min6M1: 'Facilités de crédit à l\'exportation', min6M2: 'Assurance commerce', min6M3: 'Soutien au commerce intra-africain',
      struct1Full: 'Partenariat Public-Privé', struct1Desc: 'Modèle de concession gouvernementale utilisé pour les ports, routes, infrastructures énergétiques et parcs numériques. L\'APIX gère le cadre de marchés aligné sur les normes de performance de l\'IFC.',
      struct1S1: 'Expansion du réseau énergétique', struct1S2: 'Logistique portuaire', struct1S3: 'Concessions de parcs numériques',
      struct2Full: 'Coentreprise', struct2Desc: 'Co-investissement en fonds propres avec des partenaires publics ou privés sénégalais. Courant dans la fabrication industrielle, la transformation agricole et le développement hôtelier.',
      struct2S1: 'Fabrication', struct2S2: 'Transformation agricole', struct2S3: 'Hôtellerie',
      struct3Full: 'Instruments de Finance Islamique', struct3Desc: 'Obligations souveraines et corporatives conformes à la charia, de plus en plus utilisées pour le financement d\'infrastructure. Le Sénégal a émis son premier Sukuk en 2014.',
      struct3S1: 'Obligations souveraines d\'infrastructure', struct3S2: 'Développement immobilier', struct3S3: 'Finance commerciale',
      struct4Full: 'Finance Mixte', struct4Desc: 'Le capital concessionnel des IFD (IFC, BAD, USAID) dé-risque l\'investissement privé par des tranches de première perte et des garanties. Structure standard pour l\'infrastructure climatique.',
      struct4S1: 'Énergie renouvelable', struct4S2: 'Éco-tourisme', struct4S3: 'Agri-finance',
      legCategory: 'Organismes Régionaux & Continentaux',
      leg1Name: 'BOAD', leg1FullName: 'Banque Ouest-Africaine de Développement',
      leg1Role: 'Banque régionale de développement fournissant un financement à long terme pour les projets de développement publics et privés à travers les États membres de l\'UEMOA.',
      leg1Alignment: 'Co-financement d\'infrastructure, garanties de finance mixte, prêts au développement agricole',
      leg2Name: 'Commission CEDEAO', leg2FullName: 'Communauté Économique des États de l\'Afrique de l\'Ouest',
      leg2Role: 'Organe d\'intégration régionale définissant les politiques commerciales, d\'investissement et d\'infrastructure à travers 15 nations d\'Afrique de l\'Ouest.',
      leg2Alignment: 'Libéralisation commerciale, protocoles d\'investissement, infrastructure transfrontalière',
      leg3Name: 'UA & ZLECAf', leg3FullName: 'Union Africaine & Zone de Libre-Échange Continentale Africaine',
      leg3Role: 'La ZLECAf, en tant que plus grande zone de libre-échange au monde par nombre de pays participants, crée le contexte politique continental dans lequel l\'intégration CEDEAO gagne en pertinence.',
      leg3Alignment: 'Libre-échange continental, facilitation des investissements, cadres de propriété intellectuelle',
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
      advisorLabel: 'Conseillers Stratégiques',
      carloSubtitle: 'Pont Capital Afrique de l\'Ouest–Asie',
      carloBio1: 'Depuis plus de deux décennies, Carlo Trotta opère à l\'intersection des relations institutionnelles ouest-africaines et des marchés de capitaux asiatiques — une position rare et très recherchée à une époque où l\'accès aux marchés frontières détermine l\'alpha.',
      carloBio2: 'Son modèle de conseil repose sur trois piliers : des relations gouvernementales profondes cultivées sur 20 ans à travers le Sénégal, la Côte d\'Ivoire et le secrétariat de la CEDEAO ; un accès direct aux marchés de capitaux via les family offices et fonds institutionnels de Hong Kong et Singapour ; et une capacité rigoureuse de structuration de transactions couvrant PPP, JV, Sukuk et finance mixte.',
      carloQuote: '«Les opportunités les plus rentables en Afrique ne sont pas cachées — elles sont inaccessibles sans la bonne architecture institutionnelle.»',
      requestSession: 'Demander une Session de Conseil',
      yearsLabel: 'Années en Afrique de l\'Ouest', yearsSub: 'Mandats de Conseil',
      servicesLabel: 'Catégories de Services', servicesTitle: 'Modèle de Conseil & Capacités',
      dossiersTitle: 'Dossiers Investisseurs',
      dossiersBody: 'Des dossiers institutionnels complets sur les décideurs clés et l\'analyse de la trajectoire politique sont disponibles pour les partenaires institutionnels vérifiés.',
      dossiersBtn: 'Accéder aux Dossiers Investisseurs',
      amarLabel: 'Conseiller Senior Banque & Fintech',
      amarSubtitle: 'Ministère des Finances — Banque & Innovation Numérique',
      amarBio1: 'Fort de 25 ans d\'expérience dans le secteur bancaire sénégalais et ouest-africain, Amar Baila Niang est une autorité reconnue à l\'intersection des institutions financières traditionnelles et de l\'innovation numérique émergente. Sa carrière comprend des postes de direction chez BNP Paribas Sénégal et 15 années de conseil auprès du Ministère des Finances en matière de politique bancaire et de stratégie fintech numérique.',
      amarBio2: 'Actuellement membre du Conseil d\'Administration de la Banque Islamique du Sénégal, M. Niang entretient des relations de conseil actives avec la BCEAO (Banque Centrale des États de l\'Afrique de l\'Ouest) et la BOAD (Banque Ouest Africaine de Développement), fournissant des orientations stratégiques sur l\'innovation monétaire, la modernisation réglementaire et l\'intégration des solutions fintech dans l\'architecture financière régionale.',
      amarQuote: '«L\'innovation financière en Afrique de l\'Ouest doit être construite sur la confiance institutionnelle et l\'alignement souverain — la technologie seule ne suffit pas.»',
      amarYearsLabel: 'Années dans la Banque & Finance', amarYearsSub: 'Sénégal & Afrique de l\'Ouest',
      collaborationTitle: 'Partenariat Stratégique',
      collaborationBody: 'Amar Baila Niang et Carlo Trotta collaborent étroitement pour apporter l\'innovation financière et l\'indépendance économique au Sénégal, avec l\'ambition partagée d\'étendre ces bénéfices à l\'Afrique de l\'Ouest et aux États membres de la CEDEAO. Leur expertise complémentaire — relations bancaires institutionnelles et accès aux marchés de capitaux internationaux — crée un pont unique entre la réforme financière souveraine et le capital d\'investissement mondial.',
      leader1Name: 'Président Bassirou Diomaye Faye', leader1Title: 'Président de la République du Sénégal',
      leader1Context: 'Élu en mars 2024, l\'administration du Président Faye a articulé un cadre « Sénégal Vision 2050 » centré sur la souveraineté économique, la gestion des revenus des hydrocarbures et l\'industrialisation accélérée. Le positionnement de son gouvernement sur la gouvernance des ressources naturelles est une variable clé pour les investisseurs institutionnels.',
      leader1Focus: 'Souveraineté économique, gouvernance des revenus pétroliers, politique industrielle',
      leader2Name: 'Premier Ministre Ousmane Sonko', leader2Title: 'Premier Ministre du Sénégal',
      leader2Context: 'Le Premier Ministre Sonko a mis l\'accent sur la mobilisation des ressources intérieures, la renégociation des contrats pétroliers et le recalibrage de l\'architecture des partenariats de développement du Sénégal. Ses positions de politique économique ont des implications directes pour les conditions d\'engagement du capital institutionnel étranger.',
      leader2Focus: 'Gouvernance des contrats de ressources, industrialisation nationale, architecture de finance du développement',
      leader3Name: 'Dr. Jean-Claude Kassi Brou (référence de poste)', leader3Title: 'Ancien Président — Commission de la CEDEAO',
      leader3Context: 'La direction de la Commission de la CEDEAO façonne l\'agenda d\'intégration régionale, le cadre de libéralisation commerciale et l\'environnement de facilitation des investissements transfrontaliers qui contextualise la position du Sénégal dans l\'écosystème régional.',
      leader3Focus: 'Intégration régionale, facilitation commerciale, agenda monétaire CEDEAO',
      leader4Name: 'Gouverneur de la BCEAO', leader4Title: 'Gouverneur — Banque Centrale des États de l\'Afrique de l\'Ouest',
      leader4Context: 'Le Gouverneur de la BCEAO supervise la politique monétaire, la réglementation bancaire et la recherche sur les monnaies numériques pour la zone UEMOA à huit nations. La stabilité monétaire et la posture réglementaire sur les actifs numériques sont des déterminants critiques de l\'environnement d\'investissement institutionnel.',
      leader4Focus: 'Politique monétaire, réglementation des actifs numériques, stabilité du système financier',
      ministersLabel: 'Cabinet du Sénégal',
      minister1Name: 'Cheikh Diba', minister1Title: 'Ministre des Finances et du Budget',
      minister1Context: 'Nommé en avril 2024, Cheikh Diba supervise le cadre budgétaire du Sénégal, la programmation des investissements publics et la gestion de la dette souveraine. Son ministère contrôle le pipeline des marchés PPP, les structures d\'incitations fiscales du PSE et la validation du co-financement avec les partenaires multilatéraux.',
      minister1Focus: 'Politique budgétaire, marchés PPP, gestion de la dette souveraine, incitations fiscales',
      minister2Name: 'Alioune Sall', minister2Title: 'Ministre de l\'Économie Numérique et des Télécommunications',
      minister2Context: 'À la tête de l\'agenda de transformation numérique du Sénégal, le Ministre Sall supervise la stratégie nationale du haut débit, le développement du cadre réglementaire fintech et l\'ambition du gouvernement de connecter un million de citoyens dans les zones reculées par satellite d\'ici 2026.',
      minister2Focus: 'Infrastructure numérique, réglementation fintech, connectivité universelle, e-gouvernement',
      minister3Name: 'Birame Soulèye Diop', minister3Title: 'Ministre de l\'Énergie, du Pétrole et des Mines',
      minister3Context: 'Le Ministre Diop gère le portefeuille d\'hydrocarbures en expansion rapide du Sénégal, incluant le projet GTA LNG et le champ pétrolier de Sangomar. Il supervise les opérations de PETROSEN, l\'application du code minier et la stratégie de transition énergétique du pays.',
      minister3Focus: 'Gouvernance des hydrocarbures, réglementation minière, transition énergétique, supervision de PETROSEN',
      minister4Name: 'Mountaga Diao', minister4Title: 'Ministre du Tourisme et de l\'Artisanat',
      minister4Context: 'Le Ministre Diao positionne le tourisme et l\'artisanat au cœur de la stratégie d\'économie bleue du Sénégal. Il supervise le développement du corridor touristique côtier de Saly-Mbour, les cadres d\'écotourisme et les programmes d\'exportation artisanale.',
      minister4Focus: 'Développement touristique, économie bleue, artisanat, économie culturelle',
      svc1Title: 'Stratégie d\'Entrée sur le Marché', svc1Desc: 'De la navigation réglementaire à l\'identification de partenaires et la cartographie des parties prenantes institutionnelles — architecture complète d\'entrée sur le marché pour les investisseurs en Afrique de l\'Ouest.',
      svc2Title: 'Origination & Structuration de Transactions', svc2Desc: 'Conseil en appels d\'offres PPP, structuration de JV, soutien à l\'émission de Sukuk et arrangement de finance mixte avec l\'IFC, la BAD et les IFD bilatérales.',
      svc3Title: 'Relations Institutionnelles', svc3Desc: 'Engagement direct avec l\'APIX, les Ministères des Finances et des Infrastructures, et les hauts responsables des États membres de la CEDEAO.',
      svc4Title: 'Représentation des Investisseurs', svc4Desc: 'Représentation sur le terrain pour les investisseurs internationaux à Hong Kong, Singapour et en Chine — navigation dans la due diligence et les approbations réglementaires.',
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
      stageOrigination: 'Origination', stageStructuring: 'Structuration', stageDueDiligence: 'Due Diligence', stageTermSheet: 'Feuille de Conditions', stageClosing: 'Clôture',
    },
    rwaModelsPage: {
      headerLabel: 'INTELLIGENCE PREMIUM', headerTitle: 'Modèles de Structuration ARR', headerDesc: 'Cadres de structuration de qualité institutionnelle pour l\'investissement en Actifs du Monde Réel au Sénégal et dans la CEDEAO. Chaque modèle comprend la cartographie réglementaire, l\'analyse de la pile de capital et l\'alignement des partenariats asiatiques.',
      backToPortal: 'Retour au Portail',
      sukukTitle: 'Structures Sukuk (Obligations Islamiques)', sukukDesc: 'Titres adossés à des actifs conformes à la charia permettant le financement d\'infrastructures et immobilier sur les marchés UEMOA. Le Sénégal a émis le premier Sukuk souverain d\'Afrique de l\'Ouest en 2014 (100 milliards FCFA).', sukukMetricLabel: 'Émission Totale Sukuk (Sénégal)', sukukMetricValue: '500Md FCFA+',
      jvTitle: 'Cadres de Coentreprise (JV)', jvDesc: 'Véhicules de co-investissement structurés associant le capital international aux partenaires opérationnels locaux. Les structures JV répondent aux exigences de contenu local du code d\'investissement sénégalais.', jvMetricLabel: 'Répartition Moyenne du Capital JV', jvMetricValue: '60/40',
      blendedTitle: 'Véhicules de Finance Mixte', blendedDesc: 'Structures de capital catalytique combinant le financement concessionnel des IFD avec des rendements commerciaux. Les facilités de finance mixte de l\'IFC et de la BAD réduisent les risques des projets d\'infrastructure sénégalais.', blendedMetricLabel: 'Ratio d\'Effet de Levier (Concessionnel:Commercial)', blendedMetricValue: '1:4',
      tokenizedTitle: 'Structures ARR Tokenisées', tokenizedDesc: 'Titres numériques représentant la propriété fractionnée d\'actifs physiques — immobilier, concessions minières, terres agricoles. La tokenisation permet une liquidité 24/7 sur le marché secondaire et la distribution programmable de dividendes.', tokenizedMetricLabel: 'Marché ARR Projeté (Afrique, 2030)', tokenizedMetricValue: '50Md$+',
      revBondTitle: 'Obligations de Revenus d\'Infrastructure', revBondDesc: 'Instruments de financement de projets adossés aux flux de revenus des routes à péage, ports ou énergie. Les concessions d\'autoroutes du Sénégal et l\'aéroport AIBD génèrent des flux de trésorerie prévisibles.', revBondMetricLabel: 'Fourchette Moyenne de Coupon', revBondMetricValue: '6,5–9,2%',
      suitSovereign: 'Émetteurs souverains', suitInfraSPV: 'SPV d\'infrastructure', suitIslamicInst: 'Investisseurs institutionnels islamiques',
      suitDFI: 'IFD & agences bilatérales', suitPE: 'Fonds de capital-investissement', suitStrategic: 'Investisseurs corporatifs stratégiques',
      suitPension: 'Fonds de pension', suitInsurance: 'Compagnies d\'assurance', suitSWF: 'Fonds souverains',
      suitDigitalFund: 'Fonds d\'actifs numériques', suitFamilyOffice: 'Family offices', suitRetail: 'Plateformes institutionnelles de détail',
      suitFixedIncome: 'Investisseurs institutionnels obligataires', suitInfraFund: 'Fonds d\'infrastructure', suitCentralBank: 'Banques centrales',
    },
    digitalSettlementPage: {
      headerLabel: 'INTELLIGENCE PREMIUM', headerTitle: 'Cadre de Règlement Numérique', headerDesc: 'Cartographie complète des rails de paiement numérique, de l\'intégration CBDC et de l\'infrastructure de règlement blockchain pour l\'investissement institutionnel au Sénégal et dans l\'UEMOA.',
      backToPortal: 'Retour au Portail', institutionalImplications: 'IMPLICATIONS INSTITUTIONNELLES',
      cbdcTitle: 'Intégration CBDC — Franc CFA Numérique BCEAO', cbdcBody: 'La BCEAO pilote un Franc CFA numérique (e-CFA) dans le cadre de sa stratégie de modernisation monétaire 2025. L\'e-CFA permettrait le règlement programmable, la compensation transfrontalière en temps réel au sein de l\'UEMOA.', cbdcStatus: 'Phase Pilote — Bac à sable réglementaire actif',
      cbdcImp1: 'La monnaie programmable permet la distribution automatique de dividendes pour les actifs tokenisés', cbdcImp2: 'Réduit le règlement T+3 à quasi-instantané pour les transferts interbancaires', cbdcImp3: 'S\'aligne avec le Projet mBridge de la BRI pour l\'interopérabilité CBDC transfrontalière',
      stablecoinTitle: 'Rails de Règlement Stablecoin', stablecoinBody: 'Les stablecoins adossés à l\'USD et aux matières premières offrent des alternatives de règlement de qualité institutionnelle où l\'infrastructure CBDC est encore en développement.', stablecoinStatus: 'Actif — Plusieurs pilotes au Sénégal, Côte d\'Ivoire',
      stableImp1: 'Réduction des coûts de transfert de 7-9% à moins de 1% on-chain', stableImp2: 'Solutions de custody institutionnelles via Fireblocks, Copper et Anchorage', stableImp3: 'Clarté réglementaire évoluant sous l\'Instruction N°008-2024 de la BCEAO',
      crossBorderTitle: 'Architecture de Règlement Transfrontalier', crossBorderBody: 'Le Système de Paiement et de Règlement Panafricain (PAPSS) permet des paiements transfrontaliers instantanés en monnaies locales dans 54 pays africains.', crossBorderStatus: 'En Service — 54 pays connectés',
      crossImp1: 'Élimine la friction bancaire correspondante pour les flux d\'investissement intra-africains', crossImp2: 'Permet le règlement en monnaie locale pour les marchés secondaires ARR tokenisés', crossImp3: 'Réduit le risque de règlement par le cadre de garantie AFREXIMBANK',
      smartTitle: 'Protocoles de Règlement par Contrats Intelligents', smartBody: 'Les L2 Ethereum (Polygon, Arbitrum) et les chaînes africaines dédiées fournissent une infrastructure de règlement programmable pour les transactions d\'infrastructure sénégalaises.', smartStatus: 'Développement — Adoption institutionnelle en accélération',
      smartImp1: 'Conformité automatisée au droit des affaires OHADA via règles on-chain', smartImp2: 'Gouvernance multi-signatures pour les structures JV et véhicules de finance mixte', smartImp3: 'Vérification de flux de trésorerie intégrée aux oracles pour les instruments adossés aux revenus',
      regTitle: 'Cadre Réglementaire & de Conformité', regBody: 'L\'environnement réglementaire UEMOA évolue activement pour accommoder le règlement numérique. L\'Instruction N°008-2024 de la BCEAO établit le cadre pour les services de paiement numériques.', regStatus: 'En Cours — Directives clés attendues 2025-2026',
      regImp1: 'Intégration KYC/LBC avec les systèmes d\'identité régionaux (ID biométrique CEDEAO)', regImp2: 'Exigences de custody pour les actifs numériques détenus par les investisseurs institutionnels', regImp3: 'Clarté du traitement fiscal pour les dividendes et plus-values de titres tokenisés',
    },
    investorDossiersPage: {
      headerLabel: 'INTELLIGENCE PREMIUM', headerTitle: 'Dossiers Investisseurs', headerDesc: 'Profils pays de qualité institutionnelle, analyse sectorielle et cartographie des mandats pour la prise de décision d\'investissement au Sénégal et dans la CEDEAO.',
      backToPortal: 'Retour au Portail', countryProfilesLabel: 'PROFILS PAYS', sectorBriefsLabel: 'NOTES D\'INTELLIGENCE SECTORIELLE',
      gdpLabel: 'PIB', growthLabel: 'Croissance', populationLabel: 'Population', ratingLabel: 'Notation',
      capitalOppLabel: 'Opportunité de Capital', keyPlayersLabel: 'Acteurs Clés',
      senegalName: 'Sénégal', senegalGDP: '28,4Md$ (2024)', senegalGrowth: '8,3% (2024e)', senegalPop: '18,1M', senegalRating: 'B1 (Moody\'s) / B+ (S&P)',
      senegalSectors: 'Pétrole & Gaz (Sangomar),Agriculture,Services Numériques,Tourisme,Mines',
      senegalH1: 'Champ pétrolier de Sangomar — première production atteinte en juin 2024, capacité d\'environ 100 000 b/j', senegalH2: 'Programme ZES : Diamniadio, Sandiara — incitations fiscales pour 15+ ans', senegalH3: 'Statut de hub financier régional BCEAO — Dakar comme porte d\'entrée vers l\'UEMOA',
      civName: 'Côte d\'Ivoire', civGDP: '70,0Md$ (2024)', civGrowth: '6,5% (2024e)', civPop: '28,9M', civRating: 'Ba2 (Moody\'s) / BB- (Fitch)',
      civSectors: 'Transformation du cacao,Construction,Services financiers,Énergie',
      civH1: 'Plus grande économie UEMOA — 40% du PIB régional', civH2: 'Construction du métro d\'Abidjan — contrat Alstom/Bouygues de 1,7Md$', civH3: 'Historique d\'émission d\'Eurobonds — fort appétit des investisseurs institutionnels',
      ghanaName: 'Ghana', ghanaGDP: '72,8Md$ (2024)', ghanaGrowth: '4,7% (2024e)', ghanaPop: '33,5M', ghanaRating: 'Ca (Moody\'s) — restructuration',
      ghanaSectors: 'Mines d\'or,Pétrole & Gaz,Cacao,Fintech,Immobilier',
      ghanaH1: 'Opportunités post-restructuration de dette — jeux d\'actifs en difficulté', ghanaH2: 'Transformation numérique de la Bourse du Ghana en cours', ghanaH3: 'Pénétration du mobile money 67% — plus grand écosystème fintech d\'Afrique de l\'Ouest',
      energySector: 'Énergie & Hydrocarbures', energyOverview: 'Le secteur pétrolier et gazier désormais en production du Sénégal (GNL Greater Tortue Ahmeyim en production et exportation, FPSO Sangomar en production depuis juin 2024) transforme le paysage d\'investissement. Combiné avec plus de 350 MW de capacité solaire et des plans d\'interconnexion régionale.', energyCapOpp: 'Pipeline de 12Md$+ jusqu\'en 2030', energyPlayers: 'Woodside Energy, BP, Fortesa, PETROSEN',
      agriSector: 'Agriculture & Agro-industrie', agriOverview: 'Les chaînes de valeur agricoles d\'Afrique de l\'Ouest — arachides, riz, horticulture, pêche — représentent 2 500 milliards FCFA de production annuelle pour le Sénégal seul.', agriCapOpp: 'Déficit de financement agricole de 4,2Md$ (estimation IFC)', agriPlayers: 'SODAGRI, CNCAS, Compagnie Sucrière',
      fintechSector: 'Services Financiers & Fintech', fintechOverview: 'L\'écosystème fintech UEMOA est le plus dynamique de l\'Afrique francophone. Le mobile money (Orange Money, Wave, Free Money) traite 18 000 milliards FCFA par an.', fintechCapOpp: 'Marché adressable de 2,1Md$ (2025)', fintechPlayers: 'Wave, Orange Money, NSIA, Oragroup',
    },
    premiumReportsPage: {
      headerLabel: 'INTELLIGENCE PREMIUM', headerTitle: 'Rapports Premium', headerDesc: 'Rapports de recherche institutionnelle, teasers de transactions, feuilles de conditions et documents d\'analyse sectorielle. L\'accès nécessite un statut institutionnel vérifié.',
      backToPortal: 'Retour au Portail', verificationRequired: 'Vérification Requise', verificationBody: 'Le téléchargement de documents est disponible pour les investisseurs institutionnels vérifiés. Votre statut de vérification est actuellement :',
      completeVerification: 'Compléter la vérification →', noReports: 'Aucun rapport disponible pour le moment.', noReportsBody: 'Revenez bientôt.',
    },
    portalPage: {
      headerLabel: 'Portail Investisseur', welcomePrefix: 'Bienvenue',
      institutionalPartner: 'Partenaire Institutionnel',
      verifiedLabel: 'Institutionnel Vérifié', pendingLabel: 'Vérification en Cours', rejectedLabel: 'Accès Refusé',
      verifiedBody: 'Vous avez un accès complet à tous les flux de transactions institutionnels, documents et rapports de recherche.',
      pendingBody: 'Votre vérification institutionnelle est en cours d\'examen. Un administrateur vérifiera vos identifiants sous peu.',
      rejectedBody: 'Votre demande d\'accès n\'a pas été approuvée. Veuillez nous contacter pour plus d\'informations.',
      updateApplication: 'Mettre à jour la demande',
      inquiriesTitle: 'Vos Demandes de Transaction', inquiriesSubmitted: 'soumises',
      noInquiriesTitle: 'Aucune demande pour le moment.', noInquiriesLink: 'Parcourir les Transactions →',
      documentsTitle: 'Documents Disponibles', noDocuments: 'Aucun document disponible pour le moment.',
      aiSuggestionsTitle: 'Suggestions IA', aiSuggestionsLoading: 'Génération d\'insights personnalisés…', aiSuggestionsEmpty: 'Les suggestions apparaîtront en fonction de votre activité et de votre profil.',
      quickLinksTitle: 'Liens Rapides',
      linkDealFlow: 'Intelligence des Transactions', linkSubmitProposal: 'Soumettre une Proposition', linkRwaModels: 'Modèles de Structuration ARR',
      linkDigitalSettlement: 'Cadre de Règlement Numérique', linkDossiers: 'Dossiers Investisseurs', linkPremiumReports: 'Rapports Premium', linkInsights: 'Analyses de Marché',
    },
    proposalPage: {
      headerLabel: 'SOUMISSION DE PROPOSITION', headerTitle: 'Soumettre une Proposition d\'Investissement', headerDesc: 'Soumettez des propositions de transactions, d\'appels d\'offres, de partenariats ou d\'infrastructure pour une analyse alimentée par l\'IA avec prévisions financières, évaluation des risques et intelligence contextuelle.',
      backToPortal: 'Retour au Portail',
      titleLabel: 'Titre de la Proposition', titlePlaceholder: 'ex. Installation de Transformation en Aval de Sangomar',
      sectorLabel: 'Secteur', sectorPlaceholder: 'Sélectionnez un secteur',
      typeLabel: 'Type de Proposition', typePlaceholder: 'Sélectionnez un type',
      countryLabel: 'Pays Cible', countryPlaceholder: 'ex. Sénégal',
      summaryLabel: 'Résumé Exécutif', summaryPlaceholder: 'Aperçu bref de l\'opportunité d\'investissement (2-3 phrases)',
      detailLabel: 'Description Détaillée', detailPlaceholder: 'Description complète incluant le contexte de marché et la proposition de valeur',
      capitalLabel: 'Besoin en Capital', capitalPlaceholder: 'ex. 15M$–25M$',
      returnLabel: 'Rendement Cible', returnPlaceholder: 'ex. 14-18% TRI',
      timelineLabel: 'Calendrier', timelinePlaceholder: 'ex. 24-36 mois',
      tagsLabel: 'Tags (séparés par des virgules)', tagsPlaceholder: 'ex. infrastructure, PPP, énergie',
      submitBtn: 'Soumettre la Proposition', submittingBtn: 'Soumission en cours…', saveDraft: 'Enregistrer comme Brouillon',
      aiAnalysis: 'Analyse IA', aiAnalyzing: 'Analyse de la proposition…',
      enrichData: 'Enrichir avec des Données Économiques', enriching: 'Récupération des données…',
      riskAssessment: 'Évaluation des Risques', financialForecast: 'Prévisions Financières',
      irrLabel: 'TRI Estimé', npvLabel: 'VAN Estimée', paybackLabel: 'Période de Récupération',
      lowRisk: 'Faible', medRisk: 'Moyen', highRisk: 'Élevé',
      successSubmit: 'Proposition soumise avec succès !', successDraft: 'Brouillon enregistré avec succès !',
      worldBankData: 'Données Banque Mondiale', imfData: 'Prévisions FMI',
      typeDeal: 'Transaction', typeTender: 'Appel d\'Offres', typePartnership: 'Partenariat', typeInfrastructure: 'Infrastructure',
    },
    accessRequestPage: {
      title: 'Demande d\'Accès Institutionnel',
      subtitle: 'Complétez ce formulaire structuré pour demander un accès vérifié à la plateforme Sénégal Capital Intelligence.',
      returnToPlat: 'Retour à la Plateforme',
      submittedTitle: 'Demande d\'Accès Soumise',
      submittedBody: 'Votre demande d\'accès institutionnel a été soumise pour examen. Veuillez vérifier votre e-mail pour confirmer votre compte.',
      submittedVerify: 'Notre équipe vérifiera vos identifiants et approuvera votre niveau d\'accès sous 2 jours ouvrables.',
      submittedGoToSignIn: 'Aller à la Connexion',
      step1: 'Organisation', step2: 'Rôle & Mandat', step3: 'Domaines d\'Intérêt', step4: 'Conformité', step5: 'Soumission',
      orgDetailsTitle: 'Détails de l\'Organisation',
      instNameLabel: 'Nom de l\'Institution *', instNamePlaceholder: 'ex. BOAD, IFC Afrique subsaharienne',
      instTypeLabel: 'Type d\'Institution *', instTypePlaceholder: 'Sélectionnez le type d\'institution',
      countryLabel: 'Pays d\'Enregistrement *', countryPlaceholder: 'ex. France, Sénégal, USA',
      aumLabel: 'AUM / Taille du Portefeuille', aumPlaceholder: 'ex. USD 500M–1Md',
      roleTitle: 'Rôle & Mandat',
      firstNameLabel: 'Prénom *', firstNamePlaceholder: 'Prénom',
      lastNameLabel: 'Nom de Famille *', lastNamePlaceholder: 'Nom',
      profTitleLabel: 'Titre Professionnel', profTitlePlaceholder: 'ex. Directeur des Marchés Émergents',
      roleCatLabel: 'Catégorie de Rôle *', roleCatPlaceholder: 'Sélectionnez votre rôle',
      instEmailLabel: 'Email Institutionnel *', instEmailPlaceholder: 'nom@institution.com',
      instEmailNote: 'Les adresses e-mail personnelles ne sont pas acceptées.',
      passwordLabel: 'Mot de passe * (min 8 caractères)', passwordPlaceholder: '••••••••',
      areasTitle: 'Domaines d\'Intérêt',
      areasSubtitle: 'Sélectionnez tous les domaines thématiques pertinents pour le mandat de votre institution.',
      horizonLabel: 'Horizon d\'Investissement', horizonPlaceholder: 'Sélectionnez l\'horizon',
      horizon1: 'Court terme (<12 mois)', horizon2: 'Moyen terme (1–3 ans)',
      horizon3: 'Long terme (3–10 ans)', horizon4: 'Infrastructure / Capital Patient (10+ ans)',
      complianceTitle: 'Attestation de Conformité',
      complianceBody: 'L\'accès au contenu restreint de cette plateforme constitue la réception d\'informations non publiques matérielles relatives aux opérations des marchés de capitaux souverains. En continuant, vous confirmez la conformité de votre institution aux réglementations applicables.',
      complianceCheck: 'Je confirme être un représentant autorisé d\'une entité institutionnelle réglementée et que mon accès est conforme aux réglementations applicables en matière de valeurs mobilières et de services financiers.',
      ndaCheck: 'Je reconnais que les informations accessibles via cette plateforme sont confidentielles et ne peuvent être redistribuées sans consentement écrit préalable.',
      complianceNote: 'Cette plateforme est conforme au RGPD de l\'UE, à la Loi sénégalaise sur la Protection des Données Personnelles (Loi n° 2008-12) et aux normes GAFI applicables.',
      reviewTitle: 'Révision & Soumission',
      reviewInstitution: 'Institution', reviewCountry: 'Pays', reviewAum: 'AUM',
      reviewName: 'Nom', reviewTitleField: 'Titre', reviewRole: 'Rôle',
      reviewEmail: 'Email', reviewAreas: 'Domaines d\'Intérêt', reviewHorizon: 'Horizon',
      reviewCompliance: '✓ Conformité attestée · ✓ Confidentialité acceptée',
      submitBtn: 'Soumettre la Demande d\'Accès', submittingBtn: 'Soumission en cours…',
      backBtn: 'Retour', continueBtn: 'Continuer',
      alreadyHaveAccess: 'Déjà un accès ?', signInLink: 'Se Connecter',
      area1: 'Énergie & Ressources Naturelles', area2: 'Finance d\'Infrastructure',
      area3: 'ARR & Actifs Numériques', area4: 'Mines & Matières Premières',
      area5: 'Règlement Numérique & Stablecoins', area6: 'Dette Souveraine & Finance Mixte',
      area7: 'Intégration Régionale CEDEAO', area8: 'ESG & Finance d\'Impact',
      role1: 'Gestionnaire de Portefeuille / DI', role2: 'Analyste en Investissement',
      role3: 'Mandats de Conseil Souverain', role4: 'Institution de Finance du Développement',
      role5: 'Responsable Gouvernemental / Ministériel', role6: 'Conseil Juridique & Conformité',
      role7: 'Institution Académique / de Recherche', role8: 'Autre Rôle Institutionnel',
      instType1: 'Fonds de Pension / Compagnie d\'Assurance', instType2: 'Société de Gestion d\'Actifs',
      instType3: 'Banque Commerciale / d\'Investissement', instType4: 'Institution de Finance du Développement (IFD)',
      instType5: 'Organisation Multilatérale', instType6: 'Gouvernement / Entité Souveraine',
      instType7: 'Family Office / Fondation', instType8: 'Institution de Recherche / Politique',
      instType9: 'Autre',
    },
  },

  zh: {
    nav: {
      home: '首页', whySenegal: '为何选择塞内加尔', sectors: '战略行业', rwa: '实物资产与数字化',
      partnerships: '机构合作', insights: '深度研究', leadership: '领导力',
      login: '登录', signIn: '登录系统',
      myPortal: '我的门户', dealFlowIntelligence: '交易流情报',
      premiumReports: '高级报告', signOut: '退出登录', authenticated: '已认证',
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
      body: '塞内加尔政治稳定、宪法法治、大西洋地理位置以及已投产的油气资产，创造了撒哈拉以南非洲无可匹敌的主权投资特征。西非经共体一体化框架将这一逻辑延伸至名义GDP超过8000亿美元（按购买力平价计算超过1.3万亿美元）的经济集团。',
      cta: '阅读完整地缘政治分析',
      stat1Label: '政治稳定指数', stat1Value: '第一梯队', stat1Sub: '西非排名',
      stat2Label: '主权信用展望', stat2Value: 'B+ / B1', stat2Sub: '标普 / 穆迪——财政稳定化进行中',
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
      signupHeading: '申请机构访问权限', signupSub: '创建您的账户以访问高级情报。', signupBtn: '创建机构账户',
      forgotHeading: '重置凭证', forgotSub: '输入您的机构邮箱以接收重置说明。', forgotBtn: '发送重置说明',
      leftPanelTitle: '主权级投资情报门户',
      leftPanelDesc: '访问塞内加尔和西非经共体投资机会的机构研究、实物资产结构和数字结算框架。',
      feature1: '交易流情报与管道追踪', feature2: '实物资产与代币化结构模型',
      feature3: '稳定币与数字结算框架文件', feature4: '机构投资者档案', feature5: '高级PDF研究报告',
      returnToPlatform: '返回平台', signInTab: '登录',
      securePortalLabel: '安全门户', passwordResetLabel: '密码重置',
      fullNameLabel: '全名', fullNamePlaceholder: '您的全名',
      institutionLabel: '机构', institutionPlaceholder: '您的机构或基金名称',
      processing: '处理中…', backToSignIn: '← 返回登录',
      successReset: '重置说明已发送到您的机构邮箱。请检查您的收件箱。',
      successSignup: '账户已创建。请检查您的邮箱以验证账户后再登录。',
      errorInvalidCredentials: '邮箱或密码无效。请检查您的凭证。',
      errorPasswordLength: '密码必须至少8个字符。',
    },
    footer: {
      tagline: '塞内加尔资本情报——主权级投资研究',
      disclaimer: '本平台为机构受众提供分析和信息内容。本文不构成任何财务、法律或投资建议。',
      copyright: '© 2026 塞内加尔资本情报。保留所有权利。',
      platformLabel: '平台', intelligenceLabel: '情报门户',
      linkHome: '首页', linkWhySenegal: '为何选择塞内加尔', linkSectors: '战略行业', linkRwa: '实物资产与数字化', linkPartnerships: '机构合作', linkLeadership: '领导力',
      intelDealFlow: '交易流情报', intelRwaModels: '实物资产结构化模型', intelDigitalSettlement: '数字结算框架', intelDossiers: '投资者档案', intelPremiumReports: '高级报告',
      privacyPolicy: '隐私政策', termsOfUse: '使用条款', institutionalAccess: '机构访问',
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
      pillar3Title: '油气财富与能源转型', pillar3Body: '塞内加尔现已成为油气生产国。Sangomar油田于2024年6月实现首次产油，日产能约10万桶；Greater Tortue Ahmeyim (GTA) 液化天然气项目已进入生产与出口阶段。稳健的能源转型战略使塞内加尔同时成为油气出口国和可再生能源投资目的地。',
      pillar4Title: '人口红利', pillar4Body: '75%的人口在35岁以下，塞内加尔拥有年轻且快速城市化的劳动力。',
      pillar5Title: '西非经共体一体化与区域中心', pillar5Body: '作为西非经共体创始成员和泛非重要机构所在地，塞内加尔是区域政策中心。',
      pillar6Title: '制度与金融基础设施', pillar6Body: 'BRVM、BCEAO货币架构以及与非洲开发银行、世界银行的成熟发展融资伙伴关系提供了成熟的制度框架。',
      ecowasLabel: '西非经共体一体化框架',
      ecowasTitle: '西非经共体投资逻辑',
      ecowasBody1: '塞内加尔的投资论题因其在西非经共体（15个国家的经济集团，名义合计GDP约8000亿美元、按购买力平价计算超过1.3万亿美元，消费者基础超过4.2亿人）中的位置而得到增强。',
      ecowasBody2: '进入塞内加尔的机构投资者可隐性获得区域价值链、过境走廊和经济一体化动态的敞口。',
      ecowasStat1Label: '合计GDP', ecowasStat1Value: '8000亿美元+', ecowasStat1Sub: '名义值——按购买力平价超1.3万亿美元，西非经共体15国集团',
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
      sovereigntyLabel: '代币化与主权发展',
      sovereigntyTitle: '代币化对西非主权的变革性承诺',
      sovereigntyBody: '实物资产的代币化远不止是一项金融创新——它是通往经济主权、金融独立和塞内加尔及更广泛西非经共体地区公平发展的结构性路径。通过将实物资产转化为可编程数字工具，西非国家获得了对自身资源、资本形成过程和收入分配机制前所未有的控制权。',
      sov1Title: '流动性解放与资本准入',
      sov1Body: '代币化释放了困在非流动资产类别中的流动性——基础设施、房地产、矿业特许权和农业价值链。分额所有权使塞内加尔和西非经共体资产能够大规模吸引全球资本，同时保持对资产治理的国内控制。这代表了从依赖外国发展融资向自主资本形成的根本转变，二级市场提供了前沿市场资产此前无法获得的持续价格发现和退出选择权。',
      sov2Title: '新金融工具与市场主权',
      sov2Body: '数字资产结构能够创造全新的金融工具，校准适应西非经济现实：大宗商品支撑的结算代币、基础设施收入分享证书、农业收益代币和旅游分额所有权单位。这些工具绕过了历来从非洲资本流中提取不成比例价值的传统中介结构，以透明、可编程和可审计的链上机制取而代之。',
      sov3Title: '金融自由与资源控制',
      sov3Body: '代币化使塞内加尔和西非经共体国家能够保持对自然资源、基础设施资产和发展项目的主权控制。智能合约驱动的治理确保收入流、利润分享机制和再投资义务直接编码在资产结构中——消除了历来外国资源开采安排中的不透明性和信息不对称。国家成为自身资本市场的建设者，而非外部主导金融体系中的价格接受者。',
      sov4Title: '社区收入共享与包容性发展',
      sov4Body: '可编程代币结构使基础设施开发、矿业运营和农业商业化影响到的当地社区能够直接分享收入。智能合约可以自动将资产回报的一定比例分配给社区发展基金、地方政府预算和社会基础设施计划——创造透明、负责任和公平的机制，确保经济增长转化为广泛的福利改善。',
      sov5Title: '独立与自主发展道路',
      sov5Body: '西非代币化的终极承诺是由该地区自身定义的发展道路——不受外部条件约束、不依赖外国货币政策、不受掠夺性资本安排的支配。通过建设主权数字资本市场基础设施，塞内加尔将自己定位为新模式的先驱：前沿经济体利用技术实现金融独立，按自己的条件吸引投资，并将其资源、劳动力和战略地理位置创造的价值留在自己的边界内，造福自己的公民。',
      ctaPillar1Title: '金融独立', ctaPillar1Desc: '代币化资产释放主权资本形成——减少对外部融资的依赖，构建本地财富池。',
      ctaPillar2Title: '共享机遇', ctaPillar2Desc: '分额所有权使投资民主化——让社区、侨民和本地机构参与国家发展。',
      ctaPillar3Title: '全新发展道路', ctaPillar3Desc: '数字资本市场创造替代路径——跨越传统金融基础设施，实现更快速、更公平的增长。',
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
      min1Name: '财政与预算部', min1Role: '财政框架管理机构',
      min1Desc: '控制PSE内的税收激励框架，监督PPP采购流程，并签署与多边共同投资者的混合融资结构。SEZ税收优惠的关键接口。',
      min1M1: 'PPP采购', min1M2: '税收激励法规', min1M3: '基础设施预算分配',
      min2Name: 'APIX — 投资促进署', min2Role: 'FDI首要入口',
      min2Desc: '处理投资便利化的主要政府机构。APIX管理一站式服务平台、Diamniadio经济特区特许权和投资者后续服务。',
      min2M1: '经济特区特许管理', min2M2: '一站式服务门户', min2M3: '投资者后续服务',
      min3Name: 'BCEAO — 西非中央银行', min3Role: '货币与汇率管理机构',
      min3Desc: 'BCEAO管理下的CFA法郎稳定性提供了撒哈拉以南非洲罕见的货币可预测性。BCEAO还监管UEMOA八个成员国的金融科技许可。',
      min3M1: 'CFA法郎稳定', min3M2: '金融科技许可（UEMOA）', min3M3: '跨境支付轨道',
      min4Name: '非洲开发银行', min4Role: '多边发展融资',
      min4Desc: '非洲最大的多边开发银行在能源、交通和农业基础设施领域进行共同投资，提供包括担保和优先损失份额在内的风险缓解工具。',
      min4M1: '优先损失担保', min4M2: '基础设施联合融资', min4M3: '能力建设赠款',
      min5Name: 'IFC — 世界银行集团', min5Role: '私营部门发展部门',
      min5Desc: 'IFC在塞内加尔的投资组合涵盖金融包容、农业企业和可再生能源。其投资创造了解锁机构共同投资者的银行可行性信号。',
      min5M1: '直接股权投资', min5M2: '贷款担保', min5M3: 'ESG技术援助',
      min6Name: 'Afreximbank', min6Role: '泛非出口融资',
      min6Desc: '为面向非洲内部和全球市场的制造商提供贸易融资、循环信贷设施和结构化出口融资。经济特区出口走廊的关键推动者。',
      min6M1: '出口信贷设施', min6M2: '贸易保险', min6M3: '非洲内部贸易支持',
      struct1Full: '公私合作伙伴关系', struct1Desc: '用于港口、公路、能源基础设施和数字园区的政府特许经营模式。APIX管理与IFC绩效标准对齐的采购框架。',
      struct1S1: '能源电网扩展', struct1S2: '港口物流', struct1S3: '数字园区特许权',
      struct2Full: '合资企业', struct2Desc: '与塞内加尔公共或私人合作伙伴的直接股权共同投资。常见于工业制造、农产品加工和旅游区酒店开发。',
      struct2S1: '制造业', struct2S2: '农产品加工', struct2S3: '酒店业',
      struct3Full: '伊斯兰金融工具', struct3Desc: '日益用于基础设施融资的符合伊斯兰教法的主权和企业债券。塞内加尔于2014年发行了首只Sukuk——这一模式现已在区域内复制。',
      struct3S1: '主权基础设施债券', struct3S2: '房地产开发', struct3S3: '贸易融资',
      struct4Full: '混合融资', struct4Desc: '来自开发金融机构（IFC、非洲开发银行、USAID）的优惠资本通过优先损失份额和担保降低私人投资风险。气候基础设施的标准结构。',
      struct4S1: '可再生能源', struct4S2: '生态旅游', struct4S3: '农业金融',
      legCategory: '区域与大陆机构',
      leg1Name: 'BOAD', leg1FullName: '西非开发银行',
      leg1Role: '为UEMOA成员国的公共和私人发展项目提供长期融资的区域开发银行。基础设施和农业价值链项目的关键联合融资伙伴。',
      leg1Alignment: '基础设施联合融资、混合融资担保、农业发展贷款',
      leg2Name: '西非经共体委员会', leg2FullName: '西非国家经济共同体',
      leg2Role: '在15个西非国家制定贸易、投资和基础设施政策的区域一体化机构。西非经共体贸易自由化方案和投资政策框架定义了区域资本流动的监管架构。',
      leg2Alignment: '贸易自由化、投资协议、跨境基础设施',
      leg3Name: '非盟与AfCFTA', leg3FullName: '非洲联盟与非洲大陆自由贸易区',
      leg3Role: 'AfCFTA作为参与国最多的世界最大自由贸易区，创造了西非经共体一体化获得放大投资相关性的大陆政策背景。',
      leg3Alignment: '大陆自由贸易、投资便利化、知识产权框架',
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
      servicesLabel: '服务类别', servicesTitle: '顾问模式与能力',
      dossiersTitle: '投资者档案',
      dossiersBody: '关于关键决策者和政策轨迹分析的全面机构档案面向经验证的机构合作伙伴开放。',
      dossiersBtn: '访问投资者档案',
      amarLabel: '高级银行与金融科技顾问',
      amarSubtitle: '财政部——银行与数字创新',
      amarBio1: '凭借25年横跨塞内加尔和西非银行业的经验，Amar Baila Niang是传统金融机构与新兴数字创新交汇领域的公认权威。他的职业生涯包括在法国巴黎银行塞内加尔分行的高级职位，以及15年来为财政部提供银行政策和数字金融科技战略咨询。',
      amarBio2: '目前担任塞内加尔伊斯兰银行董事会成员，Niang先生与BCEAO（西非中央银行）和BOAD（西非开发银行）保持活跃的咨询关系，在货币创新、监管现代化以及金融科技解决方案融入区域金融架构方面提供战略指导。',
      amarQuote: '"西非的金融创新必须建立在机构信任和主权对齐的基础上——仅靠技术是不够的。"',
      amarYearsLabel: '银行与金融从业年数', amarYearsSub: '塞内加尔与西非',
      collaborationTitle: '战略合作',
      collaborationBody: 'Amar Baila Niang和Carlo Trotta密切合作，为塞内加尔带来金融创新和经济独立，并共同致力于将这些成果扩展到西非和西非经共体成员国。他们互补的专业能力——机构银行关系和国际资本市场准入——在主权金融改革与全球投资资本之间架起了独特的桥梁。',
      leader1Name: '总统巴西鲁·迪奥马耶·法耶', leader1Title: '塞内加尔共和国总统',
      leader1Context: '2024年3月当选，法耶总统的政府提出了以经济主权、油气收入管理和加速工业化为核心的"塞内加尔2050愿景"框架。其政府在自然资源治理和公共投资战略上的定位是机构投资者的关键变量。',
      leader1Focus: '经济主权、油气收入治理、产业政策',
      leader2Name: '总理乌斯曼·松科', leader2Title: '塞内加尔总理',
      leader2Context: '松科总理强调国内资源动员、重新谈判油气合同以及重新调整塞内加尔的发展伙伴关系架构。他的经济政策立场对外国机构资本的参与条件有直接影响。',
      leader2Focus: '资源合同治理、国内工业化、发展融资架构',
      leader3Name: '让-克洛德·卡西·布鲁博士（职位参考）', leader3Title: '前西非经共体委员会主席',
      leader3Context: '西非经共体委员会领导层塑造区域一体化议程、贸易自由化框架和跨境投资便利化环境，为塞内加尔在区域资本形成生态系统中的定位提供背景。',
      leader3Focus: '区域一体化、贸易便利化、西非经共体货币议程',
      leader4Name: 'BCEAO行长', leader4Title: '西非中央银行行长',
      leader4Context: 'BCEAO行长监督UEMOA八国区域的货币政策、银行监管和数字货币研究。货币稳定性和对数字资产的监管立场是机构投资环境的关键决定因素。',
      leader4Focus: '货币政策、数字资产监管、金融体系稳定',
      ministersLabel: '塞内加尔内阁',
      minister1Name: '谢赫·迪巴', minister1Title: '财政和预算部长',
      minister1Context: '2024年4月被任命，谢赫·迪巴负责监督塞内加尔的财政框架、公共投资规划和主权债务管理。其部门控制PPP采购管道、PSE税收优惠结构以及与多边发展伙伴的共同融资验证。',
      minister1Focus: '财政政策、PPP采购、主权债务管理、税收优惠',
      minister2Name: '阿利乌内·萨勒', minister2Title: '数字经济和电信部长',
      minister2Context: '领导塞内加尔数字化转型议程，萨勒部长监督国家宽带战略、金融科技监管框架开发，以及政府到2026年通过卫星连接偏远地区100万公民的目标。',
      minister2Focus: '数字基础设施、金融科技监管、普遍连接、电子政务',
      minister3Name: '比拉姆·苏莱耶·迪奥普', minister3Title: '能源、石油和矿业部长',
      minister3Context: '迪奥普部长管理塞内加尔快速扩张的油气组合，包括GTA液化天然气项目和Sangomar油田。他监督PETROSEN运营、矿业法规执行以及该国平衡化石燃料收入与可再生能源部署的能源转型战略。',
      minister3Focus: '油气治理、矿业监管、能源转型、PETROSEN监督',
      minister4Name: '蒙塔加·迪亚奥', minister4Title: '旅游和手工业部长',
      minister4Context: '迪亚奥部长将旅游和手工业定位在塞内加尔蓝色经济战略的核心。他监督Saly-Mbour沿海旅游走廊的发展、生态旅游框架和手工艺出口项目。',
      minister4Focus: '旅游发展、蓝色经济、手工艺、文化经济',
      svc1Title: '市场进入战略', svc1Desc: '从监管导航到合作伙伴识别和机构利益相关者映射——为西非首次投资者提供全面的市场进入架构。',
      svc2Title: '交易发起与结构化', svc2Desc: 'PPP投标咨询、合资结构化、Sukuk发行支持，以及与IFC、非洲开发银行和双边开发金融机构的混合融资安排。',
      svc3Title: '机构关系', svc3Desc: '与APIX、财政部和基础设施部以及西非经共体成员国高级官员的直接接触。',
      svc4Title: '投资者代表', svc4Desc: '为香港、新加坡和中国的国际投资者提供实地代表——协助尽职调查和监管审批。',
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
      stageOrigination: '发起', stageStructuring: '结构化', stageDueDiligence: '尽职调查', stageTermSheet: '条款清单', stageClosing: '交割',
    },
    rwaModelsPage: {
      headerLabel: '高级情报', headerTitle: '实物资产结构化模型', headerDesc: '面向塞内加尔和西非经共体实物资产投资的机构级结构化框架。每个模型包含监管映射、资本栈分析和亚洲合作对齐。',
      backToPortal: '返回门户',
      sukukTitle: 'Sukuk（伊斯兰债券）结构', sukukDesc: '符合伊斯兰教法的资产支持证券，为UEMOA市场的基础设施和房地产融资提供支持。塞内加尔于2014年发行了西非首只主权Sukuk（1000亿西非法郎）。', sukukMetricLabel: 'Sukuk总发行量（塞内加尔）', sukukMetricValue: '5000亿西非法郎+',
      jvTitle: '合资企业（JV）框架', jvDesc: '将国际资本与当地运营合作伙伴配对的结构化联合投资工具。JV结构满足塞内加尔投资法典下的当地含量要求。', jvMetricLabel: '平均JV股权分配', jvMetricValue: '60/40',
      blendedTitle: '混合融资工具', blendedDesc: '将开发金融机构的优惠资金与商业回报相结合的催化资本结构。IFC和非洲开发银行的混合融资设施降低了塞内加尔基础设施项目的风险。', blendedMetricLabel: '杠杆比率（优惠:商业）', blendedMetricValue: '1:4',
      tokenizedTitle: '代币化实物资产（RWA）结构', tokenizedDesc: '代表物理资产分额所有权的数字证券——房地产、矿业特许权、农业用地。代币化实现24/7二级市场流动性和可编程股息分配。', tokenizedMetricLabel: '预计RWA市场（非洲，2030年）', tokenizedMetricValue: '500亿美元+',
      revBondTitle: '基础设施收益债券', revBondDesc: '以收费公路、港口或能源收入流为支撑的项目融资工具。塞内加尔的高速公路特许经营权和AIBD机场产生可预测的现金流。', revBondMetricLabel: '平均票息范围', revBondMetricValue: '6.5–9.2%',
      suitSovereign: '主权发行人', suitInfraSPV: '基础设施SPV', suitIslamicInst: '伊斯兰机构投资者',
      suitDFI: '开发金融机构与双边机构', suitPE: '私募股权基金', suitStrategic: '战略企业投资者',
      suitPension: '养老基金', suitInsurance: '保险公司', suitSWF: '主权财富基金',
      suitDigitalFund: '数字资产基金', suitFamilyOffice: '家族办公室', suitRetail: '零售机构平台',
      suitFixedIncome: '固定收益机构投资者', suitInfraFund: '基础设施基金', suitCentralBank: '中央银行',
    },
    digitalSettlementPage: {
      headerLabel: '高级情报', headerTitle: '数字结算框架', headerDesc: '全面映射数字支付轨道、CBDC集成和区块链结算基础设施，服务于塞内加尔和UEMOA的机构投资。',
      backToPortal: '返回门户', institutionalImplications: '机构影响',
      cbdcTitle: 'CBDC集成——BCEAO数字西非法郎', cbdcBody: 'BCEAO（西非国家中央银行）正在试点数字西非法郎（e-CFA），作为其2025年货币现代化战略的一部分。e-CFA将实现可编程结算和UEMOA内的实时跨境清算。', cbdcStatus: '试点阶段——监管沙盒活跃',
      cbdcImp1: '可编程货币实现代币化资产的自动股息分配', cbdcImp2: '将T+3结算缩短至银行间转账近即时', cbdcImp3: '与BIS mBridge项目对齐，实现跨境CBDC互操作性',
      stablecoinTitle: '稳定币结算轨道', stablecoinBody: '美元支撑和大宗商品支撑的稳定币在CBDC基础设施仍在发展的地方提供机构级结算替代方案。', stablecoinStatus: '活跃——塞内加尔、科特迪瓦多个试点',
      stableImp1: '汇款成本从7-9%降至链上不到1%', stableImp2: '通过Fireblocks、Copper和Anchorage的机构托管解决方案', stableImp3: '监管明确性在BCEAO第008-2024号指令下演变',
      crossBorderTitle: '跨境结算架构', crossBorderBody: '泛非支付与结算系统（PAPSS）实现54个非洲国家以本币进行即时跨境支付。', crossBorderStatus: '运营中——54个国家已连接',
      crossImp1: '消除非洲内投资流的代理银行摩擦', crossImp2: '为代币化RWA二级市场实现本币结算', crossImp3: '通过AFREXIMBANK担保框架降低结算风险',
      smartTitle: '智能合约结算协议', smartBody: '以太坊L2（Polygon、Arbitrum）和专用非洲链提供可编程结算基础设施，为塞内加尔基础设施交易自动化托管和合规检查。', smartStatus: '开发中——机构采用加速',
      smartImp1: '通过链上规则自动遵守OHADA商法', smartImp2: 'JV结构和混合融资工具的多签名治理', smartImp3: '用于收入支撑工具的预言机集成现金流验证',
      regTitle: '监管与合规框架', regBody: 'UEMOA监管环境正积极演变以适应数字结算。BCEAO第008-2024号指令建立了数字支付服务框架。', regStatus: '进行中——关键指令预计2025-2026年',
      regImp1: '与区域身份系统（西非经共体生物识别ID）的KYC/AML集成', regImp2: '机构投资者持有数字资产的托管要求', regImp3: '代币化证券股息和资本利得的税务处理明确性',
    },
    investorDossiersPage: {
      headerLabel: '高级情报', headerTitle: '投资者档案', headerDesc: '机构级国家概况、行业分析和授权映射，服务于塞内加尔和西非经共体的投资决策。',
      backToPortal: '返回门户', countryProfilesLabel: '国家概况', sectorBriefsLabel: '行业情报简报',
      gdpLabel: 'GDP', growthLabel: '增长', populationLabel: '人口', ratingLabel: '评级',
      capitalOppLabel: '资本机会', keyPlayersLabel: '主要参与者',
      senegalName: '塞内加尔', senegalGDP: '284亿美元（2024年）', senegalGrowth: '8.3%（2024年预估）', senegalPop: '1810万', senegalRating: 'B1（穆迪）/ B+（标普）',
      senegalSectors: '石油天然气（Sangomar）,农业,数字服务,旅游,矿业',
      senegalH1: 'Sangomar油田——2024年6月实现首次产油，日产能约10万桶', senegalH2: '经济特区计划：Diamniadio、Sandiara——15年以上税收优惠', senegalH3: 'BCEAO区域金融枢纽地位——达喀尔作为UEMOA门户',
      civName: '科特迪瓦', civGDP: '700亿美元（2024年）', civGrowth: '6.5%（2024年预估）', civPop: '2890万', civRating: 'Ba2（穆迪）/ BB-（惠誉）',
      civSectors: '可可加工,建筑,金融服务,能源',
      civH1: '最大UEMOA经济体——占区域GDP的40%', civH2: '阿比让地铁建设——17亿美元阿尔斯通/布依格合同', civH3: '欧元债券发行记录——强劲的机构投资者需求',
      ghanaName: '加纳', ghanaGDP: '728亿美元（2024年）', ghanaGrowth: '4.7%（2024年预估）', ghanaPop: '3350万', ghanaRating: 'Ca（穆迪）——重组中',
      ghanaSectors: '金矿开采,石油天然气,可可,金融科技,房地产',
      ghanaH1: '债务重组后机会——不良资产投资', ghanaH2: '加纳证券交易所数字化转型进行中', ghanaH3: '移动支付渗透率67%——西非最大金融科技生态系统',
      energySector: '能源与油气', energyOverview: '塞内加尔已投产的石油天然气行业（Greater Tortue Ahmeyim液化天然气已进入生产与出口、Sangomar FPSO自2024年6月起投产）正在改变投资格局。结合350MW以上太阳能容量和区域互联计划，能源行业提供从上游生产到可再生基础设施的多元化敞口。', energyCapOpp: '到2030年120亿美元以上管道', energyPlayers: 'Woodside Energy, BP, Fortesa, PETROSEN',
      agriSector: '农业与农商', agriOverview: '西非的农业价值链——花生、大米、园艺、渔业——仅塞内加尔年产值就达2.5万亿西非法郎。农业资产（仓单、商品期货）的代币化实现分额机构参与。', agriCapOpp: '42亿美元农业融资缺口（IFC估计）', agriPlayers: 'SODAGRI, CNCAS, Compagnie Sucrière',
      fintechSector: '金融服务与金融科技', fintechOverview: 'UEMOA金融科技生态系统是法语非洲增长最快的。移动支付（Orange Money、Wave、Free Money）年处理18万亿西非法郎。数字银行牌照、保险科技和加密相关服务提供机构切入点。', fintechCapOpp: '21亿美元可寻址市场（2025年）', fintechPlayers: 'Wave, Orange Money, NSIA, Oragroup',
    },
    premiumReportsPage: {
      headerLabel: '高级情报', headerTitle: '高级报告', headerDesc: '机构研究报告、交易摘要、条款清单和行业分析文件。访问需要经验证的机构状态。',
      backToPortal: '返回门户', verificationRequired: '需要验证', verificationBody: '文档下载面向经验证的机构投资者开放。您当前的验证状态为：',
      completeVerification: '完成验证 →', noReports: '暂无报告可用。', noReportsBody: '请稍后再查看。',
    },
    portalPage: {
      headerLabel: '投资者门户', welcomePrefix: '欢迎',
      institutionalPartner: '机构合作伙伴',
      verifiedLabel: '已验证机构', pendingLabel: '验证待处理', rejectedLabel: '访问被拒',
      verifiedBody: '您拥有对所有机构交易流、文件和研究报告的完整访问权限。',
      pendingBody: '您的机构验证正在审核中。管理员将很快验证您的凭证。',
      rejectedBody: '您的访问请求未获批准。请联系我们了解更多信息。',
      updateApplication: '更新申请',
      inquiriesTitle: '您的交易咨询', inquiriesSubmitted: '已提交',
      noInquiriesTitle: '暂无咨询。', noInquiriesLink: '浏览交易流 →',
      documentsTitle: '可用文档', noDocuments: '暂无可用文档。',
      aiSuggestionsTitle: 'AI智能建议', aiSuggestionsLoading: '正在生成个性化洞察…', aiSuggestionsEmpty: '建议将根据您的活动和个人资料显示。',
      quickLinksTitle: '快速链接',
      linkDealFlow: '交易流情报', linkSubmitProposal: '提交提案', linkRwaModels: '实物资产结构化模型',
      linkDigitalSettlement: '数字结算框架', linkDossiers: '投资者档案', linkPremiumReports: '高级报告', linkInsights: '市场洞察',
    },
    proposalPage: {
      headerLabel: '提案提交', headerTitle: '提交投资提案', headerDesc: '提交交易、招标、合作或基础设施提案，获取AI驱动的分析、财务预测、风险评估和背景情报。',
      backToPortal: '返回门户',
      titleLabel: '提案标题', titlePlaceholder: '例如 Sangomar下游加工设施',
      sectorLabel: '行业', sectorPlaceholder: '选择行业',
      typeLabel: '提案类型', typePlaceholder: '选择类型',
      countryLabel: '目标国家', countryPlaceholder: '例如 塞内加尔',
      summaryLabel: '执行摘要', summaryPlaceholder: '投资机会的简要概述（2-3句话）',
      detailLabel: '详细描述', detailPlaceholder: '包含市场背景、竞争格局和价值主张的完整描述',
      capitalLabel: '资本需求', capitalPlaceholder: '例如 1500万-2500万美元',
      returnLabel: '目标回报', returnPlaceholder: '例如 14-18% IRR',
      timelineLabel: '时间线', timelinePlaceholder: '例如 24-36个月',
      tagsLabel: '标签（逗号分隔）', tagsPlaceholder: '例如 基础设施、PPP、能源',
      submitBtn: '提交提案', submittingBtn: '提交中…', saveDraft: '保存为草稿',
      aiAnalysis: 'AI分析', aiAnalyzing: '正在分析提案…',
      enrichData: '用经济数据丰富', enriching: '正在获取数据…',
      riskAssessment: '风险评估', financialForecast: '财务预测',
      irrLabel: '预估IRR', npvLabel: '预估NPV', paybackLabel: '回收期',
      lowRisk: '低', medRisk: '中', highRisk: '高',
      successSubmit: '提案提交成功！', successDraft: '草稿保存成功！',
      worldBankData: '世界银行数据', imfData: 'IMF预测',
      typeDeal: '交易', typeTender: '招标', typePartnership: '合作', typeInfrastructure: '基础设施',
    },
    accessRequestPage: {
      title: '机构访问申请',
      subtitle: '完成此结构化入职表单，以申请获得塞内加尔资本情报平台的验证访问权限。',
      returnToPlat: '返回平台',
      submittedTitle: '访问申请已提交',
      submittedBody: '您的机构访问申请已提交审核。请检查您的电子邮件以验证您的账户。',
      submittedVerify: '我们的团队将在2个工作日内验证您的凭证并批准您的访问级别。',
      submittedGoToSignIn: '前往登录',
      step1: '组织', step2: '角色与授权', step3: '关注领域', step4: '合规', step5: '提交',
      orgDetailsTitle: '组织详情',
      instNameLabel: '机构名称 *', instNamePlaceholder: '例如 BOAD、IFC撒哈拉以南非洲',
      instTypeLabel: '机构类型 *', instTypePlaceholder: '选择机构类型',
      countryLabel: '注册国 *', countryPlaceholder: '例如 法国、塞内加尔、美国',
      aumLabel: 'AUM / 投资组合规模', aumPlaceholder: '例如 5亿-10亿美元',
      roleTitle: '角色与授权',
      firstNameLabel: '名 *', firstNamePlaceholder: '名',
      lastNameLabel: '姓 *', lastNamePlaceholder: '姓',
      profTitleLabel: '职位', profTitlePlaceholder: '例如 新兴市场主管',
      roleCatLabel: '角色类别 *', roleCatPlaceholder: '选择您的角色',
      instEmailLabel: '机构邮箱 *', instEmailPlaceholder: 'name@institution.com',
      instEmailNote: '不接受个人电子邮件地址。',
      passwordLabel: '密码 *（至少8个字符）', passwordPlaceholder: '••••••••',
      areasTitle: '关注领域',
      areasSubtitle: '选择与您机构授权相关的所有主题领域。',
      horizonLabel: '投资期限', horizonPlaceholder: '选择期限',
      horizon1: '短期（<12个月）', horizon2: '中期（1-3年）',
      horizon3: '长期（3-10年）', horizon4: '基础设施/耐心资本（10年以上）',
      complianceTitle: '合规确认',
      complianceBody: '访问本平台的受限内容构成接收与主权资本市场运营相关的重大非公开信息。继续操作即确认您的机构符合适用的证券法规。',
      complianceCheck: '我确认我是受监管机构实体的授权代表，且我的访问符合适用的证券和金融服务法规。',
      ndaCheck: '我确认通过本平台访问的信息是保密的，未经事先书面同意不得再分发。',
      complianceNote: '本平台符合欧盟GDPR、塞内加尔个人数据保护法（2008-12号法律）和适用的FATF标准。',
      reviewTitle: '审核与提交',
      reviewInstitution: '机构', reviewCountry: '国家', reviewAum: 'AUM',
      reviewName: '姓名', reviewTitleField: '职位', reviewRole: '角色',
      reviewEmail: '邮箱', reviewAreas: '关注领域', reviewHorizon: '期限',
      reviewCompliance: '✓ 合规已确认 · ✓ 保密已接受',
      submitBtn: '提交访问申请', submittingBtn: '提交中…',
      backBtn: '返回', continueBtn: '继续',
      alreadyHaveAccess: '已有访问权限？', signInLink: '登录',
      area1: '能源与自然资源', area2: '基础设施融资',
      area3: '实物资产与数字资产', area4: '矿业与大宗商品',
      area5: '数字结算与稳定币', area6: '主权债务与混合融资',
      area7: '西非经共体区域一体化', area8: 'ESG与影响力金融',
      role1: '投资组合经理/首席投资官', role2: '投资分析师',
      role3: '主权咨询授权', role4: '开发金融机构',
      role5: '政府/部委官员', role6: '法律与合规顾问',
      role7: '学术/研究机构', role8: '其他机构角色',
      instType1: '养老基金/保险公司', instType2: '资产管理公司',
      instType3: '商业/投资银行', instType4: '开发金融机构（DFI）',
      instType5: '多边组织', instType6: '政府/主权实体',
      instType7: '家族办公室/捐赠基金', instType8: '研究/政策机构',
      instType9: '其他',
    },
  },

};

export default translations;
