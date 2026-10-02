import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Shield, Loader2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useRef, useState } from 'react';
import { downloadPdfFromElement } from '@/lib/pdf-utils';
import { RWA_WO } from './rwa-pdf-wo';

const DATES: Record<string,string> = { en: 'February 2026', fr: 'Février 2026', zh: '2026年2月', it: 'Febbraio 2026', wo: 'Féewiriye 2026' };
const REPORT_NUMBER = 'SCI-RWA-2026-001';

type Lang = 'en' | 'fr' | 'zh' | 'it' | 'wo';
const n = (lang: Lang, en: string, fr: string, zh: string, it?: string) =>
  lang === 'wo' ? (RWA_WO[en] ?? fr) : lang === 'fr' ? fr : lang === 'zh' ? zh : lang === 'it' ? (it ?? en) : en;

const RWAPdf = () => {
  const { language } = useLanguage();
  const contentRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!contentRef.current || downloading) return;
    setDownloading(true);
    try {
      await downloadPdfFromElement(contentRef.current, `SCI-RWA-Report-${language.toUpperCase()}-2026.pdf`);
    } catch (err) { console.error('PDF download failed:', err); }
    finally { setDownloading(false); }
  };

  const L = language as Lang;
  const REPORT_DATE = DATES[L] ?? DATES.en;
  const labels = {
    back: n(L, 'Back to RWA & Digital', 'Retour à ARR & Numérique', '返回实物资产与数字化', 'Torna a RWA & Digitale'),
    download: n(L, 'Download PDF', 'Télécharger le PDF', '下载PDF', 'Scarica il PDF'),
    downloading: n(L, 'Generating…', 'Génération…', '生成中…', 'Generazione…'),
  };

  // --- COVER ---
  const cover = {
    reportLabel: n(L, 'Strategic Research Report', 'Rapport de Recherche Stratégique', '战略研究报告', 'Rapporto di Ricerca Strategica'),
    rwaLabel: n(L, 'Real World Assets · West Africa', 'Actifs Réels · Afrique de l\'Ouest', '实物资产 · 西非', 'Attivi Reali · Africa Occidentale'),
    title: n(L, 'Real World Asset Tokenization', 'Tokenisation des Actifs Réels', '实物资产代币化', 'Tokenizzazione degli Attivi Reali'),
    subtitle: n(L, 'Opportunities for Sovereign Development in Senegal & ECOWAS', 'Opportunités de Développement Souverain au Sénégal et dans la CEDEAO', '塞内加尔与西非经共体的主权发展机遇', 'Opportunità di Sviluppo Sovrano in Senegal e nella CEDEAO'),
    desc: n(L, 'A comprehensive analysis of how tokenized real-world assets can serve as instruments for financial independence, community wealth creation, and a new trajectory for sustainable development across West Africa.', 'Une analyse complète de la manière dont les actifs réels tokenisés peuvent servir d\'instruments d\'indépendance financière, de création de richesse communautaire et d\'une nouvelle trajectoire de développement durable en Afrique de l\'Ouest.', '全面分析代币化实物资产如何作为金融独立、社区财富创造和西非可持续发展新轨道的工具。', 'Un\'analisi completa di come gli attivi reali tokenizzati possano fungere da strumenti di indipendenza finanziaria, creazione di ricchezza comunitaria e nuova traiettoria di sviluppo sostenibile in Africa Occidentale.'),
    pubDate: n(L, 'Publication Date', 'Date de Publication', '发布日期', 'Data di Pubblicazione'),
    classLabel: n(L, 'Classification', 'Classification', '分类', 'Classificazione'),
    classValue: n(L, 'Strategic — Open Distribution', 'Stratégique — Distribution Ouverte', '战略性——公开分发', 'Strategico — Distribuzione Aperta'),
    prepLabel: n(L, 'Prepared by', 'Préparé par', '编制', 'A cura di'),
    prepValue: n(L, 'SCI Research Team', 'Équipe de Recherche SCI', 'SCI研究团队', 'Team di Ricerca SCI'),
    disclaimer: n(L, 'This document is prepared for informational and analytical purposes only.', 'Ce document est préparé à des fins d\'information et d\'analyse uniquement.', '本文件仅供参考和分析之用。', 'Il presente documento è redatto esclusivamente a fini informativi e di analisi.'),
  };

  // --- SECTION 01 ---
  const s01 = {
    label: n(L, '01 — Executive Summary', '01 — Résumé Exécutif', '01 — 执行摘要', '01 — Sintesi Esecutiva'),
    title: n(L, 'The RWA Opportunity for Senegal', 'L\'Opportunité RWA pour le Sénégal', '塞内加尔的RWA机遇', 'L\'Opportunità RWA per il Senegal'),
    p1: n(L, 'Real World Asset (RWA) tokenization represents a paradigm shift in how developing economies can mobilize capital, democratize investment, and assert sovereign control over their natural resources. For Senegal — with its $30B+ GDP, rapidly developing hydrocarbon sector, expanding digital infrastructure, and strategic position as ECOWAS financial hub — this technology offers a unique opportunity to leapfrog legacy financial systems.', 'La tokenisation des actifs réels (RWA) représente un changement de paradigme dans la façon dont les économies en développement peuvent mobiliser le capital, démocratiser l\'investissement et affirmer le contrôle souverain sur leurs ressources naturelles. Pour le Sénégal — avec un PIB de plus de 30 milliards de dollars, un secteur pétrolier et gazier en plein essor, une infrastructure numérique en expansion et une position stratégique de hub financier de la CEDEAO — cette technologie offre une opportunité unique de dépasser les systèmes financiers traditionnels.', '实物资产（RWA）代币化代表着发展中经济体动员资本、民主化投资和主张对自然资源主权控制方式的范式转变。对于塞内加尔——拥有300亿美元以上GDP、快速发展的油气行业、不断扩展的数字基础设施以及作为西非经共体金融中心的战略地位——这项技术提供了跨越传统金融体系的独特机遇。', 'La tokenizzazione degli attivi reali (RWA) rappresenta un cambio di paradigma nel modo in cui le economie in via di sviluppo possono mobilitare capitale, democratizzare l\'investimento e affermare il controllo sovrano sulle proprie risorse naturali. Per il Senegal — con un PIL superiore a 30 miliardi di dollari, un settore degli idrocarburi in rapido sviluppo, un\'infrastruttura digitale in espansione e una posizione strategica di hub finanziario della CEDEAO — questa tecnologia offre un\'opportunità unica per superare i sistemi finanziari tradizionali.'),
    p2: n(L, 'The tokenization of physical assets — infrastructure, real estate, mining concessions, agricultural commodities — into blockchain-based digital securities creates new pathways for fractional ownership, enhanced liquidity, and transparent value distribution. These mechanisms directly address the capital formation challenges that have historically constrained African sovereign development.', 'La tokenisation d\'actifs physiques — infrastructures, immobilier, concessions minières, matières premières agricoles — en titres numériques basés sur la blockchain crée de nouvelles voies de propriété fractionnée, de liquidité accrue et de distribution transparente de la valeur. Ces mécanismes répondent directement aux défis de formation de capital qui ont historiquement freiné le développement souverain africain.', '将实物资产——基础设施、房地产、矿业特许权、农产品——代币化为基于区块链的数字证券，为分额所有权、增强流动性和透明价值分配创造了新途径。这些机制直接解决了历史上制约非洲主权发展的资本形成挑战。', 'La tokenizzazione di attivi fisici — infrastrutture, immobili, concessioni minerarie, materie prime agricole — in titoli digitali su blockchain apre nuove vie alla proprietà frazionata, a una maggiore liquidità e a una distribuzione trasparente del valore. Tali meccanismi affrontano direttamente le sfide di formazione del capitale che storicamente hanno limitato lo sviluppo sovrano africano.'),
    stat1L: n(L, 'Addressable Market', 'Marché Cible', '可寻址市场', 'Mercato Potenziale'), stat1V: '$16T+', stat1D: n(L, 'Global RWA tokenization market projected by 2030 (Boston Consulting Group)', 'Marché mondial de tokenisation RWA projeté d\'ici 2030 (Boston Consulting Group)', '波士顿咨询集团预测2030年全球RWA代币化市场', 'Mercato globale della tokenizzazione RWA previsto entro il 2030 (Boston Consulting Group)'),
    stat2L: n(L, 'Africa Infrastructure Gap', 'Déficit d\'Infrastructure Afrique', '非洲基础设施缺口', 'Deficit Infrastrutturale Africano'), stat2V: '$108B/yr', stat2D: n(L, 'Annual infrastructure investment deficit across the continent (AfDB)', 'Déficit annuel d\'investissement en infrastructure sur le continent (BAD)', '全非洲大陆年度基础设施投资缺口（AfDB）', 'Deficit annuo di investimenti infrastrutturali nel continente (AfDB)'),
    stat3L: n(L, 'Senegal Digital Readiness', 'Préparation Numérique du Sénégal', '塞内加尔数字化准备度', 'Maturità Digitale del Senegal'), stat3V: 'Top 5', stat3D: n(L, 'Among ECOWAS nations in mobile money penetration and fintech adoption', 'Parmi les nations CEDEAO en pénétration du mobile money et adoption fintech', '在西非经共体国家中移动支付渗透率和金融科技采用率名列前茅', 'Tra i Paesi CEDEAO per penetrazione del mobile money e adozione fintech'),
  };

  // --- SECTION 02 ---
  const s02 = {
    label: n(L, '02 — Financial Independence Through Tokenization', '02 — Indépendance Financière par la Tokenisation', '02 — 通过代币化实现金融独立', '02 — Indipendenza Finanziaria tramite Tokenizzazione'),
    title: n(L, 'Sovereign Capital Formation', 'Formation de Capital Souverain', '主权资本形成', 'Formazione di Capitale Sovrano'),
    p1: n(L, 'Traditional project finance in West Africa relies heavily on DFI lending, commercial bank syndication, and foreign equity — creating dependency on external capital providers who dictate terms, timelines, and conditions. RWA tokenization fundamentally disrupts this model by enabling sovereign-controlled digital capital markets.', 'Le financement de projets traditionnel en Afrique de l\'Ouest repose fortement sur les prêts des IFD, la syndication bancaire commerciale et les capitaux étrangers — créant une dépendance envers des fournisseurs de capitaux externes qui dictent les termes, les calendriers et les conditions. La tokenisation RWA perturbe fondamentalement ce modèle en permettant des marchés de capitaux numériques contrôlés souverainement.', '西非传统项目融资严重依赖发展金融机构贷款、商业银行银团贷款和外国股权——造成对外部资本提供者的依赖，后者决定条款、时间表和条件。RWA代币化通过启用主权控制的数字资本市场，从根本上颠覆了这一模式。', 'La finanza di progetto tradizionale in Africa Occidentale dipende fortemente dai prestiti delle istituzioni finanziarie di sviluppo, dalla sindacazione bancaria commerciale e dal capitale estero, generando dipendenza da fornitori di capitale esterni che dettano termini, tempi e condizioni. La tokenizzazione RWA trasforma radicalmente questo modello abilitando mercati dei capitali digitali a controllo sovrano.'),
    boxTitle: n(L, 'Key Mechanisms', 'Mécanismes Clés', '关键机制', 'Meccanismi Chiave'),
    items: [
      { title: n(L, 'Sovereign Token Issuance', 'Émission Souveraine de Tokens', '主权代币发行', 'Emissione Sovrana di Token'), desc: n(L, 'Governments can issue tokenized bonds and infrastructure securities directly, bypassing international intermediaries and retaining sovereignty over financing terms.', 'Les gouvernements peuvent émettre directement des obligations tokenisées et des titres d\'infrastructure, contournant les intermédiaires internationaux et conservant la souveraineté sur les conditions de financement.', '政府可以直接发行代币化债券和基础设施证券，绕过国际中介机构并保留对融资条款的主权。', 'I governi possono emettere direttamente obbligazioni tokenizzate e titoli infrastrutturali, evitando gli intermediari internazionali e mantenendo la sovranità sulle condizioni di finanziamento.') },
      { title: n(L, 'Diaspora Capital Mobilization', 'Mobilisation du Capital Diaspora', '侨民资本动员', 'Mobilitazione del Capitale della Diaspora'), desc: n(L, 'Tokenized assets enable the Senegalese diaspora (remittances: $2.7B annually) to invest directly in national infrastructure projects with fractional ownership starting from $10.', 'Les actifs tokenisés permettent à la diaspora sénégalaise (transferts : 2,7 Mds $/an) d\'investir directement dans des projets d\'infrastructure nationaux avec une propriété fractionnée à partir de 10 $.', '代币化资产使塞内加尔侨民（年汇款27亿美元）能够从10美元起直接投资国家基础设施项目。', 'Gli attivi tokenizzati consentono alla diaspora senegalese (rimesse: 2,7 miliardi di dollari l\'anno) di investire direttamente in progetti infrastrutturali nazionali con quote frazionate a partire da 10 dollari.') },
      { title: n(L, 'Local Institutional Participation', 'Participation Institutionnelle Locale', '本地机构参与', 'Partecipazione Istituzionale Locale'), desc: n(L, 'Pension funds (IPRES), insurance companies, and regional banks can access diversified asset pools through regulated tokenized vehicles, keeping capital within the CFA zone.', 'Les fonds de pension (IPRES), compagnies d\'assurance et banques régionales peuvent accéder à des pools d\'actifs diversifiés via des véhicules tokenisés réglementés, maintenant le capital dans la zone CFA.', '养老基金（IPRES）、保险公司和区域银行可以通过受监管的代币化载体获取多元化资产池，将资本留在CFA区域内。', 'Fondi pensione (IPRES), compagnie assicurative e banche regionali possono accedere a portafogli di attivi diversificati tramite veicoli tokenizzati regolamentati, mantenendo il capitale nell\'area CFA.') },
      { title: n(L, 'Revenue-Sharing Smart Contracts', 'Contrats Intelligents de Partage de Revenus', '收益分享智能合约', 'Smart Contract di Ripartizione dei Ricavi'), desc: n(L, 'Automated distribution of project revenues to local communities, eliminating opaque intermediaries and ensuring equitable benefit sharing from natural resource extraction.', 'Distribution automatisée des revenus de projet aux communautés locales, éliminant les intermédiaires opaques et assurant un partage équitable des bénéfices de l\'extraction des ressources naturelles.', '自动将项目收入分配给当地社区，消除不透明中介，确保自然资源开发的公平利益分享。', 'Distribuzione automatizzata dei ricavi di progetto alle comunità locali, eliminando intermediari opachi e garantendo una ripartizione equa dei benefici derivanti dall\'estrazione di risorse naturali.') },
    ],
  };

  // --- SECTION 03 ---
  const sectors03 = [
    {
      sector: n(L, 'Infrastructure & Energy', 'Infrastructure & Énergie', '基础设施与能源', 'Infrastrutture ed Energia'),
      opportunity: n(L, '$420M GTA LNG Phase II, Dakar-Bamako Railway, Port of Ndayane expansion', 'GTA GNL Phase II 420M$, Chemin de fer Dakar-Bamako, Extension du port de Ndayane', '4.2亿美元GTA LNG二期、达喀尔-巴马科铁路、恩达亚内港扩建', 'GTA GNL Fase II da 420 M$, ferrovia Dakar-Bamako, ampliamento del porto di Ndayane'),
      tokenModel: n(L, 'Infrastructure Revenue Tokens — fractional ownership of toll roads, port fees, energy generation revenue', 'Tokens de Revenu d\'Infrastructure — propriété fractionnée des péages routiers, frais portuaires, revenus de production d\'énergie', '基础设施收益代币——收费公路、港口费、能源发电收入的分额所有权', 'Token sui Ricavi Infrastrutturali — proprietà frazionata di pedaggi autostradali, tariffe portuali e ricavi da generazione energetica'),
      impact: n(L, 'Projected to unlock $2-5B in previously inaccessible domestic and diaspora capital for sovereign infrastructure projects.', 'Devrait débloquer 2 à 5 Mds $ de capitaux nationaux et de la diaspora auparavant inaccessibles pour des projets d\'infrastructure souveraine.', '预计将释放20-50亿美元此前无法获取的国内和侨民资本用于主权基础设施项目。', 'Si prevede possa sbloccare 2-5 miliardi di dollari di capitale interno e della diaspora finora inaccessibile per progetti infrastrutturali sovrani.'),
      regulatory: n(L, 'BCEAO digital asset framework under development; APIX sandbox for tokenized securities available Q3 2026', 'Cadre réglementaire BCEAO pour les actifs numériques en cours ; sandbox APIX pour les titres tokenisés disponible T3 2026', 'BCEAO数字资产框架开发中；APIX代币化证券沙盒将于2026年第三季度推出', 'Quadro BCEAO sugli attivi digitali in fase di sviluppo; sandbox APIX per titoli tokenizzati disponibile nel terzo trimestre 2026'),
    },
    {
      sector: n(L, 'Mining & Commodities', 'Mines & Matières Premières', '矿业与大宗商品', 'Miniere e Materie Prime'),
      opportunity: n(L, 'Gold (Sabodala-Massawa), phosphates (ICS/SSPT), zircon and titanium deposits', 'Or (Sabodala-Massawa), phosphates (ICS/SSPT), gisements de zircon et titane', '黄金（Sabodala-Massawa）、磷矿（ICS/SSPT）、锆石和钛矿床', 'Oro (Sabodala-Massawa), fosfati (ICS/SSPT), giacimenti di zircone e titanio'),
      tokenModel: n(L, 'Commodity-Backed Tokens — digital securities backed by verified mineral reserves with transparent revenue sharing', 'Tokens Adossés aux Matières Premières — titres numériques garantis par des réserves minérales vérifiées avec partage transparent des revenus', '商品支持代币——由经验证的矿产储量支持的数字证券，透明分享收入', 'Token Garantiti da Materie Prime — titoli digitali coperti da riserve minerarie verificate con ripartizione trasparente dei ricavi'),
      impact: n(L, 'Enables community ownership of mineral wealth; estimated 15-25% increase in local value capture from mining operations.', 'Permet la propriété communautaire des richesses minérales ; augmentation estimée de 15 à 25 % de la captation de valeur locale dans les opérations minières.', '实现社区对矿产财富的所有权；预计矿业运营中的本地价值捕获增加15-25%。', 'Consente la proprietà comunitaria della ricchezza mineraria; incremento stimato del 15-25% del valore trattenuto localmente dalle attività estrattive.'),
      regulatory: n(L, 'Ministry of Mines exploring digital certification framework; ESG compliance tokens for responsible mining verification', 'Le Ministère des Mines explore un cadre de certification numérique ; tokens de conformité ESG pour la vérification minière responsable', '矿业部正在探索数字认证框架；ESG合规代币用于负责任采矿验证', 'Il Ministero delle Miniere sta valutando un quadro di certificazione digitale; token di conformità ESG per la verifica dell\'attività estrattiva responsabile'),
    },
    {
      sector: n(L, 'Real Estate & Tourism', 'Immobilier & Tourisme', '房地产与旅游', 'Immobiliare e Turismo'),
      opportunity: n(L, 'Diamniadio Smart City ($2B development), Saly-Mbour tourism corridor, commercial property in Dakar Plateau', 'Ville Intelligente de Diamniadio (développement de 2 Mds $), corridor touristique Saly-Mbour, immobilier commercial au Plateau de Dakar', '迪亚姆尼亚迪奥智慧城市（20亿美元开发）、萨利-姆布尔旅游走廊、达喀尔高原商业地产', 'Smart City di Diamniadio (sviluppo da 2 miliardi di dollari), corridoio turistico Saly-Mbour, immobili commerciali nel Plateau di Dakar'),
      tokenModel: n(L, 'Real Estate Investment Tokens — fractional ownership with automated rental yield distribution', 'Tokens d\'Investissement Immobilier — propriété fractionnée avec distribution automatique des rendements locatifs', '房地产投资代币——自动租金收益分配的分额所有权', 'Token di Investimento Immobiliare — proprietà frazionata con distribuzione automatizzata dei rendimenti da locazione'),
      impact: n(L, 'Opens premium real estate investment to retail investors ($100 minimum); projected to increase real estate market liquidity by 30-40%.', 'Ouvre l\'investissement immobilier premium aux investisseurs particuliers (minimum 100 $) ; devrait augmenter la liquidité du marché immobilier de 30 à 40 %.', '将优质房地产投资向零售投资者开放（最低100美元）；预计将房地产市场流动性提高30-40%。', 'Apre l\'investimento immobiliare di pregio agli investitori retail (minimo 100 dollari); si prevede un aumento della liquidità del mercato immobiliare del 30-40%.'),
      regulatory: n(L, 'Compatible with existing OHADA business law framework; REIT-equivalent token structures under legal review', 'Compatible avec le cadre juridique OHADA existant ; structures de tokens équivalentes aux REIT en cours d\'examen juridique', '与现有OHADA商法框架兼容；类REIT代币结构正在法律审查中', 'Compatibile con l\'attuale quadro giuridico OHADA; strutture di token equivalenti ai REIT in corso di esame legale'),
    },
    {
      sector: n(L, 'Agriculture & Value Chains', 'Agriculture & Chaînes de Valeur', '农业与价值链', 'Agricoltura e Filiere del Valore'),
      opportunity: n(L, 'Groundnut exports ($400M/yr), cashew processing, horticulture supply chains, fishing cooperatives', 'Exportations d\'arachides (400M$/an), transformation de noix de cajou, chaînes d\'approvisionnement horticoles, coopératives de pêche', '花生出口（4亿美元/年）、腰果加工、园艺供应链、渔业合作社', 'Esportazioni di arachidi (400 M$/anno), trasformazione dell\'anacardo, filiere orticole, cooperative di pesca'),
      tokenModel: n(L, 'Agricultural Yield Tokens — harvest-backed securities with seasonal revenue distribution and weather-indexed insurance', 'Tokens de Rendement Agricole — titres adossés aux récoltes avec distribution saisonnière des revenus et assurance indexée sur la météo', '农业收益代币——以收成为支撑的证券，带有季节性收入分配和气候指数保险', 'Token di Rendimento Agricolo — titoli garantiti dai raccolti con distribuzione stagionale dei ricavi e assicurazione indicizzata al clima'),
      impact: n(L, 'Connects 60% rural population to formal capital markets; reduces post-harvest loss financing gap by providing working capital.', 'Connecte 60 % de la population rurale aux marchés formels de capitaux ; réduit le déficit de financement des pertes post-récolte en fournissant un fonds de roulement.', '将60%的农村人口与正规资本市场连接；通过提供营运资金减少收获后损失融资缺口。', 'Collega il 60% della popolazione rurale ai mercati dei capitali formali e riduce il deficit di finanziamento delle perdite post-raccolto fornendo capitale circolante.'),
      regulatory: n(L, 'Pilot programs with SAED and agricultural cooperatives; integration with PAPSS for cross-border agricultural trade settlement', 'Programmes pilotes avec la SAED et les coopératives agricoles ; intégration avec le PAPSS pour le règlement commercial agricole transfrontalier', '与SAED和农业合作社的试点项目；与PAPSS整合实现跨境农产品贸易结算', 'Programmi pilota con la SAED e le cooperative agricole; integrazione con PAPSS per il regolamento del commercio agricolo transfrontaliero'),
    },
  ];

  // --- SECTION 04 Table ---
  const tableRows = [
    { dim: n(L, 'Minimum Investment', 'Investissement Minimum', '最低投资', 'Investimento Minimo'), trad: '$100,000+', token: '$10-100' },
    { dim: n(L, 'Settlement Time', 'Délai de Règlement', '结算时间', 'Tempo di Regolamento'), trad: n(L, 'T+3 to T+30 days', 'T+3 à T+30 jours', 'T+3至T+30天', 'Da T+3 a T+30 giorni'), token: n(L, 'T+0 (instant)', 'T+0 (instantané)', 'T+0（即时）', 'T+0 (istantaneo)') },
    { dim: n(L, 'Access', 'Accès', '准入', 'Accesso'), trad: n(L, 'Institutional investors only', 'Investisseurs institutionnels uniquement', '仅限机构投资者', 'Solo investitori istituzionali'), token: n(L, 'Anyone with mobile phone', 'Toute personne avec un téléphone', '任何拥有手机的人', 'Chiunque disponga di un telefono cellulare') },
    { dim: n(L, 'Liquidity', 'Liquidité', '流动性', 'Liquidità'), trad: n(L, 'Illiquid, lock-up periods', 'Illiquide, périodes de blocage', '非流动性，锁定期', 'Illiquido, periodi di lock-up'), token: n(L, '24/7 secondary market', 'Marché secondaire 24/7', '24/7二级市场', 'Mercato secondario 24/7') },
    { dim: n(L, 'Transparency', 'Transparence', '透明度', 'Trasparenza'), trad: n(L, 'Quarterly reports', 'Rapports trimestriels', '季度报告', 'Rendiconti trimestrali'), token: n(L, 'Real-time on-chain', 'Temps réel on-chain', '链上实时', 'On-chain in tempo reale') },
    { dim: n(L, 'Revenue Distribution', 'Distribution des Revenus', '收入分配', 'Distribuzione dei Ricavi'), trad: n(L, 'Manual, opaque', 'Manuelle, opaque', '手动，不透明', 'Manuale, opaca'), token: n(L, 'Automated smart contracts', 'Contrats intelligents automatisés', '自动化智能合约', 'Smart contract automatizzati') },
    { dim: n(L, 'Cross-border Investment', 'Investissement Transfrontalier', '跨境投资', 'Investimento Transfrontaliero'), trad: n(L, 'Complex FX, intermediaries', 'FX complexe, intermédiaires', '复杂外汇，中间人', 'Cambi complessi, intermediari'), token: n(L, 'Seamless via PAPSS/stablecoins', 'Transparent via PAPSS/stablecoins', '通过PAPSS/稳定币无缝衔接', 'Fluido tramite PAPSS/stablecoin') },
  ];

  // --- SECTION 05 Roadmap ---
  const roadmap = [
    { phase: n(L, 'Phase 1 (2026)', 'Phase 1 (2026)', '第一阶段（2026）', 'Fase 1 (2026)'), title: n(L, 'Regulatory Foundation', 'Fondation Réglementaire', '监管基础', 'Fondamenta Regolamentari'), items: [n(L, 'BCEAO digital asset framework finalization', 'Finalisation du cadre d\'actifs numériques BCEAO', 'BCEAO数字资产框架定稿', 'Finalizzazione del quadro BCEAO sugli attivi digitali'), n(L, 'APIX tokenization sandbox launch', 'Lancement du sandbox de tokenisation APIX', 'APIX代币化沙盒启动', 'Avvio del sandbox di tokenizzazione APIX'), n(L, 'First sovereign infrastructure token pilot ($50M)', 'Premier pilote de token d\'infrastructure souveraine (50M$)', '首个主权基础设施代币试点（5000万美元）', 'Primo progetto pilota di token infrastrutturale sovrano (50 M$)')] },
    { phase: n(L, 'Phase 2 (2027)', 'Phase 2 (2027)', '第二阶段（2027）', 'Fase 2 (2027)'), title: n(L, 'Market Development', 'Développement du Marché', '市场发展', 'Sviluppo del Mercato'), items: [n(L, 'Regional digital securities exchange launch', 'Lancement de la bourse régionale de titres numériques', '区域数字证券交易所启动', 'Avvio della borsa regionale dei titoli digitali'), n(L, 'Diaspora investment platform operational', 'Plateforme d\'investissement diaspora opérationnelle', '侨民投资平台运营', 'Piattaforma di investimento per la diaspora operativa'), n(L, 'Mining & commodity token issuance ($200M+)', 'Émission de tokens miniers et de matières premières (200M$+)', '矿业与大宗商品代币发行（2亿美元以上）', 'Emissione di token minerari e su materie prime (oltre 200 M$)')] },
    { phase: n(L, 'Phase 3 (2028-2030)', 'Phase 3 (2028-2030)', '第三阶段（2028-2030）', 'Fase 3 (2028-2030)'), title: n(L, 'Scale & Integration', 'Échelle & Intégration', '规模化与整合', 'Scala e Integrazione'), items: [n(L, 'ECOWAS-wide cross-border token settlement via PAPSS', 'Règlement transfrontalier de tokens à l\'échelle CEDEAO via PAPSS', '通过PAPSS实现西非经共体范围内的跨境代币结算', 'Regolamento transfrontaliero dei token in tutta la CEDEAO tramite PAPSS'), n(L, 'Real estate and agricultural token markets mature', 'Marchés matures de tokens immobiliers et agricoles', '房地产和农业代币市场成熟', 'Maturazione dei mercati dei token immobiliari e agricoli'), n(L, 'Projected $5B+ tokenized assets under management', '5 Mds$+ d\'actifs tokenisés sous gestion projetés', '预计管理代币化资产超过50亿美元', 'Oltre 5 miliardi di dollari di attivi tokenizzati in gestione previsti')] },
  ];

  // --- SECTION 06 Institutions ---
  const institutions = [
    { name: 'BCEAO', role: n(L, 'Central bank driving e-CFA digital currency and digital asset regulatory framework for WAEMU zone', 'Banque centrale pilotant la monnaie numérique e-CFA et le cadre réglementaire des actifs numériques pour la zone UEMOA', '推动e-CFA数字货币和西非经济货币联盟区域数字资产监管框架的中央银行', 'Banca centrale che guida la valuta digitale e-CFA e il quadro regolamentare sugli attivi digitali per l\'area UEMOA'), type: n(L, 'Sovereign', 'Souverain', '主权', 'Sovrano') },
    { name: 'APIX', role: n(L, 'Investment promotion agency operating tokenization sandbox and digital finance innovation hub', 'Agence de promotion de l\'investissement exploitant un sandbox de tokenisation et un hub d\'innovation en finance numérique', '运营代币化沙盒和数字金融创新中心的投资促进机构', 'Agenzia per la promozione degli investimenti che gestisce il sandbox di tokenizzazione e l\'hub di innovazione nella finanza digitale'), type: n(L, 'Regulatory', 'Réglementaire', '监管', 'Regolamentare') },
    { name: 'AfDB', role: n(L, 'Multilateral partner for DFI co-financing of tokenized infrastructure securities', 'Partenaire multilatéral pour le co-financement DFI de titres d\'infrastructure tokenisés', '代币化基础设施证券DFI联合融资的多边合作伙伴', 'Partner multilaterale per il cofinanziamento di titoli infrastrutturali tokenizzati'), type: 'DFI' },
    { name: 'PAPSS', role: n(L, 'Pan-African payment system enabling cross-border settlement of tokenized assets across 54 African countries', 'Système de paiement panafricain permettant le règlement transfrontalier d\'actifs tokenisés dans 54 pays africains', '泛非支付系统，实现54个非洲国家之间代币化资产的跨境结算', 'Sistema di pagamento panafricano che consente il regolamento transfrontaliero di attivi tokenizzati in 54 Paesi africani'), type: n(L, 'Infrastructure', 'Infrastructure', '基础设施', 'Infrastruttura') },
    { name: 'PETROSEN', role: n(L, 'Sovereign energy company exploring tokenized participation in GTA LNG and Sangomar oil field projects', 'Compagnie énergétique souveraine explorant la participation tokenisée dans les projets GTA GNL et Sangomar', '正在探索对GTA LNG和Sangomar油田项目进行代币化参与的主权能源公司', 'Società energetica sovrana che valuta la partecipazione tokenizzata nei progetti GTA GNL e Sangomar'), type: n(L, 'Sovereign', 'Souverain', '主权', 'Sovrano') },
    { name: 'BRVM', role: n(L, 'Regional stock exchange exploring hybrid traditional-digital securities listing framework', 'Bourse régionale explorant un cadre hybride de cotation de titres traditionnels et numériques', '正在探索传统-数字证券混合上市框架的区域证券交易所', 'Borsa regionale che valuta un quadro ibrido di quotazione di titoli tradizionali e digitali'), type: n(L, 'Market', 'Marché', '市场', 'Mercato') },
  ];

  // --- FOOTNOTES ---
  const footnotes = {
    label: n(L, 'Footnotes & Disclaimers', 'Notes de Bas de Page & Avertissements', '脚注与免责声明', 'Note e Avvertenze'),
    f1: n(L, 'Market projections are based on Boston Consulting Group, World Economic Forum, and AfDB published research. Actual outcomes may differ materially.', 'Les projections de marché sont basées sur les recherches publiées du Boston Consulting Group, du Forum Économique Mondial et de la BAD. Les résultats réels peuvent différer sensiblement.', '市场预测基于波士顿咨询集团、世界经济论坛和AfDB的已发布研究。实际结果可能存在重大差异。', 'Le proiezioni di mercato si basano su ricerche pubblicate da Boston Consulting Group, World Economic Forum e AfDB. I risultati effettivi possono differire in modo sostanziale.'),
    f2: n(L, 'Regulatory frameworks referenced are in development. Timelines are indicative and subject to sovereign decision-making processes.', 'Les cadres réglementaires référencés sont en cours de développement. Les calendriers sont indicatifs et soumis aux processus décisionnels souverains.', '所引用的监管框架正在开发中。时间表为指示性的，取决于主权决策过程。', 'I quadri regolamentari citati sono in fase di sviluppo. Le tempistiche sono indicative e soggette ai processi decisionali sovrani.'),
    f3: n(L, 'This document is prepared for informational and analytical purposes only. It does not constitute investment advice or a solicitation to invest in any security or financial instrument.', 'Ce document est préparé à des fins d\'information et d\'analyse uniquement. Il ne constitue pas un conseil en investissement ni une sollicitation à investir dans un titre ou instrument financier.', '本文件仅供参考和分析之用。它不构成投资建议或任何证券或金融工具的投资邀约。', 'Il presente documento è redatto esclusivamente a fini informativi e di analisi. Non costituisce consulenza in materia di investimenti né sollecitazione a investire in alcun titolo o strumento finanziario.'),
    f4: n(L, 'Data sourced from World Bank, IMF, AfDB, BCEAO, APIX, and PETROSEN public disclosures as of February 2026.', 'Données provenant des divulgations publiques de la Banque Mondiale, du FMI, de la BAD, de la BCEAO, de l\'APIX et de PETROSEN en date de février 2026.', '数据来源于世界银行、国际货币基金组织、AfDB、BCEAO、APIX和PETROSEN截至2026年2月的公开披露。', 'Dati tratti da informazioni pubbliche di Banca Mondiale, FMI, AfDB, BCEAO, APIX e PETROSEN aggiornate a febbraio 2026.'),
  };

  return (
    <div className="min-h-screen bg-muted/60 pt-16">
      {/* Toolbar */}
      <div className="print:hidden bg-atlantic-900 border-b border-sand-200/10 py-3">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/rwa-digital" className="inline-flex items-center gap-2 text-sand-200 text-sm transition-colors hover:text-accent">
            <ArrowLeft size={14} /> {labels.back}
          </Link>
          <div className="flex items-center gap-3">
            <span className="label-caps text-sand-500 text-[0.6rem]">{REPORT_NUMBER}</span>
            <button onClick={handleDownload} disabled={downloading} className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-atlantic-900 text-sm font-semibold rounded hover:bg-accent-light transition-colors disabled:opacity-60">
              {downloading ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
              {downloading ? labels.downloading : labels.download}
            </button>
          </div>
        </div>
      </div>

      <div ref={contentRef} className="max-w-4xl mx-auto my-8 print:my-0 print:max-w-none shadow-2xl print:shadow-none">
        {/* COVER */}
        <section data-pdf-section className="bg-atlantic-900 min-h-[560px] sm:min-h-[900px] print:min-h-screen flex flex-col justify-between p-5 sm:p-8 md:p-16 print:p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, hsl(38,62%,52%) 0%, transparent 50%), radial-gradient(circle at 20% 80%, hsl(155,45%,30%) 0%, transparent 40%)' }} />
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-16">
              <div>
                <span className="label-caps text-accent text-[0.6rem] tracking-widest block mb-1">SENEGAL CAPITAL</span>
                <span className="font-serif text-sand-50 text-2xl font-bold">Intelligence</span>
              </div>
              <div className="text-right">
                <p className="label-caps text-sand-500 text-[0.6rem]">Report No.</p>
                <p className="font-mono text-sand-300 text-sm">{REPORT_NUMBER}</p>
              </div>
            </div>
            <div className="h-px bg-gradient-to-r from-accent via-accent/40 to-transparent mb-12 w-48" />
            <div className="mb-4">
              <span className="label-caps text-accent text-[0.65rem]">{cover.reportLabel}</span>
              <span className="label-caps text-sand-500 text-[0.6rem] ml-4">{cover.rwaLabel}</span>
            </div>
            <h1 className="font-serif text-sand-50 text-4xl font-bold leading-tight mb-6 max-w-xl">
              {cover.title}
              <span className="block text-sand-300 font-normal text-2xl mt-3">{cover.subtitle}</span>
            </h1>
            <p className="text-sand-400 text-sm leading-relaxed max-w-lg">{cover.desc}</p>
          </div>
          <div className="relative z-10">
            <div className="h-px bg-sand-200/15 mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
              {[
                { label: cover.pubDate, value: REPORT_DATE },
                { label: cover.classLabel, value: cover.classValue },
                { label: cover.prepLabel, value: cover.prepValue },
              ].map(m => (
                <div key={m.label}>
                  <p className="label-caps text-sand-600 text-[0.58rem] mb-1">{m.label}</p>
                  <p className="text-sand-300 text-xs">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-2">
              <Shield size={12} className="text-accent/60" />
              <p className="text-[0.65rem] text-sand-600">{cover.disclaimer}</p>
            </div>
          </div>
        </section>

        {/* BODY */}
        <div className="bg-white print:bg-white">
          <div data-pdf-section className="bg-muted/50 border-b border-border px-5 sm:px-8 md:px-16 print:px-12 py-5 flex flex-wrap gap-2 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-4 w-1 bg-accent rounded-full" />
              <span className="label-caps text-muted-foreground text-[0.6rem]">Senegal Capital Intelligence · {REPORT_NUMBER}</span>
            </div>
            <span className="label-caps text-muted-foreground text-[0.6rem]">{REPORT_DATE}</span>
          </div>

          <div className="px-5 sm:px-8 md:px-16 print:px-12 py-8 sm:py-12 space-y-10 sm:space-y-12">

            {/* 01 */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">{s01.label}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">{s01.title}</h2>
              <p className="body-editorial text-muted-foreground mb-4">{s01.p1}</p>
              <p className="body-editorial text-muted-foreground mb-4">{s01.p2}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                {[
                  { label: s01.stat1L, value: s01.stat1V, desc: s01.stat1D },
                  { label: s01.stat2L, value: s01.stat2V, desc: s01.stat2D },
                  { label: s01.stat3L, value: s01.stat3V, desc: s01.stat3D },
                ].map(stat => (
                  <div key={stat.label} className="data-callout">
                    <span className="label-caps text-muted-foreground text-[0.6rem] block mb-1">{stat.label}</span>
                    <div className="font-serif text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.desc}</div>
                  </div>
                ))}
              </div>
            </section>

            <div className="section-divider" />

            {/* 02 */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">{s02.label}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">{s02.title}</h2>
              <p className="body-editorial text-muted-foreground mb-4">{s02.p1}</p>
              <div className="bg-muted/30 border border-border rounded-lg p-6 my-6">
                <h3 className="font-serif text-foreground font-semibold text-lg mb-4">{s02.boxTitle}</h3>
                <div className="space-y-4">
                  {s02.items.map(item => (
                    <div key={item.title} className="flex gap-3">
                      <div className="w-1 bg-accent rounded-full shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-foreground mb-1">{item.title}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div className="section-divider" />

            {/* 03 */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">{n(L, '03 — Sector-by-Sector RWA Opportunity Analysis', '03 — Analyse Sectorielle des Opportunités RWA', '03 — 逐行业RWA机会分析', '03 — Analisi Settoriale delle Opportunità RWA')}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-6">{n(L, 'Tokenizable Asset Classes in Senegal', 'Classes d\'Actifs Tokenisables au Sénégal', '塞内加尔可代币化资产类别', 'Classi di Attivi Tokenizzabili in Senegal')}</h2>
              {sectors03.map((sector, i) => (
                <div key={sector.sector} className={`${i > 0 ? 'mt-8 pt-8 border-t border-border' : ''}`}>
                  <h3 className="font-serif text-foreground text-xl font-bold mb-4">{sector.sector}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div>
                        <p className="label-caps text-primary text-[0.6rem] mb-1">{n(L, 'Key Assets', 'Actifs Clés', '关键资产', 'Attivi Principali')}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{sector.opportunity}</p>
                      </div>
                      <div>
                        <p className="label-caps text-secondary text-[0.6rem] mb-1">{n(L, 'Tokenization Model', 'Modèle de Tokenisation', '代币化模型', 'Modello di Tokenizzazione')}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{sector.tokenModel}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="label-caps text-accent text-[0.6rem] mb-1">{n(L, 'Projected Impact', 'Impact Projeté', '预期影响', 'Impatto Previsto')}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{sector.impact}</p>
                      </div>
                      <div>
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-1">{n(L, 'Regulatory Status', 'Statut Réglementaire', '监管状态', 'Stato Regolamentare')}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{sector.regulatory}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </section>

            <div className="section-divider" />

            {/* 04 */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">{n(L, '04 — Democratizing Investment: Shared Opportunities', '04 — Démocratiser l\'Investissement : Opportunités Partagées', '04 — 民主化投资：共享机遇', '04 — Democratizzare l\'Investimento: Opportunità Condivise')}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">{n(L, 'From Exclusion to Participation', 'De l\'Exclusion à la Participation', '从排斥到参与', 'Dall\'Esclusione alla Partecipazione')}</h2>
              <p className="body-editorial text-muted-foreground mb-6">
                {n(L, 'Traditional capital markets in West Africa serve a narrow segment of institutional investors. RWA tokenization fundamentally changes who can invest, how they invest, and how returns are distributed — creating a more equitable development model.', 'Les marchés traditionnels des capitaux en Afrique de l\'Ouest servent un segment étroit d\'investisseurs institutionnels. La tokenisation RWA change fondamentalement qui peut investir, comment investir et comment les rendements sont distribués — créant un modèle de développement plus équitable.', '西非传统资本市场仅服务于狭窄的机构投资者群体。RWA代币化从根本上改变了谁可以投资、如何投资以及回报如何分配——创造更公平的发展模式。', 'I mercati dei capitali tradizionali in Africa Occidentale servono un segmento ristretto di investitori istituzionali. La tokenizzazione RWA cambia radicalmente chi può investire, come investe e come vengono distribuiti i rendimenti, creando un modello di sviluppo più equo.')}
              </p>
              <div className="overflow-x-auto rounded border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="text-left px-4 py-3 font-semibold text-[0.8rem]">{n(L, 'Dimension', 'Dimension', '维度', 'Dimensione')}</th>
                      <th className="text-left px-4 py-3 font-semibold text-[0.8rem]">{n(L, 'Traditional Model', 'Modèle Traditionnel', '传统模式', 'Modello Tradizionale')}</th>
                      <th className="text-left px-4 py-3 font-semibold text-[0.8rem]">{n(L, 'Tokenized Model', 'Modèle Tokenisé', '代币化模式', 'Modello Tokenizzato')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((row, i) => (
                      <tr key={row.dim} className={`border-t border-border ${i % 2 === 0 ? 'bg-background' : 'bg-muted/30'}`}>
                        <td className="px-4 py-3 text-foreground font-medium text-[0.8rem]">{row.dim}</td>
                        <td className="px-4 py-3 text-muted-foreground text-[0.8rem]">{row.trad}</td>
                        <td className="px-4 py-3 text-foreground font-medium text-[0.8rem]">{row.token}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <div className="section-divider" />

            {/* 05 */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">{n(L, '05 — A New Development Trajectory', '05 — Une Nouvelle Trajectoire de Développement', '05 — 新的发展轨迹', '05 — Una Nuova Traiettoria di Sviluppo')}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">{n(L, 'Leapfrogging Legacy Financial Systems', 'Dépasser les Systèmes Financiers Hérités', '跨越传统金融体系', 'Superare i Sistemi Finanziari Tradizionali')}</h2>
              <p className="body-editorial text-muted-foreground mb-4">
                {n(L, 'Just as M-Pesa enabled East Africa to leapfrog traditional banking, RWA tokenization positions Senegal to leapfrog legacy capital markets. The convergence of BCEAO\'s e-CFA digital currency initiative, the Pan-African Payment and Settlement System (PAPSS), and growing institutional appetite for digital securities creates a unique window.', 'Tout comme M-Pesa a permis à l\'Afrique de l\'Est de dépasser le système bancaire traditionnel, la tokenisation RWA positionne le Sénégal pour dépasser les marchés de capitaux hérités. La convergence de l\'initiative e-CFA de la BCEAO, du Système Panafricain de Paiement et de Règlement (PAPSS) et de l\'appétit institutionnel croissant pour les titres numériques crée une fenêtre unique.', '正如M-Pesa使东非跨越了传统银行业，RWA代币化使塞内加尔有望跨越传统资本市场。BCEAO的e-CFA数字货币倡议、泛非支付和结算系统（PAPSS）以及机构对数字证券日益增长的兴趣的融合创造了独特的窗口。', 'Come M-Pesa ha permesso all\'Africa Orientale di superare il sistema bancario tradizionale, la tokenizzazione RWA consente al Senegal di superare i mercati dei capitali tradizionali. La convergenza tra l\'iniziativa e-CFA della BCEAO, il Sistema Panafricano di Pagamento e Regolamento (PAPSS) e il crescente interesse istituzionale per i titoli digitali apre una finestra unica.')}
              </p>
              <p className="body-editorial text-muted-foreground mb-6">
                {n(L, 'Senegal\'s "Plan Sénégal Émergent" (PSE 2035) explicitly targets digital transformation as a development accelerator. RWA tokenization aligns perfectly with PSE priorities: infrastructure financing, private sector development, financial inclusion, and regional economic integration.', 'Le « Plan Sénégal Émergent » (PSE 2035) cible explicitement la transformation numérique comme accélérateur de développement. La tokenisation RWA s\'aligne parfaitement avec les priorités du PSE : financement des infrastructures, développement du secteur privé, inclusion financière et intégration économique régionale.', '塞内加尔的"新兴塞内加尔计划"（PSE 2035）明确将数字化转型作为发展加速器。RWA代币化与PSE优先事项完美契合：基础设施融资、私营部门发展、普惠金融和区域经济一体化。', 'Il « Plan Sénégal Émergent » (PSE 2035) individua esplicitamente la trasformazione digitale come acceleratore di sviluppo. La tokenizzazione RWA si allinea perfettamente alle priorità del PSE: finanziamento delle infrastrutture, sviluppo del settore privato, inclusione finanziaria e integrazione economica regionale.')}
              </p>
              <div className="bg-atlantic-900 rounded-lg p-5 sm:p-8 my-6">
                <h3 className="font-serif text-sand-50 text-lg font-bold mb-6">{n(L, 'Implementation Roadmap', 'Feuille de Route de Mise en Œuvre', '实施路线图', 'Tabella di Marcia per l\'Attuazione')}</h3>
                <div className="space-y-6">
                  {roadmap.map(phase => (
                    <div key={phase.phase} className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                      <div className="shrink-0 sm:w-28">
                        <span className="label-caps text-accent text-[0.65rem]">{phase.phase}</span>
                        <p className="text-sand-200 text-xs font-semibold mt-0.5">{phase.title}</p>
                      </div>
                      <div className="flex-1 border-l border-accent/30 pl-4">
                        <ul className="space-y-1.5">
                          {phase.items.map(item => (
                            <li key={item} className="text-sand-300 text-xs flex gap-2">
                              <span className="text-accent mt-0.5">•</span>{item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div className="section-divider" />

            {/* 06 */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">{n(L, '06 — Institutional & Regulatory Alignment', '06 — Alignement Institutionnel & Réglementaire', '06 — 制度与监管对齐', '06 — Allineamento Istituzionale e Regolamentare')}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">{n(L, 'Sovereign & Multilateral Framework', 'Cadre Souverain & Multilatéral', '主权与多边框架', 'Quadro Sovrano e Multilaterale')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {institutions.map(inst => (
                  <div key={inst.name} className="flex gap-3 p-4 bg-card border border-border rounded">
                    <div className={`w-1 self-stretch rounded-full shrink-0 ${
                      inst.type === 'Sovereign' || inst.type === 'Souverain' || inst.type === '主权' || inst.type === 'Sovrano' || inst.type === RWA_WO['Sovereign'] ? 'bg-accent' :
                      inst.type === 'DFI' ? 'bg-primary' :
                      inst.type === 'Regulatory' || inst.type === 'Réglementaire' || inst.type === '监管' || inst.type === 'Regolamentare' || inst.type === RWA_WO['Regulatory'] ? 'bg-secondary' :
                      inst.type === 'Infrastructure' || inst.type === '基础设施' || inst.type === 'Infrastruttura' || inst.type === RWA_WO['Infrastructure'] ? 'bg-emerald-500' : 'bg-muted-foreground'
                    }`} />
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="font-semibold text-foreground text-[0.85rem]">{inst.name}</p>
                        <span className="label-caps text-[0.55rem] text-muted-foreground">{inst.type}</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{inst.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="section-divider" />

            {/* Footnotes */}
            <section data-pdf-section className="pt-4">
              <div className="border-t border-border pt-6">
                <p className="label-caps text-muted-foreground text-[0.6rem] mb-4">{footnotes.label}</p>
                <div className="space-y-2 text-[0.7rem] text-muted-foreground leading-relaxed">
                  <p><sup>1</sup> {footnotes.f1}</p>
                  <p><sup>2</sup> {footnotes.f2}</p>
                  <p><sup>3</sup> {footnotes.f3}</p>
                  <p><sup>4</sup> {footnotes.f4}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <div>
                    <p className="label-caps text-muted-foreground text-[0.58rem]">Senegal Capital Intelligence</p>
                    <p className="text-xs text-muted-foreground">{n(L, 'Strategic Research', 'Recherche Stratégique', '战略研究', 'Ricerca Strategica')} · {REPORT_DATE}</p>
                  </div>
                  <p className="font-mono text-muted-foreground text-[0.65rem]">{REPORT_NUMBER}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <style>{`@media print { body { display: none !important; } }`}</style>
    </div>
  );
};

export default RWAPdf;
