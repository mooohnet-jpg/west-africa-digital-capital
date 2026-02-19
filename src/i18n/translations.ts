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
  };
  // Manifesto
  manifesto: {
    label: string;
    title: string;
    body: string;
    stat1: string;
    stat1Label: string;
    stat2: string;
    stat2Label: string;
    stat3: string;
    stat3Label: string;
  };
  // Sectors
  sectors: {
    label: string;
    title: string;
    subtitle: string;
  };
  // RWA
  rwa: {
    label: string;
    title: string;
    subtitle: string;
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
}

const translations: Record<Language, TranslationSet> = {
  en: {
    nav: {
      home: 'Home',
      whySenegal: 'Why Senegal',
      sectors: 'Sectors',
      rwa: 'RWA & Digital',
      partnerships: 'Partnerships',
      insights: 'Insights',
      leadership: 'Leadership',
      login: 'Login',
      signIn: 'Sign In',
    },
    hero: {
      kicker: 'Sovereign-Grade Investment Intelligence',
      headline: 'West Africa\'s Capital Formation Frontier',
      subheadline: 'Strategic intelligence on Senegal and ECOWAS investment opportunities — structured for institutional partners, sovereign funds, and global capital.',
      cta: 'Explore Opportunities',
      ctaSecondary: 'Request Institutional Access',
    },
    manifesto: {
      label: 'Strategic Manifesto',
      title: 'From Natural Resources to Digital Assets: Structuring the Next Phase of West African Capital Formation',
      body: 'Senegal stands at a pivotal inflection point. The convergence of confirmed hydrocarbon reserves, strategic Atlantic positioning, a young demographic dividend, and accelerating digital infrastructure creates a structural opportunity of generational scale. This platform documents, analyzes, and structures the pathways through which sovereign and institutional capital can engage with West Africa\'s emerging asset classes — from infrastructure tokenization to cross-border digital settlement frameworks.',
      stat1: '$36B',
      stat1Label: 'Projected FDI Pipeline 2024–2030',
      stat2: '15',
      stat2Label: 'ECOWAS Member Economies',
      stat3: '420M',
      stat3Label: 'Regional Consumer Base',
    },
    sectors: {
      label: 'Strategic Sectors',
      title: 'Priority Capital Allocation Themes',
      subtitle: 'Structured analysis of Senegal and ECOWAS\'s highest-conviction investment sectors for institutional allocation.',
    },
    rwa: {
      label: 'Digital Capital Formation',
      title: 'Real World Assets & Digital Infrastructure',
      subtitle: 'Analytical frameworks for tokenized infrastructure, commodity-backed structures, and digital settlement rails in West Africa.',
    },
    auth: {
      lockedTitle: 'Institutional Access Required',
      lockedBody: 'This content is available exclusively to verified institutional partners. Sign in or request credentials to access deal flow intelligence, RWA structuring models, and premium research.',
      loginBtn: 'Access Intelligence Portal',
    },
    login: {
      title: 'Intelligence Portal',
      subtitle: 'Institutional access to West Africa\'s sovereign investment data',
      emailLabel: 'Institutional Email',
      passwordLabel: 'Password',
      emailPlaceholder: 'name@institution.com',
      passwordPlaceholder: '••••••••',
      submitBtn: 'Sign In to Portal',
      forgotPassword: 'Forgot credentials?',
      requestAccess: 'Request institutional access',
      accessDisclaimer: 'Access is reserved for verified institutional investors, sovereign entities, and credentialed research organizations.',
    },
    footer: {
      tagline: 'Senegal Capital Intelligence — Sovereign-Grade Investment Research',
      disclaimer: 'This platform provides analytical and informational content for institutional audiences. Nothing herein constitutes financial, legal, or investment advice. All regulatory references are conceptual.',
      copyright: '© 2025 Senegal Capital Intelligence. All rights reserved.',
    },
  },

  fr: {
    nav: {
      home: 'Accueil',
      whySenegal: 'Pourquoi le Sénégal',
      sectors: 'Secteurs',
      rwa: 'ARR & Numérique',
      partnerships: 'Partenariats',
      insights: 'Analyses',
      leadership: 'Leadership',
      login: 'Connexion',
      signIn: 'Se connecter',
    },
    hero: {
      kicker: 'Intelligence d\'Investissement Souverain',
      headline: 'La Frontière de Formation du Capital en Afrique de l\'Ouest',
      subheadline: 'Intelligence stratégique sur les opportunités d\'investissement au Sénégal et en CEDEAO — structurée pour les partenaires institutionnels, les fonds souverains et le capital mondial.',
      cta: 'Explorer les Opportunités',
      ctaSecondary: 'Demander un Accès Institutionnel',
    },
    manifesto: {
      label: 'Manifeste Stratégique',
      title: 'Des Ressources Naturelles aux Actifs Numériques : Structurer la Prochaine Phase de Formation du Capital en Afrique de l\'Ouest',
      body: 'Le Sénégal se trouve à un point d\'inflexion pivot. La convergence de réserves d\'hydrocarbures confirmées, d\'un positionnement atlantique stratégique, d\'un dividende démographique jeune et d\'une infrastructure numérique en accélération crée une opportunité structurelle à l\'échelle générationnelle.',
      stat1: '36Md$',
      stat1Label: 'Pipeline IDE Projeté 2024–2030',
      stat2: '15',
      stat2Label: 'Économies Membres CEDEAO',
      stat3: '420M',
      stat3Label: 'Base de Consommateurs Régionale',
    },
    sectors: {
      label: 'Secteurs Stratégiques',
      title: 'Thèmes Prioritaires d\'Allocation du Capital',
      subtitle: 'Analyse structurée des secteurs d\'investissement à conviction la plus haute du Sénégal et de la CEDEAO.',
    },
    rwa: {
      label: 'Formation du Capital Numérique',
      title: 'Actifs du Monde Réel & Infrastructure Numérique',
      subtitle: 'Cadres analytiques pour l\'infrastructure tokenisée, les structures adossées aux matières premières et les rails de règlement numérique en Afrique de l\'Ouest.',
    },
    auth: {
      lockedTitle: 'Accès Institutionnel Requis',
      lockedBody: 'Ce contenu est réservé aux partenaires institutionnels vérifiés. Connectez-vous ou demandez des identifiants pour accéder aux flux de transactions et aux rapports premium.',
      loginBtn: 'Accéder au Portail',
    },
    login: {
      title: 'Portail d\'Intelligence',
      subtitle: 'Accès institutionnel aux données d\'investissement souverain en Afrique de l\'Ouest',
      emailLabel: 'Email Institutionnel',
      passwordLabel: 'Mot de passe',
      emailPlaceholder: 'nom@institution.com',
      passwordPlaceholder: '••••••••',
      submitBtn: 'Connexion au Portail',
      forgotPassword: 'Identifiants oubliés ?',
      requestAccess: 'Demander un accès institutionnel',
      accessDisclaimer: 'L\'accès est réservé aux investisseurs institutionnels vérifiés, aux entités souveraines et aux organisations de recherche accréditées.',
    },
    footer: {
      tagline: 'Sénégal Capital Intelligence — Recherche d\'Investissement Souverain',
      disclaimer: 'Cette plateforme fournit un contenu analytique et informatif pour les publics institutionnels. Rien ici ne constitue un conseil financier, juridique ou en investissement.',
      copyright: '© 2025 Sénégal Capital Intelligence. Tous droits réservés.',
    },
  },

  wo: {
    nav: {
      home: 'Kër gi',
      whySenegal: 'Ndax Senegaal',
      sectors: 'Domeen yi',
      rwa: 'ARR & Dijital',
      partnerships: 'Liggéeyantelu',
      insights: 'Xam-xam',
      leadership: 'Kuugël',
      login: 'Dugg',
      signIn: 'Dugub',
    },
    hero: {
      kicker: 'Xam-xam bu Njëkk ci Jëf-jël bu góor',
      headline: 'Senegaal ak Afrik Sowwu-Atlantic: Tëraleel Ngóor-Ngóor',
      subheadline: 'Xam-xam bu dëkk ci jëf-jël yi ci Senegaal ak CEDEAO — lëkkalees ngir ñi jëffe doom-tëraantu, doom-diwaan ak nguun bu góor ci adul yëpp.',
      cta: 'Xool Jëf-jël yi',
      ctaSecondary: 'Dëlëstu Wér ak Dëkk',
    },
    manifesto: {
      label: 'Mëngelu Estratejik',
      title: 'Ci Nataal yu Dëkk Ngir Njëkk Dijital: Teetal Waxtu bi Ëpp ci Ngóor-Ngóor wi ci Afrik Sowwu',
      body: 'Senegaal nekk ci bunt bu mak. Jëfandikoo hydrocarbure yi, dem-dem Atlantic, weer bi xaj bu xaj ak dijital bi waral jëf-jël bu mak ci fukk-fukk.',
      stat1: '$36Md',
      stat1Label: 'Piib IDE 2024–2030',
      stat2: '15',
      stat2Label: 'Doom CEDEAO yi',
      stat3: '420M',
      stat3Label: 'Ñi Jëfe ci Reewël',
    },
    sectors: {
      label: 'Domeen yu Estratejik',
      title: 'Suxali Mbëgël bu Bax',
      subtitle: 'Seetaale domeen yi ëpp ci Senegaal ak CEDEAO ngir jëf-jël.',
    },
    rwa: {
      label: 'Ngóor-ngóor Dijital',
      title: 'Njëkk yu Dëkk & Dijital',
      subtitle: 'Xam-xam ci njëkk yu tokenize, commodity ak digital settlement ci Afrik Sowwu.',
    },
    auth: {
      lockedTitle: 'Jëfandikoo Dëkk Waral',
      lockedBody: 'Baajeef bi nekk ci ñi am sàll dëkk rekk. Dugub walla dëlëstu ngir xool raportu yi.',
      loginBtn: 'Dugg Portail bi',
    },
    login: {
      title: 'Portail Xam-Xam',
      subtitle: 'Sàll ci xam-xam njëkk Afrik Sowwu',
      emailLabel: 'Email Dëkk',
      passwordLabel: 'Mottël',
      emailPlaceholder: 'tur@dëkk.com',
      passwordPlaceholder: '••••••••',
      submitBtn: 'Dugub ci Portail',
      forgotPassword: 'Mellu sant bi?',
      requestAccess: 'Dëlëstu sàll',
      accessDisclaimer: 'Sàll bi nekk ci ñi am dëkk ak soxor yi rekk.',
    },
    footer: {
      tagline: 'Senegaal Capital Intelligence — Xam-Xam Njëkk bu Dëkk',
      disclaimer: 'Baajeef bi di xam-xam rekk, du sàngal jëf-jël walla dëkk-dëkk.',
      copyright: '© 2025 Senegaal Capital Intelligence. Mbooloo yépp seen.',
    },
  },

  zh: {
    nav: {
      home: '首页',
      whySenegal: '为何选择塞内加尔',
      sectors: '战略行业',
      rwa: '实物资产与数字化',
      partnerships: '机构合作',
      insights: '深度研究',
      leadership: '领导力',
      login: '登录',
      signIn: '登录系统',
    },
    hero: {
      kicker: '主权级投资情报',
      headline: '西非资本形成的前沿阵地',
      subheadline: '针对塞内加尔和西非经共体投资机会的战略分析——专为机构合作伙伴、主权财富基金及全球资本量身定制。',
      cta: '探索投资机会',
      ctaSecondary: '申请机构访问权限',
    },
    manifesto: {
      label: '战略宣言',
      title: '从自然资源到数字资产：构建西非资本形成的下一阶段',
      body: '塞内加尔正处于历史性转折点。经证实的油气储量、大西洋战略地位、年轻的人口红利与快速发展的数字基础设施相互交汇，创造出代际规模的结构性机遇。',
      stat1: '360亿美元',
      stat1Label: '2024-2030年预测FDI规模',
      stat2: '15个',
      stat2Label: '西非经共体成员经济体',
      stat3: '4.2亿',
      stat3Label: '区域消费者基础',
    },
    sectors: {
      label: '战略行业',
      title: '优先资本配置主题',
      subtitle: '对塞内加尔和西非经共体最高确信度投资行业的结构化分析。',
    },
    rwa: {
      label: '数字资本形成',
      title: '实物资产与数字金融基础设施',
      subtitle: '西非代币化基础设施、大宗商品支撑结构及数字结算轨道的分析框架。',
    },
    auth: {
      lockedTitle: '需要机构访问权限',
      lockedBody: '此内容仅供经过认证的机构合作伙伴访问。请登录或申请凭证以获取交易流情报和高级研究报告。',
      loginBtn: '访问情报门户',
    },
    login: {
      title: '情报门户',
      subtitle: '西非主权投资数据机构访问权限',
      emailLabel: '机构邮箱',
      passwordLabel: '密码',
      emailPlaceholder: 'name@institution.com',
      passwordPlaceholder: '••••••••',
      submitBtn: '登录门户',
      forgotPassword: '忘记凭证？',
      requestAccess: '申请机构访问权限',
      accessDisclaimer: '访问权限仅限于经验证的机构投资者、主权实体和授权研究机构。',
    },
    footer: {
      tagline: '塞内加尔资本情报——主权级投资研究',
      disclaimer: '本平台为机构受众提供分析和信息内容。本文不构成任何财务、法律或投资建议。',
      copyright: '© 2025 塞内加尔资本情报。保留所有权利。',
    },
  },

  it: {
    nav: {
      home: 'Home',
      whySenegal: 'Perché il Senegal',
      sectors: 'Settori',
      rwa: 'RWA & Digitale',
      partnerships: 'Partnership',
      insights: 'Analisi',
      leadership: 'Leadership',
      login: 'Accedi',
      signIn: 'Accedi',
    },
    hero: {
      kicker: 'Intelligence d\'Investimento di Livello Sovrano',
      headline: 'La Frontiera della Formazione del Capitale in Africa Occidentale',
      subheadline: 'Intelligence strategica sulle opportunità d\'investimento in Senegal e ECOWAS — strutturata per partner istituzionali, fondi sovrani e capitale globale.',
      cta: 'Esplora le Opportunità',
      ctaSecondary: 'Richiedi Accesso Istituzionale',
    },
    manifesto: {
      label: 'Manifesto Strategico',
      title: 'Dalle Risorse Naturali agli Asset Digitali: Strutturare la Prossima Fase della Formazione del Capitale in Africa Occidentale',
      body: 'Il Senegal si trova a un punto di svolta fondamentale. La convergenza di riserve di idrocarburi confermate, un posizionamento atlantico strategico, un dividendo demografico giovane e un\'infrastruttura digitale in rapida accelerazione crea un\'opportunità strutturale di portata generazionale.',
      stat1: '$36Mrd',
      stat1Label: 'Pipeline IDE Proiettato 2024–2030',
      stat2: '15',
      stat2Label: 'Economie Membri ECOWAS',
      stat3: '420M',
      stat3Label: 'Base di Consumatori Regionali',
    },
    sectors: {
      label: 'Settori Strategici',
      title: 'Temi Prioritari di Allocazione del Capitale',
      subtitle: 'Analisi strutturata dei settori d\'investimento a più alta convinzione di Senegal ed ECOWAS per allocazione istituzionale.',
    },
    rwa: {
      label: 'Formazione di Capitale Digitale',
      title: 'Asset del Mondo Reale & Infrastruttura Digitale',
      subtitle: 'Framework analitici per infrastrutture tokenizzate, strutture garantite da materie prime e rail di regolamento digitale in Africa Occidentale.',
    },
    auth: {
      lockedTitle: 'Accesso Istituzionale Richiesto',
      lockedBody: 'Questo contenuto è disponibile esclusivamente per partner istituzionali verificati. Accedi o richiedi credenziali per accedere all\'intelligence sul flusso di operazioni e ai report premium.',
      loginBtn: 'Accedi al Portale Intelligence',
    },
    login: {
      title: 'Portale Intelligence',
      subtitle: 'Accesso istituzionale ai dati d\'investimento sovrano dell\'Africa Occidentale',
      emailLabel: 'Email Istituzionale',
      passwordLabel: 'Password',
      emailPlaceholder: 'nome@istituzione.com',
      passwordPlaceholder: '••••••••',
      submitBtn: 'Accedi al Portale',
      forgotPassword: 'Credenziali dimenticate?',
      requestAccess: 'Richiedi accesso istituzionale',
      accessDisclaimer: 'L\'accesso è riservato a investitori istituzionali verificati, entità sovrane e organizzazioni di ricerca accreditate.',
    },
    footer: {
      tagline: 'Senegal Capital Intelligence — Ricerca d\'Investimento di Livello Sovrano',
      disclaimer: 'Questa piattaforma fornisce contenuti analitici e informativi per il pubblico istituzionale. Niente qui costituisce consulenza finanziaria, legale o d\'investimento.',
      copyright: '© 2025 Senegal Capital Intelligence. Tutti i diritti riservati.',
    },
  },
};

export default translations;
