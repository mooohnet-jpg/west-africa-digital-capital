export type UiLanguage = 'en' | 'fr' | 'wo' | 'zh' | 'it';
type MappedLang = 'en' | 'fr' | 'zh';
const mapLang = (l: UiLanguage): MappedLang => (l === 'wo' ? 'fr' : l === 'it' ? 'en' : l);

interface DealLike {
  id: string;
  name: string;
  sector: string;
  country: string;
  stage: string;
  status: string;
  summary: string;
  tags: string[];
}

const STAGE_MAP: Record<MappedLang, Record<string, string>> = {
  en: {
    Origination: 'Origination',
    Structuring: 'Structuring',
    'Due Diligence': 'Due Diligence',
    'Term Sheet': 'Term Sheet',
    Closing: 'Closing',
  },
  fr: {
    Origination: 'Origination',
    Structuring: 'Structuration',
    'Due Diligence': 'Due Diligence',
    'Term Sheet': 'Term Sheet',
    Closing: 'Clôture',
  },
  zh: {
    Origination: '项目发起',
    Structuring: '结构设计',
    'Due Diligence': '尽职调查',
    'Term Sheet': '条款清单',
    Closing: '交割',
  },
};

const STATUS_MAP: Record<MappedLang, Record<string, string>> = {
  en: { Active: 'Active', Monitoring: 'Monitoring', Closed: 'Closed' },
  fr: { Active: 'Actif', Monitoring: 'Surveillance', Closed: 'Clôturé' },
  zh: { Active: '活跃', Monitoring: '观察中', Closed: '已关闭' },
};

const SECTOR_MAP: Record<MappedLang, Record<string, string>> = {
  en: {
    'Energy & Gas': 'Energy & Gas',
    'Ports & Logistics': 'Ports & Logistics',
    'Real Estate': 'Real Estate',
    Mining: 'Mining',
    'Digital Finance': 'Digital Finance',
    Agriculture: 'Agriculture',
  },
  fr: {
    'Energy & Gas': 'Énergie & Gaz',
    'Ports & Logistics': 'Ports & Logistique',
    'Real Estate': 'Immobilier',
    Mining: 'Mines',
    'Digital Finance': 'Finance Numérique',
    Agriculture: 'Agriculture',
  },
  zh: {
    'Energy & Gas': '能源与天然气',
    'Ports & Logistics': '港口与物流',
    'Real Estate': '房地产',
    Mining: '矿业',
    'Digital Finance': '数字金融',
    Agriculture: '农业',
  },
};

const COUNTRY_MAP: Record<MappedLang, Record<string, string>> = {
  en: {},
  fr: {
    Senegal: 'Sénégal',
    "Senegal / Mauritania": 'Sénégal / Mauritanie',
    "Senegal / Guinea": 'Sénégal / Guinée',
    "Senegal / Côte d'Ivoire": 'Sénégal / Côte d’Ivoire',
    'ECOWAS Region': 'Région CEDEAO',
  },
  zh: {
    Senegal: '塞内加尔',
    "Senegal / Mauritania": '塞内加尔 / 毛里塔尼亚',
    "Senegal / Guinea": '塞内加尔 / 几内亚',
    "Senegal / Côte d'Ivoire": '塞内加尔 / 科特迪瓦',
    'ECOWAS Region': '西非经共体地区',
  },
};

const TAG_MAP: Record<MappedLang, Record<string, string>> = {
  en: {},
  fr: {
    LNG: 'GNL',
    Infrastructure: 'Infrastructure',
    'Project Finance': 'Finance de Projet',
    ECOWAS: 'CEDEAO',
    Port: 'Port',
    Logistics: 'Logistique',
    'Infrastructure Bond': 'Obligation d’Infrastructure',
    Regional: 'Régional',
    'Real Estate': 'Immobilier',
    'Smart City': 'Ville Intelligente',
    'Mixed-Use': 'Mixte',
    Tokenization: 'Tokenisation',
    Mining: 'Mines',
    Phosphate: 'Phosphate',
    Royalty: 'Redevance',
    Blended: 'Mixte',
    Finance: 'Finance',
    Fintech: 'Fintech',
    Stablecoin: 'Stablecoin',
    Payment: 'Paiement',
    Rail: 'Infrastructure',
    Agriculture: 'Agriculture',
    Digital: 'Numérique',
    Impact: 'Impact',
    IFAD: 'FIDA',
  },
  zh: {
    LNG: '液化天然气',
    Infrastructure: '基础设施',
    'Project Finance': '项目融资',
    ECOWAS: '西非经共体',
    Port: '港口',
    Logistics: '物流',
    'Infrastructure Bond': '基础设施债券',
    Regional: '区域',
    'Real Estate': '房地产',
    'Smart City': '智慧城市',
    'Mixed-Use': '综合业态',
    Tokenization: '代币化',
    Mining: '矿业',
    Phosphate: '磷矿',
    Royalty: '特许权收益',
    Blended: '混合',
    Finance: '金融',
    Fintech: '金融科技',
    Stablecoin: '稳定币',
    Payment: '支付',
    Rail: '通道',
    Agriculture: '农业',
    Digital: '数字化',
    Impact: '影响力',
    IFAD: '农发基金',
  },
};

const DEAL_OVERRIDES: Record<string, Partial<Record<'fr' | 'zh', { name: string; summary: string }>>> = {
  '85d49a93-bb46-4848-bad7-38df3df4d6ad': {
    fr: {
      name: 'Complexe d’Exportation GNL Greater Tortue — Financement Phase II',
      summary: 'Infrastructure offshore de production et liquéfaction de GNL soutenant une capacité d’exportation de 2,5 MTPA. Structure mixte combinant dette senior DFI, tranche commerciale et garanties d’agence de crédit export.',
    },
    zh: {
      name: '大托尔图液化天然气出口项目——二期融资',
      summary: '海上LNG生产与液化基础设施，支持2.5 MTPA出口能力。采用混合融资结构，结合开发性金融机构高级债、商业分层及出口信贷机构担保。',
    },
  },
  '8d0428c3-4804-4113-8681-5a76513905c1': {
    fr: {
      name: 'Corridor Logistique du Port de Dakar — Obligation de Concession',
      summary: 'Extension d’un terminal à conteneurs greenfield et développement d’un corridor logistique intérieur. Structure de concession sur 25 ans avec garantie souveraine de revenu minimum.',
    },
    zh: {
      name: '达喀尔港物流走廊——特许经营债券',
      summary: '新建集装箱码头扩建及内陆物流走廊开发。采用25年特许经营结构，并提供主权最低收入保障。',
    },
  },
  'c126cd26-6e5f-493f-a0e4-55d8f7b67fe2': {
    fr: {
      name: 'Ville Intelligente de Diamniadio — Développement Mixte',
      summary: 'Développement commercial et résidentiel de qualité institutionnelle dans le principal programme urbain du Sénégal. Étude d’une couche de tokenisation fractionnée pour la participation des family offices asiatiques.',
    },
    zh: {
      name: '迪亚姆尼亚迪奥智慧城市综合开发',
      summary: '位于塞内加尔旗舰城市发展计划中的机构级商住综合项目。正在研究引入分额代币化，以吸引亚洲家族办公室参与。',
    },
  },
  'b6aab0e2-23fe-4a15-9e28-0f8e03b274c5': {
    fr: {
      name: 'Structure CEDEAO de Redevance sur Phosphates',
      summary: 'Structure de streaming de redevance adossée à des réserves confirmées de phosphate avec surcouche de certificat numérique adossé aux matières premières. Véhicule de finance mixte ancré par un mécanisme de garantie AfDB.',
    },
    zh: {
      name: '西非经共体磷矿特许权收益流结构',
      summary: '基于已确认磷矿储量的特许权收益流结构，并叠加大宗商品支持的数字凭证。混合融资机制由AfDB担保框架锚定。',
    },
  },
  '98178918-6745-4a40-b274-74e75b8e4a87': {
    fr: {
      name: 'Infrastructure de Paiement Numérique Alignée BCEAO',
      summary: 'Infrastructure de paiement numérique transfrontalière visant les corridors de règlement commercial CEDEAO. Engagement en cours dans le sandbox réglementaire BCEAO. Dialogue co-réglementaire initié avec la MAS de Singapour.',
    },
    zh: {
      name: '与BCEAO对齐的数字支付基础设施',
      summary: '面向西非经共体贸易结算走廊的跨境数字支付基础设施。已进入BCEAO监管沙盒，并已启动与新加坡金管局的协同监管对话。',
    },
  },
  '482c3dc8-9d47-478a-b0f2-2e711f3a4b0f': {
    fr: {
      name: 'Digitalisation du Financement Agricole par Récépissés d’Entrepôt',
      summary: 'Programme de financement digitalisé par récépissés d’entrepôt permettant l’accès du capital institutionnel au crédit agricole structuré. Cadre de co-investissement FAO/FIDA en cours de développement.',
    },
    zh: {
      name: '农业仓单融资数字化项目',
      summary: '通过仓单数字化融资计划，使机构资本能够进入结构化农业信贷。粮农组织/农发基金联合投资框架正在推进中。',
    },
  },
};

const SCENARIO_MAP: Record<MappedLang, Record<string, string>> = {
  en: {},
  fr: {
    'Bear Case': 'Scénario Baissier',
    Downside: 'Défavorable',
    'Base Case': 'Scénario Central',
    Upside: 'Favorable',
    'Bull Case': 'Scénario Haussier',
  },
  zh: {
    'Bear Case': '熊市情景',
    Downside: '下行',
    'Base Case': '基准情景',
    Upside: '上行',
    'Bull Case': '牛市情景',
  },
};

const SEVERITY_MAP: Record<MappedLang, Record<string, string>> = {
  en: {},
  fr: { Low: 'Faible', Medium: 'Moyenne', High: 'Élevée' },
  zh: { Low: '低', Medium: '中', High: '高' },
};

export const translateDealStage = (stage: string, language: UiLanguage) => STAGE_MAP[mapLang(language)][stage] || stage;
export const translateDealStatus = (status: string, language: UiLanguage) => STATUS_MAP[mapLang(language)][status] || status;
export const translateDealSector = (sector: string, language: UiLanguage) => SECTOR_MAP[mapLang(language)][sector] || sector;
export const translateDealCountry = (country: string, language: UiLanguage) => COUNTRY_MAP[mapLang(language)][country] || country;
export const translateDealTag = (tag: string, language: UiLanguage) => TAG_MAP[mapLang(language)][tag] || tag;
export const translateScenario = (scenario: string, language: UiLanguage) => SCENARIO_MAP[mapLang(language)][scenario] || scenario;
export const translateSeverity = (severity: string, language: UiLanguage) => SEVERITY_MAP[mapLang(language)][severity] || severity;

export function localizeDealContent<T extends DealLike>(deal: T, language: UiLanguage): T {
  const override = language !== 'en' ? DEAL_OVERRIDES[deal.id]?.[language] : undefined;
  return {
    ...deal,
    name: override?.name || deal.name,
    summary: override?.summary || deal.summary,
    sector: translateDealSector(deal.sector, language),
    country: translateDealCountry(deal.country, language),
    stage: translateDealStage(deal.stage, language),
    status: translateDealStatus(deal.status, language),
    tags: deal.tags.map((tag) => translateDealTag(tag, language)),
  };
}
