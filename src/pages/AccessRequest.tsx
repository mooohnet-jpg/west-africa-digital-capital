import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, ArrowRight, ArrowLeft, CheckCircle, Building2, User, Target, FileCheck, Send, ChevronDown } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/i18n/LanguageContext';

type Step = 1 | 2 | 3 | 4 | 5;

interface FormData {
  orgName: string;
  orgType: string;
  country: string;
  aum: string;
  firstName: string;
  lastName: string;
  title: string;
  role: string;
  email: string;
  password: string;
  areas: string[];
  investmentHorizon: string;
  compliance: boolean;
  ndaAccepted: boolean;
}

/* ─── Custom Select Dropdown ─── */
const CustomSelect = ({
  value,
  placeholder,
  options,
  onChange,
}: {
  value: string;
  placeholder: string;
  options: string[];
  onChange: (val: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className={`w-full px-4 py-3 text-sm bg-atlantic-800 border rounded text-left flex items-center justify-between transition-all
          ${open ? 'border-accent/60 ring-1 ring-accent/30' : 'border-sand-200/15'}
          ${value ? 'text-sand-100' : 'text-sand-500'}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <ChevronDown size={14} className={`text-sand-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute z-50 mt-1 w-full bg-atlantic-800 border border-sand-200/20 rounded shadow-lg max-h-60 overflow-y-auto">
          {options.map(opt => (
            <button
              key={opt}
              type="button"
              onClick={() => { onChange(opt); setOpen(false); }}
              className={`w-full text-left px-4 py-2.5 text-sm transition-colors
                ${opt === value ? 'bg-accent/15 text-accent font-medium' : 'text-sand-300 hover:bg-atlantic-700 hover:text-sand-100'}`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const AccessRequest = () => {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const ar = t.accessRequestPage;

  const AREAS_OF_INTEREST = [ar.area1, ar.area2, ar.area3, ar.area4, ar.area5, ar.area6, ar.area7, ar.area8];
  const ROLES = [ar.role1, ar.role2, ar.role3, ar.role4, ar.role5, ar.role6, ar.role7, ar.role8];
  const INSTITUTION_TYPES = [ar.instType1, ar.instType2, ar.instType3, ar.instType4, ar.instType5, ar.instType6, ar.instType7, ar.instType8, ar.instType9];
  const stepMeta = [
    { num: 1, label: ar.step1, icon: Building2 },
    { num: 2, label: ar.step2, icon: User },
    { num: 3, label: ar.step3, icon: Target },
    { num: 4, label: ar.step4, icon: FileCheck },
    { num: 5, label: ar.step5, icon: Send },
  ];

  const HORIZONS = [ar.horizon1, ar.horizon2, ar.horizon3, ar.horizon4];

  const [step, setStep] = useState<Step>(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>({
    orgName: '', orgType: '', country: '', aum: '',
    firstName: '', lastName: '', title: '', role: '', email: '', password: '',
    areas: [],
    investmentHorizon: '',
    compliance: false, ndaAccepted: false,
  });

  const set = (key: keyof FormData, val: unknown) =>
    setForm(prev => ({ ...prev, [key]: val }));

  const toggleArea = (area: string) => {
    set('areas', form.areas.includes(area)
      ? form.areas.filter(a => a !== area)
      : [...form.areas, area]
    );
  };

  const canProceed = (): boolean => {
    if (step === 1) return !!form.orgName.trim() && !!form.orgType && !!form.country.trim();
    if (step === 2) return !!form.firstName.trim() && !!form.lastName.trim() && !!form.email.trim() && !!form.role && form.password.length >= 8;
    if (step === 3) return form.areas.length > 0;
    if (step === 4) return form.compliance && form.ndaAccepted;
    return true;
  };

  const next = () => { if (step < 5) setStep((step + 1) as Step); };
  const back = () => { if (step > 1) setStep((step - 1) as Step); };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    const fullName = `${form.firstName} ${form.lastName}`.trim();

    const { error: signUpError } = await signUp(form.email, form.password, fullName, form.orgName);
    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    try {
      const { VITE_SUPABASE_PROJECT_ID } = import.meta.env;
      await fetch(
        `https://${VITE_SUPABASE_PROJECT_ID}.supabase.co/functions/v1/notify-admin-signup`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'apikey': import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
          body: JSON.stringify({ fullName, institution: form.orgName, email: form.email }),
        }
      ).catch(() => {});
    } catch (_) { /* silent */ }

    setSubmitted(true);
    setLoading(false);
  };

  const inputClass = `w-full px-4 py-3 text-sm bg-atlantic-800 border border-sand-200/15 rounded
    focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30
    text-sand-100 placeholder-sand-500 transition-all`;

  const labelClass = 'label-caps text-sand-400 text-[0.65rem] block mb-1.5';

  return (
    <div className="min-h-screen bg-atlantic-900 flex flex-col">
      <div className="h-0.5 bg-gradient-gold" />

      <div className="flex-1 flex items-start justify-center px-4 py-16 sm:py-20">
        <div className="w-full max-w-lg">

          <Link to="/" className="inline-flex items-center gap-2 text-sand-500 hover:text-sand-300 text-sm mb-10 transition-colors">
            <ArrowLeft size={14} />
            {ar.returnToPlat}
          </Link>

          {submitted ? (
            <div className="text-center animate-fade-in-up">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/20 border border-secondary/40 mb-6">
                <CheckCircle size={28} className="text-secondary" />
              </div>
              <h2 className="font-serif text-sand-50 text-2xl font-bold mb-3">{ar.submittedTitle}</h2>
              <p className="text-sand-400 text-sm mb-4">{ar.submittedBody}</p>
              <p className="text-sand-500 text-xs mb-8">
                {ar.submittedVerify}{' '}
                <span className="text-accent">{form.email}</span>.
              </p>
              <Link to="/login" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-bold text-sm rounded hover:bg-accent-light transition-colors">
                {ar.submittedGoToSignIn}
                <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded bg-accent/10 border border-accent/30 mb-5">
                  <Shield size={20} className="text-accent" />
                </div>
                <h1 className="font-serif text-sand-50 text-2xl font-bold mb-2">{ar.title}</h1>
                <p className="text-sand-400 text-sm max-w-sm mx-auto">{ar.subtitle}</p>
              </div>

              <div className="flex items-center justify-between mb-3 sm:mb-8 sm:px-2">
                {stepMeta.map((s, idx) => {
                  const Icon = s.icon;
                  const isActive = step === s.num;
                  const isDone = step > s.num;
                  return (
                    <div key={s.num} className={`flex items-center gap-0 ${idx < stepMeta.length - 1 ? 'flex-1 min-w-0' : 'shrink-0'}`}>
                      <div className="flex flex-col items-center shrink-0">
                        <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-semibold transition-all
                          ${isActive ? 'bg-accent text-atlantic-900' : ''}
                          ${isDone ? 'bg-secondary text-sand-50' : ''}
                          ${!isActive && !isDone ? 'bg-atlantic-800 text-sand-500 border border-sand-200/15' : ''}`}>
                          {isDone ? <CheckCircle size={14} /> : <Icon size={14} />}
                        </div>
                        <span className={`hidden sm:block mt-1 text-[0.6rem] font-medium whitespace-nowrap
                          ${isActive ? 'text-accent' : 'text-sand-500'}`}>
                          {s.label}
                        </span>
                      </div>
                      {idx < stepMeta.length - 1 && (
                        <div className={`flex-1 min-w-[8px] h-px mx-1 sm:mb-4 transition-colors
                          ${step > s.num ? 'bg-secondary' : 'bg-atlantic-700'}`} />
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="sm:hidden text-center text-[0.7rem] text-accent font-medium mb-6">
                {step}/5 — {stepMeta[step - 1].label}
              </p>


              {error && (
                <div className="flex items-start gap-3 p-4 bg-red-950/40 border border-red-500/30 rounded mb-5">
                  <p className="text-red-300 text-sm">{error}</p>
                </div>
              )}

              <div className="bg-atlantic-800 border border-sand-200/10 rounded p-5 sm:p-8 animate-fade-in">

                {step === 1 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 mb-5 pb-4 border-b border-sand-200/10">
                      <Building2 size={16} className="text-accent" />
                      <span className="font-semibold text-sand-100 text-sm">{ar.orgDetailsTitle}</span>
                    </div>
                    <div>
                      <label className={labelClass}>{ar.instNameLabel}</label>
                      <input className={inputClass} placeholder={ar.instNamePlaceholder}
                        value={form.orgName} onChange={e => set('orgName', e.target.value)} maxLength={100} />
                    </div>
                    <div>
                      <label className={labelClass}>{ar.instTypeLabel}</label>
                      <CustomSelect
                        value={form.orgType}
                        placeholder={ar.instTypePlaceholder}
                        options={INSTITUTION_TYPES}
                        onChange={val => set('orgType', val)}
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>{ar.countryLabel}</label>
                        <input className={inputClass} placeholder={ar.countryPlaceholder}
                          value={form.country} onChange={e => set('country', e.target.value)} maxLength={60} />
                      </div>
                      <div>
                        <label className={labelClass}>{ar.aumLabel}</label>
                        <input className={inputClass} placeholder={ar.aumPlaceholder}
                          value={form.aum} onChange={e => set('aum', e.target.value)} maxLength={60} />
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 mb-5 pb-4 border-b border-sand-200/10">
                      <User size={16} className="text-accent" />
                      <span className="font-semibold text-sand-100 text-sm">{ar.roleTitle}</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>{ar.firstNameLabel}</label>
                        <input className={inputClass} placeholder={ar.firstNamePlaceholder}
                          value={form.firstName} onChange={e => set('firstName', e.target.value)} maxLength={50} />
                      </div>
                      <div>
                        <label className={labelClass}>{ar.lastNameLabel}</label>
                        <input className={inputClass} placeholder={ar.lastNamePlaceholder}
                          value={form.lastName} onChange={e => set('lastName', e.target.value)} maxLength={50} />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>{ar.profTitleLabel}</label>
                      <input className={inputClass} placeholder={ar.profTitlePlaceholder}
                        value={form.title} onChange={e => set('title', e.target.value)} maxLength={100} />
                    </div>
                    <div>
                      <label className={labelClass}>{ar.roleCatLabel}</label>
                      <CustomSelect
                        value={form.role}
                        placeholder={ar.roleCatPlaceholder}
                        options={ROLES}
                        onChange={val => set('role', val)}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>{ar.instEmailLabel}</label>
                      <input type="email" className={inputClass} placeholder={ar.instEmailPlaceholder}
                        value={form.email} onChange={e => set('email', e.target.value)} maxLength={255} />
                      <p className="mt-1 text-[0.7rem] text-sand-500">{ar.instEmailNote}</p>
                    </div>
                    <div>
                      <label className={labelClass}>{ar.passwordLabel}</label>
                      <input type="password" className={inputClass} placeholder={ar.passwordPlaceholder}
                        value={form.password} onChange={e => set('password', e.target.value)} maxLength={128} />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 mb-2 pb-4 border-b border-sand-200/10">
                      <Target size={16} className="text-accent" />
                      <span className="font-semibold text-sand-100 text-sm">{ar.areasTitle}</span>
                    </div>
                    <p className="text-sand-400 text-sm mb-4">{ar.areasSubtitle}</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {AREAS_OF_INTEREST.map(area => (
                        <button
                          key={area}
                          type="button"
                          onClick={() => toggleArea(area)}
                          className={`w-full text-left px-4 py-3 text-[0.8rem] rounded border transition-all
                            ${form.areas.includes(area)
                              ? 'border-accent/60 bg-accent/10 text-accent font-medium'
                              : 'border-sand-200/15 bg-atlantic-800 text-sand-400 hover:border-sand-200/30'
                            }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-sm border shrink-0 transition-colors
                              ${form.areas.includes(area)
                                ? 'bg-accent border-accent'
                                : 'border-sand-200/30'
                              }`} />
                            {area}
                          </div>
                        </button>
                      ))}
                    </div>
                    <div>
                      <label className={labelClass}>{ar.horizonLabel}</label>
                      <CustomSelect
                        value={form.investmentHorizon}
                        placeholder={ar.horizonPlaceholder}
                        options={HORIZONS}
                        onChange={val => set('investmentHorizon', val)}
                      />
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 mb-5 pb-4 border-b border-sand-200/10">
                      <FileCheck size={16} className="text-accent" />
                      <span className="font-semibold text-sand-100 text-sm">{ar.complianceTitle}</span>
                    </div>

                    <div className="p-4 bg-accent/5 border border-accent/20 rounded">
                      <Shield size={14} className="text-accent mb-2" />
                      <p className="text-sand-300 text-sm leading-relaxed">{ar.complianceBody}</p>
                    </div>

                    <div className="space-y-4">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <div
                          onClick={() => set('compliance', !form.compliance)}
                          className={`mt-0.5 w-4 h-4 rounded-sm border shrink-0 flex items-center justify-center transition-colors cursor-pointer
                            ${form.compliance ? 'bg-accent border-accent' : 'border-sand-200/30 bg-atlantic-800'}`}
                        >
                          {form.compliance && <CheckCircle size={10} className="text-atlantic-900" />}
                        </div>
                        <span className="text-sm text-sand-300 leading-relaxed">
                          {ar.complianceCheck} <span className="text-accent font-semibold">*</span>
                        </span>
                      </label>

                      <label className="flex items-start gap-3 cursor-pointer">
                        <div
                          onClick={() => set('ndaAccepted', !form.ndaAccepted)}
                          className={`mt-0.5 w-4 h-4 rounded-sm border shrink-0 flex items-center justify-center transition-colors cursor-pointer
                            ${form.ndaAccepted ? 'bg-accent border-accent' : 'border-sand-200/30 bg-atlantic-800'}`}
                        >
                          {form.ndaAccepted && <CheckCircle size={10} className="text-atlantic-900" />}
                        </div>
                        <span className="text-sm text-sand-300 leading-relaxed">
                          {ar.ndaCheck} <span className="text-accent font-semibold">*</span>
                        </span>
                      </label>
                    </div>

                    <p className="text-[0.7rem] text-sand-500 border-t border-sand-200/10 pt-4">{ar.complianceNote}</p>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 mb-5 pb-4 border-b border-sand-200/10">
                      <Send size={16} className="text-accent" />
                      <span className="font-semibold text-sand-100 text-sm">{ar.reviewTitle}</span>
                    </div>

                    <div className="space-y-4">
                      <ReviewRow label={ar.reviewInstitution} value={`${form.orgName} (${form.orgType})`} />
                      <ReviewRow label={ar.reviewCountry} value={form.country} />
                      {form.aum && <ReviewRow label={ar.reviewAum} value={form.aum} />}
                      <ReviewRow label={ar.reviewName} value={`${form.firstName} ${form.lastName}`} />
                      {form.title && <ReviewRow label={ar.reviewTitleField} value={form.title} />}
                      <ReviewRow label={ar.reviewRole} value={form.role} />
                      <ReviewRow label={ar.reviewEmail} value={form.email} />
                      <ReviewRow label={ar.reviewAreas} value={form.areas.join(', ')} />
                      {form.investmentHorizon && <ReviewRow label={ar.reviewHorizon} value={form.investmentHorizon} />}
                    </div>

                    <div className="p-4 bg-secondary/10 border border-secondary/30 rounded">
                      <p className="text-sand-300 text-sm">{ar.reviewCompliance}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between mt-8 pt-6 border-t border-sand-200/10">
                  {step > 1 ? (
                    <button onClick={back} className="flex items-center gap-2 text-sand-400 hover:text-sand-200 text-sm transition-colors">
                      <ArrowLeft size={14} /> {ar.backBtn}
                    </button>
                  ) : <div />}

                  {step < 5 ? (
                    <button
                      onClick={next}
                      disabled={!canProceed()}
                      className="flex items-center gap-2 px-5 py-2.5 bg-accent text-atlantic-900 text-sm font-bold rounded hover:bg-accent-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {ar.continueBtn} <ArrowRight size={14} />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={loading}
                      className="flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 text-sm font-bold rounded hover:bg-accent-light transition-colors disabled:opacity-60"
                    >
                      <Send size={14} />
                      {loading ? ar.submittingBtn : ar.submitBtn}
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-6 text-center">
                <span className="text-sand-500 text-sm">{ar.alreadyHaveAccess} </span>
                <Link to="/login" className="text-accent text-sm hover:text-accent-light transition-colors font-medium">
                  {ar.signInLink}
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const ReviewRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-start gap-4 py-2 border-b border-sand-200/5 min-w-0">
    <span className="label-caps text-sand-500 text-[0.6rem] w-24 shrink-0 mt-0.5">{label}</span>
    <span className="text-sand-200 text-sm min-w-0 break-words">{value}</span>
  </div>
);


export default AccessRequest;
