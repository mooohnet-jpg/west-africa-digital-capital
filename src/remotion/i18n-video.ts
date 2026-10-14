import type { VideoLocale, VideoPerspective, VideoSector } from './types';

export interface Subtitle { from: number; to: number; text: string }

interface VideoCopy {
  brandTag: string;
  preparedFor: string;
  confidential: string;
  macroTitle: string;
  macroStats: { value: string; label: string }[];
  devices: string;
  dealTitle: string;
  ticket: string;
  sectors: Record<VideoSector, { name: string; detail: string }>;
  stack: { senior: string; mezz: string; equity: string };
  perspectives: Record<VideoPerspective, { label: string; kpis: string[] }>;
  portalTitle: string;
  aiLabel: string;
  aiItems: string[];
  vdrLabel: string;
  docs: string[];
  pdfTitle: string;
  pdfSteps: string[];
  outroLine: string;
  founder: string;
  disclaimer: string;
  illustrative: string;
  subtitles: Subtitle[];
}

// Subtitle timings (frames) are shared across all locales; only text changes.
const T = [
  [10, 140], [160, 330], [340, 530], [550, 830], [840, 1130],
  [1150, 1350], [1360, 1550], [1570, 1850], [1870, 2060], [2070, 2240],
] as const;
const subs = (lines: string[]): Subtitle[] => lines.map((text, i) => ({ from: T[i][0], to: T[i][1], text }));

export const VIDEO_I18N: Record<VideoLocale, VideoCopy> = {
  en: {
    brandTag: 'Sovereign Intelligence & RWA Infrastructure',
    preparedFor: 'Confidential briefing prepared for',
    confidential: 'CONFIDENTIAL',
    macroTitle: 'Senegal, gateway to West Africa',
    macroStats: [
      { value: '15', label: 'ECOWAS member states' },
      { value: '8', label: 'WAEMU countries, one currency' },
      { value: '5', label: 'platform languages' },
    ],
    devices: 'Desktop · Tablet · Mobile',
    dealTitle: 'Adaptive deal room',
    ticket: 'Indicative ticket',
    sectors: {
      solar: { name: 'Solar energy', detail: 'Utility-scale and C&I solar, tokenization-ready' },
      fintech: { name: 'Fintech & remittances', detail: 'Diaspora flows and digital settlement rails' },
      mining: { name: 'Mining & infrastructure', detail: 'Traceable supply chains and logistics' },
      agri: { name: 'Agribusiness', detail: 'Processing, storage and export corridors' },
    },
    stack: { senior: 'Senior debt', mezz: 'Mezzanine', equity: 'Equity' },
    perspectives: {
      investor: { label: 'Institutional investor', kpis: ['Risk-adjusted return', 'FX exposure', 'Tranche priority'] },
      sovereign: { label: 'Sovereign partner', kpis: ['Local employment', 'Infrastructure impact', 'Regional integration'] },
      developer: { label: 'Project developer', kpis: ['Capital access', 'Structuring support', 'Investor matching'] },
    },
    portalTitle: 'Investor portal',
    aiLabel: 'AI suggestions',
    aiItems: ['Review the sector dossier', 'Compare capital structures', 'Request data room access'],
    vdrLabel: 'Private documents',
    docs: ['Investment memorandum', 'Risk matrix', 'Regulatory summary'],
    pdfTitle: 'Reports generated on demand',
    pdfSteps: ['Data assembled', 'Translated', 'PDF ready'],
    outroLine: 'Direct deal sourcing. Grounded in Dakar.',
    founder: 'Initiated by Carlo Trotta',
    disclaimer: 'Illustrative presentation. Not an offer of securities.',
    illustrative: 'Illustrative',
    subtitles: subs([
      'Dakar Capital. Sovereign intelligence for West Africa.',
      'Senegal is the gateway to a fifteen-nation economic community.',
      'One platform, built for desktop, tablet and mobile-first regional leaders.',
      'The deal room adapts to your sector and your ticket size.',
      'Every structure is shown from your own perspective.',
      'Inside the investor portal, AI suggests your next steps.',
      'Private documents stay in a secure data room.',
      'Reports are generated on demand, in five languages.',
      'Direct deal sourcing, founded by Carlo Trotta.',
      'Grounded in Dakar. Visit dakar.capital.',
    ]),
  },
  fr: {
    brandTag: 'Intelligence souveraine & infrastructure RWA',
    preparedFor: 'Note confidentielle préparée pour',
    confidential: 'CONFIDENTIEL',
    macroTitle: 'Le Sénégal, porte de l’Afrique de l’Ouest',
    macroStats: [
      { value: '15', label: 'États membres de la CEDEAO' },
      { value: '8', label: 'pays UEMOA, une monnaie' },
      { value: '5', label: 'langues de la plateforme' },
    ],
    devices: 'Ordinateur · Tablette · Mobile',
    dealTitle: 'Salle de transactions adaptative',
    ticket: 'Ticket indicatif',
    sectors: {
      solar: { name: 'Énergie solaire', detail: 'Solaire à grande échelle et C&I, prêt pour la tokenisation' },
      fintech: { name: 'Fintech & transferts', detail: 'Flux de la diaspora et rails de règlement numérique' },
      mining: { name: 'Mines & infrastructures', detail: 'Chaînes d’approvisionnement traçables et logistique' },
      agri: { name: 'Agro-industrie', detail: 'Transformation, stockage et corridors d’export' },
    },
    stack: { senior: 'Dette senior', mezz: 'Mezzanine', equity: 'Fonds propres' },
    perspectives: {
      investor: { label: 'Investisseur institutionnel', kpis: ['Rendement ajusté du risque', 'Exposition au change', 'Priorité des tranches'] },
      sovereign: { label: 'Partenaire souverain', kpis: ['Emploi local', 'Impact infrastructurel', 'Intégration régionale'] },
      developer: { label: 'Développeur de projet', kpis: ['Accès au capital', 'Appui à la structuration', 'Mise en relation'] },
    },
    portalTitle: 'Portail investisseur',
    aiLabel: 'Suggestions IA',
    aiItems: ['Consulter le dossier sectoriel', 'Comparer les structures', 'Demander l’accès à la data room'],
    vdrLabel: 'Documents privés',
    docs: ['Mémorandum d’investissement', 'Matrice des risques', 'Synthèse réglementaire'],
    pdfTitle: 'Rapports générés à la demande',
    pdfSteps: ['Données assemblées', 'Traduit', 'PDF prêt'],
    outroLine: 'Origination directe. Ancrée à Dakar.',
    founder: 'Initiée par Carlo Trotta',
    disclaimer: 'Présentation illustrative. Ne constitue pas une offre de titres.',
    illustrative: 'Illustratif',
    subtitles: subs([
      'Dakar Capital. L’intelligence souveraine pour l’Afrique de l’Ouest.',
      'Le Sénégal est la porte d’une communauté de quinze nations.',
      'Une plateforme pour ordinateur, tablette et dirigeants régionaux mobiles.',
      'La salle de transactions s’adapte à votre secteur et à votre ticket.',
      'Chaque structure est présentée selon votre perspective.',
      'Dans le portail investisseur, l’IA suggère vos prochaines étapes.',
      'Les documents privés restent dans une data room sécurisée.',
      'Les rapports sont générés à la demande, en cinq langues.',
      'Origination directe, fondée par Carlo Trotta.',
      'Ancrée à Dakar. Visitez dakar.capital.',
    ]),
  },
  wo: {
    brandTag: 'Xam-xam bu réew mi & infrastrikteer RWA',
    preparedFor: 'Kàddu gu sutura, ñu waajal ko ngir',
    confidential: 'SUTURA',
    macroTitle: 'Senegaal, buntu Afrig sowwu-jant',
    macroStats: [
      { value: '15', label: 'réewi CEDEAO' },
      { value: '8', label: 'réewi UEMOA, benn xaalis' },
      { value: '5', label: 'làkki platform bi' },
    ],
    devices: 'Ordinatëer · Tablet · Portaab',
    dealTitle: 'Néegu njaay mu soppiku',
    ticket: 'Tikke bu ñu misaal',
    sectors: {
      solar: { name: 'Kàttanu jant', detail: 'Jant bu mag ak C&I, pare ngir tokenisation' },
      fintech: { name: 'Fintech & yónnee xaalis', detail: 'Xaalisu diaspora ak yoonu fey bu dijitaal' },
      mining: { name: 'Mine & infrastrikteer', detail: 'Toppatoo njaay ak lojistik' },
      agri: { name: 'Mbay ak industri', detail: 'Soppali, denc ak yoonu export' },
    },
    stack: { senior: 'Bor bu njëkk', mezz: 'Mezzanine', equity: 'Képpitaal' },
    perspectives: {
      investor: { label: 'Investisseer', kpis: ['Njariñ ak risk', 'Risku wecc xaalis', 'Kilifag tranche'] },
      sovereign: { label: 'Partenaar bu réew', kpis: ['Liggéey ci biir', 'Njariñu infrastrikteer', 'Booloo diiwaan'] },
      developer: { label: 'Kiy defar projet', kpis: ['Am képpitaal', 'Ndimbal ci tëralin', 'Jokkoo ak investisseer'] },
    },
    portalTitle: 'Portaalu investisseer',
    aiLabel: 'Digle yu IA',
    aiItems: ['Xool dosiyeu sektëer bi', 'Méngale tëralin yi', 'Laaj dugg ci data room'],
    vdrLabel: 'Kayit yu sutura',
    docs: ['Memorandum bu investisman', 'Matrisu risk', 'Tënk bu yoon'],
    pdfTitle: 'Rapoor yu ñuy defar ci saa si',
    pdfSteps: ['Done yi dajaloo nañu', 'Tekki nañu ko', 'PDF bi pare na'],
    outroLine: 'Njaay bu jub. Sampu ci Ndakaaru.',
    founder: 'Carlo Trotta moo ko tambali',
    disclaimer: 'Misaal kese la. Du ndigal ci njënd.',
    illustrative: 'Misaal',
    subtitles: subs([
      'Dakar Capital. Xam-xam bu réew mi ngir Afrig sowwu-jant.',
      'Senegaal mooy buntu benn mbooloo mu fukk ak juróomi réew.',
      'Benn platform ngir ordinatëer, tablet ak njiit yuy jëfandikoo portaab.',
      'Néegu njaay mi dina topp sa sektëer ak sa tikke.',
      'Tëralin bu nekk, ñu wone ko ci sa gis-gis.',
      'Ci portaal bi, IA dina la digle li ngay def.',
      'Kayit yu sutura yi, ñu denc leen ci data room bu wóor.',
      'Rapoor yi, ñu defar leen ci saa si, ci juróomi làkk.',
      'Njaay bu jub, Carlo Trotta moo ko sos.',
      'Sampu ci Ndakaaru. Seetal dakar.capital.',
    ]),
  },
  zh: {
    brandTag: '主权情报与现实世界资产基础设施',
    preparedFor: '机密简报，专为',
    confidential: '机密',
    macroTitle: '塞内加尔，西非门户',
    macroStats: [
      { value: '15', label: '西共体成员国' },
      { value: '8', label: '西非经货联盟国家，统一货币' },
      { value: '5', label: '平台语言' },
    ],
    devices: '桌面 · 平板 · 手机',
    dealTitle: '自适应交易室',
    ticket: '参考投资额',
    sectors: {
      solar: { name: '太阳能', detail: '公用事业级与工商业光伏，支持代币化' },
      fintech: { name: '金融科技与汇款', detail: '侨汇流与数字结算通道' },
      mining: { name: '矿业与基础设施', detail: '可追溯供应链与物流' },
      agri: { name: '农业综合企业', detail: '加工、仓储与出口走廊' },
    },
    stack: { senior: '优先债务', mezz: '夹层', equity: '股权' },
    perspectives: {
      investor: { label: '机构投资者', kpis: ['风险调整收益', '汇率敞口', '层级优先'] },
      sovereign: { label: '主权合作方', kpis: ['本地就业', '基础设施影响', '区域一体化'] },
      developer: { label: '项目开发方', kpis: ['资本获取', '结构设计支持', '投资者匹配'] },
    },
    portalTitle: '投资者门户',
    aiLabel: 'AI 建议',
    aiItems: ['查看行业档案', '比较资本结构', '申请数据室访问'],
    vdrLabel: '私密文件',
    docs: ['投资备忘录', '风险矩阵', '监管摘要'],
    pdfTitle: '按需生成报告',
    pdfSteps: ['数据汇总', '已翻译', 'PDF 就绪'],
    outroLine: '直接项目来源。立足达喀尔。',
    founder: '由 Carlo Trotta 发起',
    disclaimer: '仅为示意演示，不构成证券要约。',
    illustrative: '示意',
    subtitles: subs([
      '达喀尔资本。西非主权情报平台。',
      '塞内加尔是十五国经济共同体的门户。',
      '一个平台，适配桌面、平板与移动优先的区域领导者。',
      '交易室根据您的行业与投资额自动调整。',
      '每一种结构都从您的视角呈现。',
      '在投资者门户中，AI 为您建议下一步。',
      '私密文件保存在安全的数据室中。',
      '报告按需生成，支持五种语言。',
      '直接项目来源，由 Carlo Trotta 创立。',
      '立足达喀尔。访问 dakar.capital。',
    ]),
  },
  it: {
    brandTag: 'Intelligence sovrana & infrastruttura RWA',
    preparedFor: 'Briefing riservato preparato per',
    confidential: 'RISERVATO',
    macroTitle: 'Il Senegal, porta dell’Africa occidentale',
    macroStats: [
      { value: '15', label: 'Stati membri ECOWAS' },
      { value: '8', label: 'paesi UEMOA, una moneta' },
      { value: '5', label: 'lingue della piattaforma' },
    ],
    devices: 'Desktop · Tablet · Mobile',
    dealTitle: 'Deal room adattiva',
    ticket: 'Ticket indicativo',
    sectors: {
      solar: { name: 'Energia solare', detail: 'Solare utility-scale e C&I, pronto per la tokenizzazione' },
      fintech: { name: 'Fintech & rimesse', detail: 'Flussi della diaspora e sistemi di regolamento digitale' },
      mining: { name: 'Miniere & infrastrutture', detail: 'Filiere tracciabili e logistica' },
      agri: { name: 'Agroindustria', detail: 'Trasformazione, stoccaggio e corridoi di export' },
    },
    stack: { senior: 'Debito senior', mezz: 'Mezzanino', equity: 'Equity' },
    perspectives: {
      investor: { label: 'Investitore istituzionale', kpis: ['Rendimento corretto per il rischio', 'Esposizione valutaria', 'Priorità delle tranche'] },
      sovereign: { label: 'Partner sovrano', kpis: ['Occupazione locale', 'Impatto infrastrutturale', 'Integrazione regionale'] },
      developer: { label: 'Sviluppatore di progetto', kpis: ['Accesso al capitale', 'Supporto alla strutturazione', 'Incontro con investitori'] },
    },
    portalTitle: 'Portale investitori',
    aiLabel: 'Suggerimenti IA',
    aiItems: ['Consulta il dossier di settore', 'Confronta le strutture', 'Richiedi accesso alla data room'],
    vdrLabel: 'Documenti riservati',
    docs: ['Memorandum d’investimento', 'Matrice dei rischi', 'Sintesi normativa'],
    pdfTitle: 'Report generati su richiesta',
    pdfSteps: ['Dati raccolti', 'Tradotto', 'PDF pronto'],
    outroLine: 'Origination diretta. Radicata a Dakar.',
    founder: 'Iniziativa di Carlo Trotta',
    disclaimer: 'Presentazione illustrativa. Non costituisce offerta di strumenti finanziari.',
    illustrative: 'Illustrativo',
    subtitles: subs([
      'Dakar Capital. Intelligence sovrana per l’Africa occidentale.',
      'Il Senegal è la porta di una comunità di quindici nazioni.',
      'Una piattaforma per desktop, tablet e leader regionali mobile-first.',
      'La deal room si adatta al tuo settore e al tuo ticket.',
      'Ogni struttura è mostrata dalla tua prospettiva.',
      'Nel portale investitori, l’IA suggerisce i prossimi passi.',
      'I documenti riservati restano in una data room protetta.',
      'I report sono generati su richiesta, in cinque lingue.',
      'Origination diretta, fondata da Carlo Trotta.',
      'Radicata a Dakar. Visita dakar.capital.',
    ]),
  },
};
