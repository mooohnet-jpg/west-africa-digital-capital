import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Send, Shield, CheckCircle2, Loader2 } from 'lucide-react';
import { z } from 'zod';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import SEOHead from '@/components/SEOHead';
import ScrollReveal from '@/components/ScrollReveal';

type Category = 'deal' | 'institutional' | 'general' | 'media';

const CONTENT = {
  en: {
    back: 'Back',
    seoTitle: 'Contact — Senegal Capital Intelligence',
    seoDesc: 'Direct institutional liaison desk for deal submissions, sovereign stakeholders and general inquiries in West Africa.',
    label: 'Institutional Liaison',
    title: 'Contact the Desk',
    intro: 'Inquiries are received directly and reviewed by the principal. Submissions are logged securely and typically answered within 24–48 hours (West Africa Time / Central European Time).',
    catLabel: 'Inquiry Type',
    cats: {
      deal: 'Deal Inquiry / Project Submission',
      institutional: 'Institutional or Public Stakeholder',
      general: 'General Question',
      media: 'Media & Speaking',
    },
    name: 'Full Name',
    namePh: 'Your full name',
    email: 'Email for Reply',
    emailPh: 'name@organisation.com',
    org: 'Organisation / Role',
    orgPh: 'Optional',
    message: 'Message',
    messagePh: 'Outline your inquiry, project or mandate.',
    submit: 'Send Message',
    sending: 'Sending…',
    successTitle: 'Message Received',
    successBody: 'Your inquiry has been logged securely. You will receive a reply at the email address provided.',
    another: 'Send another message',
    errGeneric: 'Your message could not be sent. Please try again.',
    errName: 'Please enter your name.',
    errEmail: 'Please enter a valid email address.',
    errMessage: 'Please write your message.',
    vdrTitle: 'Confidential Deal Materials',
    vdrBody: 'For financial models, term sheets or data room clearance, submit a formal Institutional Access Request instead.',
    vdrCta: 'Institutional Access Request',
    noteTitle: 'Confidentiality',
    noteBody: 'This is not an offer or solicitation of securities. Information submitted is treated as confidential and is used solely to respond to your inquiry.',
    base: 'Base of operations: Dakar, Senegal — international correspondence.',
  },
  fr: {
    back: 'Retour',
    seoTitle: 'Contact — Senegal Capital Intelligence',
    seoDesc: 'Bureau de liaison institutionnelle pour soumissions de projets, acteurs souverains et demandes générales en Afrique de l\'Ouest.',
    label: 'Liaison Institutionnelle',
    title: 'Contacter le Bureau',
    intro: 'Les demandes sont reçues directement et examinées par le responsable. Les soumissions sont enregistrées de manière sécurisée et traitées généralement sous 24 à 48 heures (heure d\'Afrique de l\'Ouest / heure d\'Europe centrale).',
    catLabel: 'Type de Demande',
    cats: {
      deal: 'Demande de Transaction / Soumission de Projet',
      institutional: 'Acteur Institutionnel ou Public',
      general: 'Question Générale',
      media: 'Médias & Interventions',
    },
    name: 'Nom Complet',
    namePh: 'Votre nom complet',
    email: 'E-mail pour Réponse',
    emailPh: 'nom@organisation.com',
    org: 'Organisation / Fonction',
    orgPh: 'Facultatif',
    message: 'Message',
    messagePh: 'Décrivez votre demande, votre projet ou votre mandat.',
    submit: 'Envoyer le Message',
    sending: 'Envoi…',
    successTitle: 'Message Reçu',
    successBody: 'Votre demande a été enregistrée de manière sécurisée. Vous recevrez une réponse à l\'adresse e-mail indiquée.',
    another: 'Envoyer un autre message',
    errGeneric: 'Votre message n\'a pas pu être envoyé. Veuillez réessayer.',
    errName: 'Veuillez saisir votre nom.',
    errEmail: 'Veuillez saisir une adresse e-mail valide.',
    errMessage: 'Veuillez rédiger votre message.',
    vdrTitle: 'Documents Confidentiels',
    vdrBody: 'Pour les modèles financiers, les term sheets ou l\'accès à la data room, veuillez soumettre une demande d\'accès institutionnel.',
    vdrCta: 'Demande d\'Accès Institutionnel',
    noteTitle: 'Confidentialité',
    noteBody: 'Ceci ne constitue ni une offre ni une sollicitation de valeurs mobilières. Les informations transmises sont traitées de manière confidentielle et utilisées uniquement pour répondre à votre demande.',
    base: 'Base opérationnelle : Dakar, Sénégal — correspondance internationale.',
  },
  it: {
    back: 'Indietro',
    seoTitle: 'Contatti — Senegal Capital Intelligence',
    seoDesc: 'Desk di collegamento istituzionale per proposte di progetto, interlocutori sovrani e richieste generali in Africa occidentale.',
    label: 'Collegamento Istituzionale',
    title: 'Contatta il Desk',
    intro: 'Le richieste sono ricevute direttamente ed esaminate dal responsabile. Gli invii sono registrati in modo sicuro e generalmente evasi entro 24–48 ore (ora dell\'Africa occidentale / ora dell\'Europa centrale).',
    catLabel: 'Tipo di Richiesta',
    cats: {
      deal: 'Richiesta Operazione / Proposta di Progetto',
      institutional: 'Interlocutore Istituzionale o Pubblico',
      general: 'Domanda Generale',
      media: 'Media & Interventi',
    },
    name: 'Nome Completo',
    namePh: 'Il tuo nome completo',
    email: 'E-mail per la Risposta',
    emailPh: 'nome@organizzazione.com',
    org: 'Organizzazione / Ruolo',
    orgPh: 'Facoltativo',
    message: 'Messaggio',
    messagePh: 'Descrivi la tua richiesta, il progetto o il mandato.',
    submit: 'Invia Messaggio',
    sending: 'Invio in corso…',
    successTitle: 'Messaggio Ricevuto',
    successBody: 'La tua richiesta è stata registrata in modo sicuro. Riceverai una risposta all\'indirizzo e-mail indicato.',
    another: 'Invia un altro messaggio',
    errGeneric: 'Non è stato possibile inviare il messaggio. Riprova.',
    errName: 'Inserisci il tuo nome.',
    errEmail: 'Inserisci un indirizzo e-mail valido.',
    errMessage: 'Scrivi il tuo messaggio.',
    vdrTitle: 'Materiali Riservati',
    vdrBody: 'Per modelli finanziari, term sheet o accesso alla data room, invia una richiesta formale di accesso istituzionale.',
    vdrCta: 'Richiesta di Accesso Istituzionale',
    noteTitle: 'Riservatezza',
    noteBody: 'Il presente non costituisce offerta né sollecitazione all\'investimento. Le informazioni trasmesse sono trattate come riservate e utilizzate esclusivamente per rispondere alla richiesta.',
    base: 'Base operativa: Dakar, Senegal — corrispondenza internazionale.',
  },
  wo: {
    back: 'Dellu Gannaaw',
    seoTitle: 'Jokkoo — Senegal Capital Intelligence',
    seoDesc: 'Bërëbu jokkoo bu dëkkukaay ngir yónnee projet, kurél nguur yi ak laaj yu yaatu ci Afrik Sowu-jant.',
    label: 'Jokkoo bu Dëkkukaay',
    title: 'Jokkoo ak Bërëb bi',
    intro: 'Laaj yi ñu leen di jot ci lu jub, njiit li moo leen di seetaale. Yónnee yi ñu leen di denc ci wàll gu wóor te ñu tontu leen ci diggante 24 ba 48 waxtu (waxtu Afrik Sowu-jant / waxtu Tugal Digg).',
    catLabel: 'Xeetu Laaj bi',
    cats: {
      deal: 'Laaju Jëf-jël / Yónnee Projet',
      institutional: 'Kurél bu Dëkkukaay walla bu Nguur',
      general: 'Laaj bu Yaatu',
      media: 'Xibaar & Waxtaan',
    },
    name: 'Tur bu Mat',
    namePh: 'Sa tur bu mat',
    email: 'Email ngir Tontu',
    emailPh: 'tur@kurel.com',
    org: 'Kurél / Palaas',
    orgPh: 'Soo ko bëggee',
    message: 'Bataaxal',
    messagePh: 'Wax nu sa laaj, sa projet walla sa mandaa.',
    submit: 'Yónnee Bataaxal bi',
    sending: 'Mungi yónnee…',
    successTitle: 'Bataaxal bi Jot na',
    successBody: 'Sa laaj denc nañu ko ci wàll gu wóor. Dinga jot tontu ci email bi nga joxe.',
    another: 'Yónnee beneen bataaxal',
    errGeneric: 'Bataaxal bi mënul yónnee. Jéemaat ko.',
    errName: 'Bind sa tur.',
    errEmail: 'Bind email bu baax.',
    errMessage: 'Bind sa bataaxal.',
    vdrTitle: 'Dokimaa yu Sekere',
    vdrBody: 'Ngir modèle koppar, term sheet walla ubbi data room, yónnee laaju sàll bu dëkkukaay.',
    vdrCta: 'Laaju Sàll bu Dëkkukaay',
    noteTitle: 'Sekere',
    noteBody: 'Lii du jébbal walla ñaan ngir jënd aksiyoŋ. Xibaar yi ngay joxe, sekere lañu, te ci tontu sa laaj rekk lañu leen di jëfandikoo.',
    base: 'Bërëbu liggéey: Ndakaaru, Senegaal — jokkoo ci àddina si.',
  },
  zh: {
    back: '返回',
    seoTitle: '联系我们 — 塞内加尔资本情报',
    seoDesc: '面向项目提交、主权机构及一般咨询的西非机构联络窗口。',
    label: '机构联络',
    title: '联系业务台',
    intro: '所有咨询均直接接收并由负责人本人审阅。提交内容将被安全存档，通常在 24 至 48 小时内回复（西非时间／中欧时间）。',
    catLabel: '咨询类型',
    cats: {
      deal: '交易咨询／项目提交',
      institutional: '机构或公共部门',
      general: '一般问题',
      media: '媒体与演讲',
    },
    name: '姓名',
    namePh: '您的姓名',
    email: '回复邮箱',
    emailPh: 'name@organisation.com',
    org: '机构／职务',
    orgPh: '选填',
    message: '留言内容',
    messagePh: '请简述您的咨询、项目或委托事项。',
    submit: '发送信息',
    sending: '发送中…',
    successTitle: '信息已收到',
    successBody: '您的咨询已安全存档，我们将通过您提供的邮箱回复。',
    another: '再发送一条信息',
    errGeneric: '信息发送失败，请重试。',
    errName: '请填写姓名。',
    errEmail: '请填写有效的邮箱地址。',
    errMessage: '请填写留言内容。',
    vdrTitle: '机密交易材料',
    vdrBody: '如需财务模型、条款清单或数据室权限，请提交正式的机构准入申请。',
    vdrCta: '机构准入申请',
    noteTitle: '保密声明',
    noteBody: '本页面不构成证券要约或招揽。您提交的信息将被视为机密，仅用于回复您的咨询。',
    base: '运营基地：塞内加尔达喀尔 — 接受国际往来。',
  },
} as const;

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  organization: z.string().trim().max(200),
  message: z.string().trim().min(1).max(4000),
});

const Contact = () => {
  const { language } = useLanguage();
  const c = CONTENT[language as keyof typeof CONTENT] ?? CONTENT.en;

  const [category, setCategory] = useState<Category>('deal');
  const [form, setForm] = useState({ name: '', email: '', organization: '', message: '' });
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim()) return setError(c.errName);
    if (!z.string().trim().email().safeParse(form.email).success) return setError(c.errEmail);
    if (!form.message.trim()) return setError(c.errMessage);

    const parsed = schema.safeParse(form);
    if (!parsed.success) return setError(c.errGeneric);

    setSending(true);
    const { error: dbError } = await supabase.from('contact_messages').insert({
      name: parsed.data.name,
      email: parsed.data.email,
      organization: parsed.data.organization || null,
      category,
      message: parsed.data.message,
      status: 'unread',
    });
    setSending(false);

    if (dbError) { setError(c.errGeneric); return; }
    setSent(true);
    setForm({ name: '', email: '', organization: '', message: '' });
  };

  const inputClass = 'w-full px-4 py-3 text-sm bg-atlantic-800 border border-sand-200/15 rounded text-sand-100 placeholder:text-sand-500 focus:border-accent/60 focus:ring-1 focus:ring-accent/30 focus:outline-none transition-all';
  const labelClass = 'label-caps text-[0.6rem] text-sand-400 mb-2 block';

  return (
    <div className="min-h-screen pt-16 bg-atlantic-900">
      <SEOHead
        title={c.seoTitle}
        description={c.seoDesc}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: c.title,
          description: c.seoDesc,
        }}
      />

      <div className="container mx-auto px-4 py-12 sm:py-16 max-w-5xl">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sand-400 hover:text-accent text-xs transition-colors mb-8">
          <ArrowLeft size={12} />
          {c.back}
        </Link>

        <ScrollReveal variant="fade-up">
          <span className="label-caps text-accent text-[0.62rem] tracking-widest block mb-2">{c.label}</span>
          <h1 className="font-serif text-sand-50 text-3xl sm:text-4xl font-bold mb-4">{c.title}</h1>
          <p className="text-sand-300 text-sm leading-relaxed max-w-2xl">{c.intro}</p>
          <p className="text-sand-500 text-xs mt-3">{c.base}</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
          {/* Form */}
          <div className="lg:col-span-2">
            {sent ? (
              <div className="bg-atlantic-800/60 border border-accent/30 rounded p-8 text-center">
                <CheckCircle2 size={32} className="text-accent mx-auto mb-4" />
                <h2 className="font-serif text-sand-50 text-xl font-semibold mb-2">{c.successTitle}</h2>
                <p className="text-sand-300 text-sm leading-relaxed max-w-md mx-auto">{c.successBody}</p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 text-accent hover:text-accent-light text-sm transition-colors"
                >
                  {c.another} →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-atlantic-800/40 border border-sand-200/10 rounded p-5 sm:p-8">
                <div className="mb-6">
                  <label className={labelClass}>{c.catLabel}</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(Object.keys(c.cats) as Category[]).map(key => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCategory(key)}
                        className={`px-3 py-2.5 text-xs text-left rounded border transition-all ${
                          category === key
                            ? 'border-accent/60 bg-accent/10 text-accent font-medium'
                            : 'border-sand-200/15 text-sand-300 hover:border-sand-200/40 hover:text-sand-100'
                        }`}
                      >
                        {c.cats[key]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className={labelClass}>{c.name} *</label>
                    <input className={inputClass} value={form.name} maxLength={120} onChange={e => set('name', e.target.value)} placeholder={c.namePh} />
                  </div>
                  <div>
                    <label className={labelClass}>{c.email} *</label>
                    <input type="email" className={inputClass} value={form.email} maxLength={255} onChange={e => set('email', e.target.value)} placeholder={c.emailPh} />
                  </div>
                </div>

                <div className="mb-4">
                  <label className={labelClass}>{c.org}</label>
                  <input className={inputClass} value={form.organization} maxLength={200} onChange={e => set('organization', e.target.value)} placeholder={c.orgPh} />
                </div>

                <div className="mb-5">
                  <label className={labelClass}>{c.message} *</label>
                  <textarea
                    className={`${inputClass} min-h-[150px] resize-none`}
                    value={form.message}
                    maxLength={4000}
                    onChange={e => set('message', e.target.value)}
                    placeholder={c.messagePh}
                  />
                  <p className="text-right text-[0.65rem] text-sand-500 mt-1">{form.message.length}/4000</p>
                </div>

                {error && (
                  <p className="text-red-400 text-xs mb-4">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 text-sm font-semibold rounded hover:bg-accent-light transition-colors disabled:opacity-50"
                >
                  {sending ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                  {sending ? c.sending : c.submit}
                </button>
              </form>
            )}
          </div>

          {/* Side column */}
          <div className="space-y-5">
            <div className="bg-atlantic-800/40 border border-accent/25 rounded p-5">
              <div className="flex items-center gap-2 mb-2">
                <Shield size={14} className="text-accent" />
                <h3 className="label-caps text-accent text-[0.62rem]">{c.vdrTitle}</h3>
              </div>
              <p className="text-sand-300 text-xs leading-relaxed mb-4">{c.vdrBody}</p>
              <Link
                to="/access-request"
                className="inline-flex items-center gap-1.5 text-accent hover:text-accent-light text-xs font-medium transition-colors"
              >
                {c.vdrCta}
                <ArrowRight size={12} />
              </Link>
            </div>

            <div className="bg-atlantic-800/20 border border-sand-200/10 rounded p-5">
              <h3 className="label-caps text-sand-400 text-[0.6rem] mb-2">{c.noteTitle}</h3>
              <p className="text-sand-400 text-xs leading-relaxed">{c.noteBody}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
