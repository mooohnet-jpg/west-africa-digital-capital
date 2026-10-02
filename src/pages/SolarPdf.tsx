import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Shield, Sun, Zap, DollarSign, Users, TrendingUp, Globe, Loader2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useRef, useState } from 'react';
import { downloadPdfFromElement } from '@/lib/pdf-utils';
import { SOLAR_WO } from './solar-pdf-wo';

const DATES: Record<string,string> = { en: 'February 2026', fr: 'Février 2026', zh: '2026年2月', it: 'Febbraio 2026', wo: 'Féewiriye 2026' };
const REPORT_NUMBER = 'SCI-SOLAR-2026-002';

const SolarPdf = () => {
  const { language } = useLanguage();
  const isWo = language === 'wo';
  const lang: string = isWo ? 'en' : language;
  const w = (str: string) => (isWo ? (SOLAR_WO[str] ?? str) : str);
  const REPORT_DATE = DATES[language] ?? DATES.en;
  const contentRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!contentRef.current || downloading) return;
    setDownloading(true);
    try {
      await downloadPdfFromElement(
        contentRef.current,
        `SCI-Solar-Tokenization-${language.toUpperCase()}-2026.pdf`,
      );
    } catch (err) { console.error('PDF failed:', err); }
    finally { setDownloading(false); }
  };

  const labelsRaw = lang === 'fr'
    ? { back: 'Retour à ARR & Numérique', download: 'Télécharger le PDF', downloading: 'Génération…',
        coverTitle: 'Tokenisation de l\'Énergie Solaire',
        coverSub: 'Répondre aux Besoins Énergétiques du Sénégal grâce à l\'Innovation Numérique et la Coopération Sino-Africaine',
        coverDesc: 'Comment les actifs solaires tokenisés peuvent combler le déficit énergétique, autonomiser les communautés rurales et créer de nouvelles opportunités de monétisation grâce à des partenariats stratégiques avec les fabricants solaires chinois.',
        pubDate: 'Date de Publication', classification: 'Classification', preparedBy: 'Préparé par',
        classValue: 'Stratégique — Distribution Ouverte', prepValue: 'Équipe de Recherche SCI',
        s01: '01 — Résumé Exécutif', s01Title: 'L\'Opportunité Solaire au Sénégal',
        s01p1: 'Le Sénégal bénéficie d\'un rayonnement solaire exceptionnel de 5,5 à 6,5 kWh/m²/jour, le plaçant parmi les marchés solaires les plus attractifs d\'Afrique. Avec un taux d\'électrification rurale de seulement 43% et une demande énergétique croissante de 8% par an, la tokenisation des actifs solaires offre une solution transformatrice.',
        s01p2: 'Ce rapport analyse comment la tokenisation des projets solaires — des mini-réseaux ruraux aux fermes solaires à l\'échelle industrielle — peut démocratiser l\'investissement, accélérer le déploiement et créer des flux de revenus durables pour les communautés locales, le tout en coopération avec les producteurs solaires chinois de pointe.',
        stat1L: 'Potentiel Solaire', stat1V: '2 500 MW', stat1D: 'Capacité solaire installable estimée',
        stat2L: 'Partenariat Chinois', stat2V: '70%', stat2D: 'Part de la Chine dans la production mondiale de panneaux solaires',
        stat3L: 'Déficit Électrification', stat3V: '57%', stat3D: 'Population rurale sans accès fiable',
        s02: '02 — Coopération Sino-Sénégalaise', s02Title: 'Partenariat Stratégique avec les Fabricants Chinois',
        s02p1: 'La Chine domine la chaîne d\'approvisionnement solaire mondiale, produisant 80% des cellules photovoltaïques et 70% des panneaux. Les principaux fabricants — LONGi, JA Solar, Trina Solar, JinkoSolar — offrent des technologies de pointe à des coûts compétitifs.',
        s02p2: 'Les projets tokenisés créent un nouveau canal de financement permettant aux fabricants chinois de participer directement à l\'écosystème financier des projets, au-delà de la simple vente d\'équipements.',
        s03: '03 — Modèles de Tokenisation', s03Title: 'Structures de Tokenisation Solaire',
        s04: '04 — Opportunités de Monétisation', s04Title: 'Flux de Revenus & Monétisation',
        s05: '05 — Impact Communautaire', s05Title: 'Servir les Communautés',
        s06: '06 — Feuille de Route', s06Title: 'Plan de Mise en Œuvre',
      }
    : lang === 'zh'
    ? { back: '返回实物资产与数字化', download: '下载PDF', downloading: '生成中…',
        coverTitle: '太阳能代币化',
        coverSub: '通过数字创新与中非合作应对塞内加尔能源需求',
        coverDesc: '代币化太阳能资产如何弥合能源缺口、赋能农村社区、创造新的货币化机会，并与中国太阳能制造商建立战略合作伙伴关系。',
        pubDate: '发布日期', classification: '分类', preparedBy: '编制',
        classValue: '战略性——公开分发', prepValue: 'SCI研究团队',
        s01: '01 — 执行摘要', s01Title: '塞内加尔太阳能机遇',
        s01p1: '塞内加尔拥有5.5-6.5 kWh/m²/天的卓越太阳辐射量，是非洲最具吸引力的太阳能市场之一。农村电气化率仅43%，能源需求年增长8%，太阳能资产代币化提供了变革性解决方案。',
        s01p2: '本报告分析了太阳能项目代币化——从农村微电网到工业规模太阳能农场——如何民主化投资、加速部署，并为当地社区创造可持续收入流，同时与中国领先的太阳能制造商合作。',
        stat1L: '太阳能潜力', stat1V: '2,500 MW', stat1D: '可安装太阳能容量估计',
        stat2L: '中国合作', stat2V: '70%', stat2D: '中国在全球太阳能面板生产中的份额',
        stat3L: '电气化缺口', stat3V: '57%', stat3D: '缺乏可靠电力的农村人口',
        s02: '02 — 中塞合作', s02Title: '与中国制造商的战略合作',
        s02p1: '中国主导全球太阳能供应链，生产80%的光伏电池和70%的面板。领先制造商——隆基、晶澳、天合光能、晶科能源——以有竞争力的成本提供尖端技术。',
        s02p2: '代币化项目为中国制造商创造了新的融资渠道，使其不仅限于设备销售，还能直接参与项目金融生态系统。',
        s03: '03 — 代币化模型', s03Title: '太阳能代币化结构',
        s04: '04 — 货币化机会', s04Title: '收入流与货币化',
        s05: '05 — 社区影响', s05Title: '服务社区',
        s06: '06 — 路线图', s06Title: '实施计划',
      }
    : lang === 'it'
    ? { back: 'Torna a RWA & Digitale', download: 'Scarica il PDF', downloading: 'Generazione…',
        coverTitle: 'Tokenizzazione dell\'Energia Solare',
        coverSub: 'Rispondere al Fabbisogno Energetico del Senegal tramite Innovazione Digitale e Cooperazione Sino-Africana',
        coverDesc: 'Come gli attivi solari tokenizzati possono colmare il divario energetico, dare autonomia alle comunità rurali e creare nuove opportunità di monetizzazione attraverso partenariati strategici con i produttori solari cinesi.',
        pubDate: 'Data di Pubblicazione', classification: 'Classificazione', preparedBy: 'A cura di',
        classValue: 'Strategico — Distribuzione Aperta', prepValue: 'Team di Ricerca SCI',
        s01: '01 — Sintesi Esecutiva', s01Title: 'L\'Opportunità Solare in Senegal',
        s01p1: 'Il Senegal gode di un irraggiamento solare eccezionale, pari a 5,5-6,5 kWh/m²/giorno, che lo colloca tra i mercati solari più attrattivi dell\'Africa. Con un\'elettrificazione rurale ferma al 43% e una domanda energetica in crescita dell\'8% annuo, la tokenizzazione degli attivi solari offre una soluzione trasformativa.',
        s01p2: 'Il rapporto analizza come la tokenizzazione dei progetti solari — dalle micro-reti rurali agli impianti di scala industriale — possa democratizzare l\'investimento, accelerare la realizzazione e generare flussi di reddito sostenibili per le comunità locali, in cooperazione con i principali produttori solari cinesi.',
        stat1L: 'Potenziale Solare', stat1V: '2.500 MW', stat1D: 'Capacità solare installabile stimata',
        stat2L: 'Partenariato Cinese', stat2V: '70%', stat2D: 'Quota cinese della produzione mondiale di pannelli solari',
        stat3L: 'Divario di Elettrificazione', stat3V: '57%', stat3D: 'Popolazione rurale priva di accesso affidabile',
        s02: '02 — Cooperazione Sino-Senegalese', s02Title: 'Partenariato Strategico con i Produttori Cinesi',
        s02p1: 'La Cina domina la filiera solare mondiale, producendo l\'80% delle celle fotovoltaiche e il 70% dei pannelli. I principali produttori — LONGi, JA Solar, Trina Solar, JinkoSolar — offrono tecnologie all\'avanguardia a costi competitivi.',
        s02p2: 'I progetti tokenizzati creano un nuovo canale di finanziamento che consente ai produttori cinesi di partecipare direttamente all\'ecosistema finanziario dei progetti, oltre la semplice vendita di apparecchiature.',
        s03: '03 — Modelli di Tokenizzazione', s03Title: 'Strutture di Tokenizzazione Solare',
        s04: '04 — Opportunità di Monetizzazione', s04Title: 'Flussi di Ricavo e Monetizzazione',
        s05: '05 — Impatto sulle Comunità', s05Title: 'Al Servizio delle Comunità',
        s06: '06 — Tabella di Marcia', s06Title: 'Piano di Attuazione',
      }
    : { back: 'Back to RWA & Digital', download: 'Download PDF', downloading: 'Generating…',
        coverTitle: 'Solar Energy Tokenization',
        coverSub: 'Addressing Senegal\'s Energy Needs Through Digital Innovation & Sino-African Cooperation',
        coverDesc: 'How tokenized solar assets can bridge the energy gap, empower rural communities, and create new monetization opportunities through strategic partnerships with Chinese solar manufacturers.',
        pubDate: 'Publication Date', classification: 'Classification', preparedBy: 'Prepared by',
        classValue: 'Strategic — Open Distribution', prepValue: 'SCI Research Team',
        s01: '01 — Executive Summary', s01Title: 'The Solar Opportunity in Senegal',
        s01p1: 'Senegal enjoys exceptional solar irradiation of 5.5–6.5 kWh/m²/day, positioning it among Africa\'s most attractive solar markets. With rural electrification at only 43% and energy demand growing at 8% annually, tokenization of solar assets offers a transformative solution.',
        s01p2: 'This report analyzes how solar project tokenization — from rural mini-grids to utility-scale solar farms — can democratize investment, accelerate deployment, and create sustainable revenue streams for local communities, all in cooperation with leading Chinese solar manufacturers.',
        stat1L: 'Solar Potential', stat1V: '2,500 MW', stat1D: 'Estimated installable solar capacity',
        stat2L: 'Chinese Partnership', stat2V: '70%', stat2D: 'China\'s share of global solar panel production',
        stat3L: 'Electrification Gap', stat3V: '57%', stat3D: 'Rural population without reliable power',
        s02: '02 — Sino-Senegalese Cooperation', s02Title: 'Strategic Partnership with Chinese Manufacturers',
        s02p1: 'China dominates the global solar supply chain, producing 80% of photovoltaic cells and 70% of panels. Leading manufacturers — LONGi, JA Solar, Trina Solar, JinkoSolar — offer cutting-edge technology at competitive costs.',
        s02p2: 'Tokenized projects create a new financing channel enabling Chinese manufacturers to participate directly in the project finance ecosystem, beyond equipment sales.',
        s03: '03 — Tokenization Models', s03Title: 'Solar Tokenization Structures',
        s04: '04 — Monetization Opportunities', s04Title: 'Revenue Streams & Monetization',
        s05: '05 — Community Impact', s05Title: 'Serving Communities',
        s06: '06 — Implementation Roadmap', s06Title: 'Implementation Plan',
      };

  const labels = Object.fromEntries(Object.entries(labelsRaw).map(([k, v]) => [k, w(v)])) as typeof labelsRaw;

  const tokenModelsRaw = lang === 'fr' ? [
    { title: 'Tokens de Revenu Solaire', desc: 'Propriété fractionnée de fermes solaires avec distribution automatique des revenus via contrats intelligents. Rendement estimé: 12-18% par an.', icon: Sun },
    { title: 'Obligations Vertes Tokenisées', desc: 'Instruments de dette à revenu fixe adossés aux flux de trésorerie des projets solaires, avec coupon de 7-9% et maturité de 10-15 ans.', icon: DollarSign },
    { title: 'Tokens de Mini-Réseau Communautaire', desc: 'Les communautés rurales détiennent collectivement des mini-réseaux solaires via des tokens, recevant des dividendes des paiements d\'électricité.', icon: Users },
    { title: 'Crédits Carbone Tokenisés', desc: 'Les projets solaires génèrent des crédits carbone vérifiés, tokenisés pour une négociation transparente sur les marchés mondiaux.', icon: Globe },
  ] : lang === 'zh' ? [
    { title: '太阳能收益代币', desc: '太阳能农场的分额所有权，通过智能合约自动分配收入。预估收益率：年化12-18%。', icon: Sun },
    { title: '代币化绿色债券', desc: '以太阳能项目现金流为支撑的固定收益债务工具，票息7-9%，期限10-15年。', icon: DollarSign },
    { title: '社区微电网代币', desc: '农村社区通过代币集体拥有太阳能微电网，从电费中获得分红。', icon: Users },
    { title: '代币化碳信用', desc: '太阳能项目生成经验证的碳信用，代币化后在全球市场透明交易。', icon: Globe },
  ] : lang === 'it' ? [
    { title: 'Token sui Ricavi Solari', desc: 'Proprietà frazionata di impianti solari con distribuzione automatica dei ricavi tramite smart contract. Rendimento stimato: 12-18% annuo.', icon: Sun },
    { title: 'Obbligazioni Verdi Tokenizzate', desc: 'Strumenti di debito a reddito fisso garantiti dai flussi di cassa dei progetti solari, con cedola del 7-9% e scadenza 10-15 anni.', icon: DollarSign },
    { title: 'Token di Micro-Rete Comunitaria', desc: 'Le comunità rurali possiedono collettivamente micro-reti solari tramite token, ricevendo dividendi dai pagamenti dell\'elettricità.', icon: Users },
    { title: 'Crediti di Carbonio Tokenizzati', desc: 'I progetti solari generano crediti di carbonio verificati, tokenizzati per una negoziazione trasparente sui mercati globali.', icon: Globe },
  ] : [
    { title: 'Solar Revenue Tokens', desc: 'Fractional ownership of solar farms with automatic revenue distribution via smart contracts. Estimated yield: 12-18% per annum.', icon: Sun },
    { title: 'Tokenized Green Bonds', desc: 'Fixed-income debt instruments backed by solar project cash flows, with 7-9% coupon and 10-15 year maturity.', icon: DollarSign },
    { title: 'Community Mini-Grid Tokens', desc: 'Rural communities collectively own solar mini-grids through tokens, receiving dividends from electricity payments.', icon: Users },
    { title: 'Tokenized Carbon Credits', desc: 'Solar projects generate verified carbon credits, tokenized for transparent trading on global markets.', icon: Globe },
  ];

  const tokenModels = tokenModelsRaw.map(m => ({ ...m, title: w(m.title), desc: w(m.desc) }));

  const monetizationRaw = lang === 'fr' ? [
    { stream: 'Vente d\'Électricité (PPA)', value: '$0.08-0.12/kWh', growth: '+15% p.a.', desc: 'Contrats d\'achat d\'énergie à long terme avec SENELEC et consommateurs industriels' },
    { stream: 'Crédits Carbone', value: '$12-25/tCO2e', growth: '+20% p.a.', desc: 'Crédits carbone vérifiés sous les normes Gold Standard et Verra' },
    { stream: 'Dividendes Communautaires', value: '5-8% rendement', growth: 'Stable', desc: 'Distribution trimestrielle aux détenteurs de tokens communautaires' },
    { stream: 'Revenu de Stockage', value: '$0.03/kWh', growth: '+25% p.a.', desc: 'Systèmes de stockage par batterie fournissant la stabilisation du réseau' },
    { stream: 'Services de Données', value: '$50K-200K/an', growth: '+30% p.a.', desc: 'Données météorologiques et énergétiques IoT vendues aux institutions de recherche' },
  ] : lang === 'zh' ? [
    { stream: '电力销售（PPA）', value: '$0.08-0.12/kWh', growth: '+15%/年', desc: '与SENELEC和工业用户签订的长期购电协议' },
    { stream: '碳信用', value: '$12-25/tCO2e', growth: '+20%/年', desc: '经Gold Standard和Verra标准验证的碳信用' },
    { stream: '社区分红', value: '5-8%收益率', growth: '稳定', desc: '向社区代币持有者每季度分配' },
    { stream: '储能收入', value: '$0.03/kWh', growth: '+25%/年', desc: '电池储能系统提供电网稳定服务' },
    { stream: '数据服务', value: '$5万-20万/年', growth: '+30%/年', desc: 'IoT气象和能源数据出售给研究机构' },
  ] : lang === 'it' ? [
    { stream: 'Vendita di Elettricità (PPA)', value: '$0,08-0,12/kWh', growth: '+15% annuo', desc: 'Contratti di acquisto di energia a lungo termine con SENELEC e utenti industriali' },
    { stream: 'Crediti di Carbonio', value: '$12-25/tCO2e', growth: '+20% annuo', desc: 'Crediti di carbonio verificati secondo gli standard Gold Standard e Verra' },
    { stream: 'Dividendi Comunitari', value: 'Rendimento 5-8%', growth: 'Stabile', desc: 'Distribuzione trimestrale ai detentori di token comunitari' },
    { stream: 'Ricavi da Accumulo', value: '$0,03/kWh', growth: '+25% annuo', desc: 'Sistemi di accumulo a batteria per la stabilizzazione della rete' },
    { stream: 'Servizi Dati', value: '$50K-200K/anno', growth: '+30% annuo', desc: 'Dati meteorologici ed energetici IoT venduti a istituti di ricerca' },
  ] : [
    { stream: 'Electricity Sales (PPA)', value: '$0.08-0.12/kWh', growth: '+15% p.a.', desc: 'Long-term power purchase agreements with SENELEC and industrial off-takers' },
    { stream: 'Carbon Credits', value: '$12-25/tCO2e', growth: '+20% p.a.', desc: 'Verified carbon credits under Gold Standard and Verra standards' },
    { stream: 'Community Dividends', value: '5-8% yield', growth: 'Stable', desc: 'Quarterly distribution to community token holders' },
    { stream: 'Storage Revenue', value: '$0.03/kWh', growth: '+25% p.a.', desc: 'Battery storage systems providing grid stabilization services' },
    { stream: 'Data Services', value: '$50K-200K/yr', growth: '+30% p.a.', desc: 'IoT weather and energy data sold to research institutions' },
  ];
  const monetization = monetizationRaw.map(r => ({ stream: w(r.stream), value: w(r.value), growth: w(r.growth), desc: w(r.desc) }));

  return (
    <div className="min-h-screen bg-muted/60 pt-16">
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

      <div ref={contentRef} className="max-w-4xl mx-auto my-8 shadow-2xl">
        {/* COVER */}
        <section data-pdf-section className="bg-atlantic-900 min-h-[560px] sm:min-h-[900px] flex flex-col justify-between p-5 sm:p-8 md:p-16 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, hsl(45,80%,55%) 0%, transparent 50%), radial-gradient(circle at 20% 80%, hsl(38,62%,52%) 0%, transparent 40%)' }} />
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
            <div className="h-px bg-gradient-to-r from-yellow-400 via-yellow-400/40 to-transparent mb-12 w-48" />
            <div className="mb-4 flex items-center gap-3">
              <Sun className="text-yellow-400" size={28} />
              <span className="label-caps text-yellow-400 text-[0.65rem]">{w(lang === 'fr' ? 'Rapport de Recherche Stratégique' : lang === 'zh' ? '战略研究报告' : lang === 'it' ? 'Rapporto di Ricerca Strategica' : 'Strategic Research Report')}</span>
            </div>
            <h1 className="font-serif text-sand-50 text-4xl font-bold leading-tight mb-6 max-w-xl">
              {labels.coverTitle}
              <span className="block text-sand-300 font-normal text-xl mt-3">{labels.coverSub}</span>
            </h1>
            <p className="text-sand-400 text-sm leading-relaxed max-w-lg">{labels.coverDesc}</p>
          </div>
          <div className="relative z-10">
            <div className="h-px bg-sand-200/15 mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
              {[
                { label: labels.pubDate, value: REPORT_DATE },
                { label: labels.classification, value: labels.classValue },
                { label: labels.preparedBy, value: labels.prepValue },
              ].map(m => (
                <div key={m.label}>
                  <p className="label-caps text-sand-600 text-[0.58rem] mb-1">{m.label}</p>
                  <p className="text-sand-300 text-xs">{m.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BODY */}
        <div className="bg-white">
          <div data-pdf-section className="bg-muted/50 border-b border-border px-5 sm:px-8 md:px-16 py-5 flex flex-wrap gap-2 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-4 w-1 bg-yellow-500 rounded-full" />
              <span className="label-caps text-muted-foreground text-[0.6rem]">Senegal Capital Intelligence · {REPORT_NUMBER}</span>
            </div>
            <span className="label-caps text-muted-foreground text-[0.6rem]">{REPORT_DATE}</span>
          </div>

          <div className="px-5 sm:px-8 md:px-16 py-8 sm:py-12 space-y-10 sm:space-y-12">
            {/* 01 - Executive Summary */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-yellow-600 text-[0.65rem] border-l-2 border-yellow-500 pl-3">{labels.s01}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">{labels.s01Title}</h2>
              <p className="body-editorial text-muted-foreground mb-4">{labels.s01p1}</p>
              <p className="body-editorial text-muted-foreground mb-6">{labels.s01p2}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: labels.stat1L, value: labels.stat1V, desc: labels.stat1D },
                  { label: labels.stat2L, value: labels.stat2V, desc: labels.stat2D },
                  { label: labels.stat3L, value: labels.stat3V, desc: labels.stat3D },
                ].map(s => (
                  <div key={s.label} className="data-callout">
                    <span className="label-caps text-muted-foreground text-[0.6rem] block mb-1">{s.label}</span>
                    <div className="font-serif text-2xl font-bold text-foreground mb-1">{s.value}</div>
                    <div className="text-xs text-muted-foreground">{s.desc}</div>
                  </div>
                ))}
              </div>
            </section>

            <div className="section-divider" />

            {/* 02 - Chinese Partnership */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-yellow-600 text-[0.65rem] border-l-2 border-yellow-500 pl-3">{labels.s02}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">{labels.s02Title}</h2>
              <p className="body-editorial text-muted-foreground mb-4">{labels.s02p1}</p>
              <p className="body-editorial text-muted-foreground mb-6">{labels.s02p2}</p>
              {/* China solar production graph */}
              <div className="bg-muted/30 border border-border rounded-lg p-6">
                <h3 className="font-serif text-foreground font-semibold text-sm mb-4">
                  {w(lang === 'fr' ? 'Part de Production Mondiale de Panneaux Solaires' : lang === 'zh' ? '全球太阳能面板产能分布' : lang === 'it' ? 'Quota Mondiale di Produzione di Pannelli Solari' : 'Global Solar Panel Production Share')}
                </h3>
                <div className="space-y-3">
                  {[
                    { name: w(lang === 'fr' ? 'Chine' : lang === 'zh' ? '中国' : lang === 'it' ? 'Cina' : 'China'), pct: 70, color: 'bg-red-500' },
                    { name: w(lang === 'fr' ? 'Asie du Sud-Est' : lang === 'zh' ? '东南亚' : lang === 'it' ? 'Sud-est asiatico' : 'Southeast Asia'), pct: 12, color: 'bg-yellow-500' },
                    { name: w(lang === 'fr' ? 'Union Européenne' : lang === 'zh' ? '欧盟' : lang === 'it' ? 'Unione Europea' : 'European Union'), pct: 8, color: 'bg-blue-500' },
                    { name: w(lang === 'fr' ? 'Inde' : lang === 'zh' ? '印度' : lang === 'it' ? 'India' : 'India'), pct: 5, color: 'bg-green-500' },
                    { name: w(lang === 'fr' ? 'Autres' : lang === 'zh' ? '其他' : lang === 'it' ? 'Altri' : 'Others'), pct: 5, color: 'bg-gray-400' },
                  ].map(item => (
                    <div key={item.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-foreground font-medium">{item.name}</span>
                        <span className="text-muted-foreground">{item.pct}%</span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div className="section-divider" />

            {/* 03 - Tokenization Models */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-yellow-600 text-[0.65rem] border-l-2 border-yellow-500 pl-3">{labels.s03}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-6">{labels.s03Title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tokenModels.map(m => (
                  <div key={m.title} className="bg-card border border-border rounded p-6 shadow-sm">
                    <div className="w-10 h-10 rounded bg-yellow-500/10 flex items-center justify-center mb-4">
                      <m.icon size={18} className="text-yellow-600" />
                    </div>
                    <h3 className="font-serif font-semibold text-foreground text-base mb-2">{m.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{m.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="section-divider" />

            {/* 04 - Monetization */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-yellow-600 text-[0.65rem] border-l-2 border-yellow-500 pl-3">{labels.s04}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-6">{labels.s04Title}</h2>
              <div className="overflow-x-auto rounded border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="text-left px-4 py-3 font-semibold text-[0.8rem]">{w(lang === 'fr' ? 'Flux de Revenus' : lang === 'zh' ? '收入流' : lang === 'it' ? 'Flusso di Ricavo' : 'Revenue Stream')}</th>
                      <th className="text-left px-4 py-3 font-semibold text-[0.8rem]">{w(lang === 'fr' ? 'Valeur' : lang === 'zh' ? '价值' : lang === 'it' ? 'Valore' : 'Value')}</th>
                      <th className="text-left px-4 py-3 font-semibold text-[0.8rem]">{w(lang === 'fr' ? 'Croissance' : lang === 'zh' ? '增长' : lang === 'it' ? 'Crescita' : 'Growth')}</th>
                      <th className="text-left px-4 py-3 font-semibold text-[0.8rem]">{w(lang === 'fr' ? 'Description' : lang === 'zh' ? '描述' : lang === 'it' ? 'Descrizione' : 'Description')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monetization.map((r, i) => (
                      <tr key={r.stream} className={`border-t border-border ${i % 2 === 0 ? 'bg-background' : 'bg-muted/30'}`}>
                        <td className="px-4 py-3 text-foreground font-medium text-[0.8rem]">{r.stream}</td>
                        <td className="px-4 py-3 font-mono text-yellow-700 font-semibold text-[0.8rem]">{r.value}</td>
                        <td className="px-4 py-3 text-green-600 font-medium text-[0.8rem]">{r.growth}</td>
                        <td className="px-4 py-3 text-muted-foreground text-[0.75rem]">{r.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Investment projection graph */}
              <div className="mt-6 bg-muted/30 border border-border rounded-lg p-6">
                <h3 className="font-serif text-foreground font-semibold text-sm mb-4">
                  {w(lang === 'fr' ? 'Projection d\'Investissement Solaire Tokenisé — Sénégal (M$)' : lang === 'zh' ? '代币化太阳能投资预测——塞内加尔（百万美元）' : lang === 'it' ? 'Proiezione degli Investimenti Solari Tokenizzati — Senegal (M$)' : 'Tokenized Solar Investment Projection — Senegal ($M)')}
                </h3>
                <div className="flex items-end gap-2 h-40">
                  {[
                    { year: '2026', val: 15, h: 15 },
                    { year: '2027', val: 45, h: 30 },
                    { year: '2028', val: 120, h: 50 },
                    { year: '2029', val: 250, h: 70 },
                    { year: '2030', val: 500, h: 100 },
                  ].map(b => (
                    <div key={b.year} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-[0.6rem] font-mono text-foreground font-semibold">${b.val}M</span>
                      <div className="w-full bg-gradient-to-t from-yellow-600 to-yellow-400 rounded-t" style={{ height: `${b.h}%` }} />
                      <span className="text-[0.6rem] text-muted-foreground">{b.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div className="section-divider" />

            {/* 05 - Community Impact */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-yellow-600 text-[0.65rem] border-l-2 border-yellow-500 pl-3">{labels.s05}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">{labels.s05Title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(lang === 'fr' ? [
                  { icon: Zap, title: 'Électrification Rurale', desc: '500+ villages ciblés pour des mini-réseaux solaires alimentant irrigation, éducation et santé.' },
                  { icon: Users, title: 'Emplois Locaux', desc: '15 000+ emplois directs dans l\'installation, la maintenance et la gestion communautaire.' },
                  { icon: TrendingUp, title: 'Inclusion Économique', desc: 'Investissement minimum de 10$ permet aux petits épargnants de participer à l\'infrastructure solaire.' },
                ] : lang === 'zh' ? [
                  { icon: Zap, title: '农村电气化', desc: '500+个村庄成为太阳能微电网目标，为灌溉、教育和医疗供电。' },
                  { icon: Users, title: '当地就业', desc: '安装、维护和社区管理领域创造15,000+个直接就业岗位。' },
                  { icon: TrendingUp, title: '经济包容', desc: '最低10美元投资使小储户可以参与太阳能基础设施。' },
                ] : lang === 'it' ? [
                  { icon: Zap, title: 'Elettrificazione Rurale', desc: 'Oltre 500 villaggi individuati per micro-reti solari a servizio di irrigazione, istruzione e sanità.' },
                  { icon: Users, title: 'Occupazione Locale', desc: 'Oltre 15.000 posti di lavoro diretti in installazione, manutenzione e gestione comunitaria.' },
                  { icon: TrendingUp, title: 'Inclusione Economica', desc: 'Un investimento minimo di 10 dollari consente ai piccoli risparmiatori di partecipare all\'infrastruttura solare.' },
                ] : [
                  { icon: Zap, title: 'Rural Electrification', desc: '500+ villages targeted for solar mini-grids powering irrigation, education, and healthcare.' },
                  { icon: Users, title: 'Local Employment', desc: '15,000+ direct jobs in installation, maintenance, and community management.' },
                  { icon: TrendingUp, title: 'Economic Inclusion', desc: '$10 minimum investment enables small savers to participate in solar infrastructure.' },
                ]).map(it => ({ ...it, title: w(it.title), desc: w(it.desc) })).map(item => (
                  <div key={item.title} className="data-callout text-center">
                    <item.icon size={24} className="text-yellow-600 mx-auto mb-3" />
                    <h3 className="font-serif font-semibold text-foreground text-sm mb-2">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="section-divider" />

            {/* 06 - Roadmap */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-yellow-600 text-[0.65rem] border-l-2 border-yellow-500 pl-3">{labels.s06}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-6">{labels.s06Title}</h2>
              <div className="bg-atlantic-900 rounded-lg p-5 sm:p-8">
                <div className="space-y-6">
                  {(lang === 'fr' ? [
                    { phase: 'Phase 1 (2026)', title: 'Pilote', items: ['Accord avec LONGi/JA Solar pour 50MW de capacité', 'Premier mini-réseau tokenisé — village de Fatick', 'Cadre réglementaire BCEAO pour les tokens solaires'] },
                    { phase: 'Phase 2 (2027)', title: 'Expansion', items: ['200MW de capacité solaire tokenisée', 'Intégration du stockage par batterie CATL', 'Lancement de la plateforme de marché secondaire'] },
                    { phase: 'Phase 3 (2028-2030)', title: 'Échelle', items: ['1 000MW cible — autosuffisance énergétique', '5Md$ d\'actifs solaires tokenisés sous gestion', 'Réplication du modèle dans 5 pays CEDEAO'] },
                  ] : lang === 'zh' ? [
                    { phase: '第一阶段 (2026)', title: '试点', items: ['与隆基/晶澳签署50MW产能协议', '首个代币化微电网——法蒂克村', 'BCEAO太阳能代币监管框架'] },
                    { phase: '第二阶段 (2027)', title: '扩展', items: ['200MW代币化太阳能容量', '整合宁德时代电池储能', '启动二级市场交易平台'] },
                    { phase: '第三阶段 (2028-2030)', title: '规模化', items: ['1,000MW目标——能源自给', '50亿美元代币化太阳能资产管理规模', '模式复制到5个西非经共体国家'] },
                  ] : lang === 'it' ? [
                    { phase: 'Fase 1 (2026)', title: 'Pilota', items: ['Accordo con LONGi/JA Solar per 50 MW di capacità', 'Prima micro-rete tokenizzata — villaggio di Fatick', 'Quadro regolamentare BCEAO per i token solari'] },
                    { phase: 'Fase 2 (2027)', title: 'Espansione', items: ['200 MW di capacità solare tokenizzata', 'Integrazione dell\'accumulo a batteria CATL', 'Lancio della piattaforma di mercato secondario'] },
                    { phase: 'Fase 3 (2028-2030)', title: 'Scala', items: ['Obiettivo 1.000 MW — autosufficienza energetica', '5 miliardi di dollari di attivi solari tokenizzati in gestione', 'Replica del modello in 5 Paesi CEDEAO'] },
                  ] : [
                    { phase: 'Phase 1 (2026)', title: 'Pilot', items: ['MOU with LONGi/JA Solar for 50MW capacity', 'First tokenized mini-grid — Fatick village', 'BCEAO regulatory framework for solar tokens'] },
                    { phase: 'Phase 2 (2027)', title: 'Expansion', items: ['200MW tokenized solar capacity', 'CATL battery storage integration', 'Secondary market platform launch'] },
                    { phase: 'Phase 3 (2028-2030)', title: 'Scale', items: ['1,000MW target — energy self-sufficiency', '$5B tokenized solar assets under management', 'Model replication across 5 ECOWAS countries'] },
                  ]).map(ph => ({ phase: w(ph.phase), title: w(ph.title), items: ph.items.map(w) })).map(phase => (
                    <div key={phase.phase} className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                      <div className="shrink-0 sm:w-28">
                        <span className="label-caps text-yellow-400 text-[0.65rem]">{phase.phase}</span>
                        <p className="text-sand-200 text-xs font-semibold mt-0.5">{phase.title}</p>
                      </div>
                      <div className="flex-1 border-l border-yellow-400/30 pl-4">
                        <ul className="space-y-1.5">
                          {phase.items.map(item => (
                            <li key={item} className="text-sand-300 text-xs flex gap-2">
                              <span className="text-yellow-400 mt-0.5">•</span>{item}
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

            {/* Footnotes */}
            <section data-pdf-section className="pt-4">
              <div className="border-t border-border pt-6">
                <p className="label-caps text-muted-foreground text-[0.6rem] mb-4">
                  {w(lang === 'fr' ? 'Notes & Avertissements' : lang === 'zh' ? '注释与免责声明' : lang === 'it' ? 'Note e Avvertenze' : 'Footnotes & Disclaimers')}
                </p>
                <div className="space-y-2 text-[0.7rem] text-muted-foreground leading-relaxed">
                  <p><sup>1</sup> {w(lang === 'fr' ? 'Les données solaires proviennent de l\'IRENA, de la Banque Mondiale (ESMAP) et du PERACOD.' : lang === 'zh' ? '太阳能数据来源于IRENA、世界银行（ESMAP）和PERACOD。' : lang === 'it' ? 'Dati solari tratti da IRENA, Banca Mondiale (ESMAP) e PERACOD.' : 'Solar data sourced from IRENA, World Bank (ESMAP), and PERACOD.')}</p>
                  <p><sup>2</sup> {w(lang === 'fr' ? 'Les données de fabrication chinoise proviennent de l\'Association Chinoise de l\'Industrie Photovoltaïque (CPIA) 2025.' : lang === 'zh' ? '中国制造数据来源于中国光伏行业协会（CPIA）2025年报告。' : lang === 'it' ? 'Dati sulla produzione cinese dalla China Photovoltaic Industry Association (CPIA) 2025.' : 'Chinese manufacturing data from China Photovoltaic Industry Association (CPIA) 2025.')}</p>
                  <p><sup>3</sup> {w(lang === 'fr' ? 'Ce document est préparé à des fins d\'information et d\'analyse uniquement. Il ne constitue pas un conseil en investissement.' : lang === 'zh' ? '本文件仅供信息和分析目的。不构成投资建议。' : lang === 'it' ? 'Il presente documento è redatto esclusivamente a fini informativi e di analisi. Non costituisce consulenza in materia di investimenti.' : 'This document is prepared for informational and analytical purposes only. It does not constitute investment advice.')}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <div>
                    <p className="label-caps text-muted-foreground text-[0.58rem]">Senegal Capital Intelligence</p>
                    <p className="text-xs text-muted-foreground">{w('Strategic Research')} · {REPORT_DATE}</p>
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

export default SolarPdf;
