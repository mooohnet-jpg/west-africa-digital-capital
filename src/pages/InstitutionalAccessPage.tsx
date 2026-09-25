import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Shield, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const CONTENT = {
  en: {
    back: 'Back', title: 'Institutional Access', subtitle: 'Eligibility & Verification Framework',
    intro: 'Senegal Capital Intelligence provides exclusive access to sovereign-grade investment intelligence. Institutional access is reserved for verified partners meeting the following criteria.',
    eligTitle: 'Eligibility Criteria',
    elig: ['Sovereign wealth funds and government entities', 'Institutional investors (pension funds, insurance companies, endowments)', 'Development Finance Institutions (DFIs)', 'Investment banks and mandated financial advisors', 'Family offices with a minimum of $50M under management', 'Accredited research organizations'],
    processTitle: 'Verification Process',
    steps: ['Submit access request form', 'Institutional identity and email domain verification', 'Compliance team review (within 48 hours)', 'Full intelligence portal access activation'],
    accessTitle: 'Access Tiers',
    tiers: [
      { name: 'Authenticated', desc: 'Deal pipeline, basic research, country dossiers' },
      { name: 'Verified Institutional', desc: 'Full analytics, premium reports, institutional documents, expression of interest forms' },
    ],
    cta: 'Request Institutional Access',
  },
  fr: {
    back: 'Retour', title: 'Accès Institutionnel', subtitle: 'Cadre d\'Éligibilité & Vérification',
    intro: 'Senegal Capital Intelligence offre un accès exclusif à l\'intelligence d\'investissement de qualité souveraine. L\'accès institutionnel est réservé aux partenaires vérifiés répondant aux critères suivants.',
    eligTitle: 'Critères d\'Éligibilité',
    elig: ['Fonds souverains et entités gouvernementales', 'Investisseurs institutionnels (fonds de pension, assurances, fonds de dotation)', 'Institutions de financement du développement (DFI)', 'Banques d\'investissement et conseillers financiers mandatés', 'Family offices avec un minimum de $50M sous gestion', 'Organisations de recherche accréditées'],
    processTitle: 'Processus de Vérification',
    steps: ['Soumission du formulaire de demande d\'accès', 'Vérification de l\'identité institutionnelle et du domaine e-mail', 'Examen par l\'équipe de conformité (sous 48 heures)', 'Activation de l\'accès complet au portail d\'intelligence'],
    accessTitle: 'Niveaux d\'Accès',
    tiers: [
      { name: 'Authentifié', desc: 'Pipeline de transactions, recherche de base, dossiers pays' },
      { name: 'Institutionnel Vérifié', desc: 'Analyses complètes, rapports premium, documents institutionnels, formulaires d\'expression d\'intérêt' },
    ],
    cta: 'Demander l\'Accès Institutionnel',
  },
  it: {
    back: 'Indietro', title: 'Accesso Istituzionale', subtitle: 'Quadro di Ammissibilità e Verifica',
    intro: 'Senegal Capital Intelligence offre un accesso esclusivo a intelligence d\'investimento di livello sovrano. L\'accesso istituzionale è riservato a partner verificati che soddisfano i criteri seguenti.',
    eligTitle: 'Criteri di Ammissibilità',
    elig: ['Fondi sovrani ed enti governativi', 'Investitori istituzionali (fondi pensione, compagnie assicurative, fondazioni)', 'Istituzioni di finanza allo sviluppo (DFI)', 'Banche d\'investimento e consulenti finanziari mandatari', 'Family office con almeno 50 milioni di dollari in gestione', 'Organizzazioni di ricerca accreditate'],
    processTitle: 'Processo di Verifica',
    steps: ['Invio del modulo di richiesta di accesso', 'Verifica dell\'identità istituzionale e del dominio e-mail', 'Esame da parte del team di conformità (entro 48 ore)', 'Attivazione dell\'accesso completo al portale intelligence'],
    accessTitle: 'Livelli di Accesso',
    tiers: [
      { name: 'Autenticato', desc: 'Pipeline delle operazioni, ricerca di base, dossier per Paese' },
      { name: 'Istituzionale Verificato', desc: 'Analisi complete, report premium, documenti istituzionali, moduli di manifestazione d\'interesse' },
    ],
    cta: 'Richiedi l\'Accesso Istituzionale',
  },
  wo: {
    back: 'Dellu Gannaaw', title: 'Sàll bu Dëkkukaay', subtitle: 'Tëralin ci Man a Bokk ak Firnde',
    intro: 'Senegal Capital Intelligence dafay joxe sàll bu ñu tëj ci xam-xamu jëf-jël bu kawe. Sàll bu dëkkukaay bi, ay partenaire yu ñu firndeel rekk a ko am, ñi mengoo ak sart yii.',
    eligTitle: 'Sart yi ngir Bokk',
    elig: ['Fonds yu nguur yi ak kurél yu nguur yi', 'Investisër yu dëkkukaay (fonds pension, kurél assurance, fondation)', 'Dëkkukaay yu finansye yu yokkute (DFI)', 'Bànk yu jëf-jël ak jubluwaykat yu koppar yu am mandaa', 'Family office yu yor lu ëpp 50 milyoŋ dolaar', 'Kurél gëstu yu ñu nangu'],
    processTitle: 'Yoonu Firnde bi',
    steps: ['Yónnee formileer bu dëlëstu sàll bi', 'Firndeel dëkkukaay bi ak domeenu email bi', 'Ekipu mëngelu bi seetaale ko (ci 48 waxtu)', 'Ubbi sàll bu mat ci potaayu xam-xam bi'],
    accessTitle: 'Tolluwaayu Sàll yi',
    tiers: [
      { name: 'Ku ñu Dëggal', desc: 'Pipeline deal yi, gëstu bu ndaw, dosey réew yi' },
      { name: 'Dëkkukaay bu ñu Firndeel', desc: 'Saytu bu mat, rapoor premium, dokimaa yu dëkkukaay, formileer ngir wone sa bëgg-bëgg' },
    ],
    cta: 'Laaj Sàll bu Dëkkukaay',
  },
  zh: {
    back: '返回', title: '机构准入', subtitle: '资格与验证框架',
    intro: 'Senegal Capital Intelligence提供主权级投资情报的独家访问权限。机构准入仅限符合以下标准的验证合作伙伴。',
    eligTitle: '资格标准',
    elig: ['主权基金和政府实体', '机构投资者（养老基金、保险公司、捐赠基金）', '发展融资机构（DFI）', '投资银行和受委托的财务顾问', '管理规模超过5000万美元的家族办公室', '经认证的研究机构'],
    processTitle: '验证流程',
    steps: ['提交访问申请表', '验证机构身份和邮箱域名', '合规团队审核（48小时内）', '激活情报门户完整访问权限'],
    accessTitle: '访问级别',
    tiers: [
      { name: '已认证', desc: '交易管道、基础研究、国家档案' },
      { name: '已验证机构', desc: '完整分析、高级报告、机构文件、意向表达表单' },
    ],
    cta: '申请机构准入',
  },
} as const;

const InstitutionalAccessPage = () => {
  const { language } = useLanguage();
  const t = CONTENT[language] ?? CONTENT.en;

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <Link to="/" className="inline-flex items-center gap-2 text-sand-400 hover:text-sand-200 text-sm mb-8 transition-colors">
            <ArrowLeft size={14} /> {t.back}
          </Link>
          <div className="flex items-center gap-3 mb-6">
            <Shield size={20} className="text-accent" />
            <span className="label-caps text-accent text-[0.65rem]">{t.subtitle}</span>
          </div>
          <h1 className="display-lg text-sand-50 mb-3">{t.title}</h1>
          <p className="text-sand-300 text-sm max-w-xl">{t.intro}</p>
        </div>
      </section>
      <div className="container mx-auto px-4 py-12 max-w-3xl space-y-12">
        <div>
          <h2 className="font-serif text-foreground text-2xl font-bold mb-5">{t.eligTitle}</h2>
          <div className="space-y-3">
            {t.elig.map(item => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2 size={16} className="text-secondary shrink-0 mt-0.5" />
                <p className="text-muted-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="section-divider" />
        <div>
          <h2 className="font-serif text-foreground text-2xl font-bold mb-5">{t.processTitle}</h2>
          <div className="space-y-4">
            {t.steps.map((step, i) => (
              <div key={step} className="flex items-start gap-4">
                <div className="w-8 h-8 bg-accent/10 border border-accent/30 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-accent text-sm font-bold">{i + 1}</span>
                </div>
                <p className="text-foreground pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="section-divider" />
        <div>
          <h2 className="font-serif text-foreground text-2xl font-bold mb-5">{t.accessTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.tiers.map(tier => (
              <div key={tier.name} className="bg-card border border-border rounded p-5 shadow-card">
                <h3 className="font-serif text-foreground font-semibold mb-2">{tier.name}</h3>
                <p className="text-sm text-muted-foreground">{tier.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center pt-4">
          <Link to="/access-request" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors">
            <ArrowRight size={14} /> {t.cta}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default InstitutionalAccessPage;
