import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SEOHead from '@/components/SEOHead';

const PrivacyPolicy = () => {
  const { language } = useLanguage();
  const lang = language === 'wo' ? 'fr' : language;

  const t = lang === 'fr' ? {
    back: 'Retour',
    title: 'Politique de Confidentialité',
    subtitle: 'Senegal Capital Intelligence — Cadre de protection des données',
    lastUpdated: 'Dernière mise à jour : Février 2026',
    s1: '1. Collecte de Données',
    s1p: 'Nous collectons les informations que vous fournissez lors de l\'inscription, y compris votre nom, adresse e-mail institutionnelle, organisation et fonction. Des données d\'utilisation sont collectées automatiquement pour améliorer nos services.',
    s2: '2. Utilisation des Données',
    s2p: 'Vos données sont utilisées exclusivement pour : fournir l\'accès à l\'intelligence d\'investissement, personnaliser votre expérience portail, communiquer les mises à jour de recherche, et répondre aux obligations réglementaires.',
    s3: '3. Partage de Données',
    s3p: 'Nous ne vendons ni ne partageons vos données personnelles avec des tiers, sauf obligation légale. Les données agrégées et anonymisées peuvent être utilisées à des fins analytiques.',
    s4: '4. Sécurité',
    s4p: 'Nous employons des mesures de sécurité conformes aux normes institutionnelles, incluant le chiffrement au repos et en transit, des contrôles d\'accès basés sur les rôles, et des audits de sécurité réguliers.',
    s5: '5. Conservation',
    s5p: 'Les données sont conservées pendant la durée de votre relation avec la plateforme. Vous pouvez demander la suppression de vos données à tout moment en contactant notre équipe.',
    s6: '6. Contact',
    s6p: 'Pour toute question relative à la confidentialité, veuillez contacter notre délégué à la protection des données via le portail d\'intelligence.',
  } : lang === 'zh' ? {
    back: '返回',
    title: '隐私政策',
    subtitle: 'Senegal Capital Intelligence — 数据保护框架',
    lastUpdated: '最后更新：2026年2月',
    s1: '1. 数据收集',
    s1p: '我们收集您在注册时提供的信息，包括姓名、机构邮箱、组织和职务。使用数据会自动收集以改善我们的服务。',
    s2: '2. 数据使用',
    s2p: '您的数据仅用于：提供投资情报访问、个性化您的门户体验、传达研究更新以及满足监管义务。',
    s3: '3. 数据共享',
    s3p: '我们不会向第三方出售或共享您的个人数据，除非法律要求。汇总的匿名数据可能用于分析目的。',
    s4: '4. 安全性',
    s4p: '我们采用机构级安全措施，包括静态和传输加密、基于角色的访问控制以及定期安全审计。',
    s5: '5. 数据保留',
    s5p: '数据在您与平台的关系持续期间保留。您可以随时联系我们的团队请求删除您的数据。',
    s6: '6. 联系方式',
    s6p: '如有隐私相关问题，请通过情报门户联系我们的数据保护官。',
  } : {
    back: 'Back',
    title: 'Privacy Policy',
    subtitle: 'Senegal Capital Intelligence — Data Protection Framework',
    lastUpdated: 'Last updated: February 2026',
    s1: '1. Data Collection',
    s1p: 'We collect information you provide during registration, including your name, institutional email, organization, and role. Usage data is collected automatically to improve our services.',
    s2: '2. Data Usage',
    s2p: 'Your data is used exclusively to: provide access to investment intelligence, personalize your portal experience, communicate research updates, and meet regulatory obligations.',
    s3: '3. Data Sharing',
    s3p: 'We do not sell or share your personal data with third parties unless required by law. Aggregated, anonymized data may be used for analytical purposes.',
    s4: '4. Security',
    s4p: 'We employ institutional-grade security measures including encryption at rest and in transit, role-based access controls, and regular security audits.',
    s5: '5. Data Retention',
    s5p: 'Data is retained for the duration of your relationship with the platform. You may request data deletion at any time by contacting our team.',
    s6: '6. Contact',
    s6p: 'For privacy-related inquiries, please contact our data protection officer through the intelligence portal.',
  };

  return (
    <div className="min-h-screen pt-16">
      <SEOHead title="Privacy Policy — Senegal Capital Intelligence" description="Privacy policy for Senegal Capital Intelligence platform — data handling, institutional confidentiality, and user rights." />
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
          <p className="text-sand-500 text-sm">{t.lastUpdated}</p>
        </div>
      </section>
      <div className="container mx-auto px-4 py-12 max-w-3xl space-y-8">
        {[
          { h: t.s1, p: t.s1p },
          { h: t.s2, p: t.s2p },
          { h: t.s3, p: t.s3p },
          { h: t.s4, p: t.s4p },
          { h: t.s5, p: t.s5p },
          { h: t.s6, p: t.s6p },
        ].map(s => (
          <div key={s.h}>
            <h2 className="font-serif text-foreground text-xl font-bold mb-3">{s.h}</h2>
            <p className="text-muted-foreground leading-relaxed">{s.p}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrivacyPolicy;
