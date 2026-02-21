import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, ArrowRight, ArrowLeft, CheckCircle, Building2, User, Target, FileCheck, Send } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';

type Step = 1 | 2 | 3 | 4 | 5;

const AREAS_OF_INTEREST = [
  'Energy & Natural Resources',
  'Infrastructure Finance',
  'RWA & Digital Assets',
  'Mining & Commodities',
  'Digital Settlement & Stablecoins',
  'Sovereign Debt & Blended Finance',
  'ECOWAS Regional Integration',
  'ESG & Impact Finance',
];

const ROLES = [
  'Portfolio Manager / CIO',
  'Investment Analyst',
  'Sovereign Advisory Mandates',
  'Development Finance Institution',
  'Government / Ministry Official',
  'Legal & Compliance Counsel',
  'Academic / Research Institution',
  'Other Institutional Role',
];

const INSTITUTION_TYPES = [
  'Pension Fund / Insurance Company',
  'Asset Management Firm',
  'Commercial / Investment Bank',
  'Development Finance Institution (DFI)',
  'Multilateral Organisation',
  'Government / Sovereign Entity',
  'Family Office / Endowment',
  'Research / Policy Institution',
  'Other',
];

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

const stepMeta = [
  { num: 1, label: 'Organisation', icon: Building2 },
  { num: 2, label: 'Role & Mandate', icon: User },
  { num: 3, label: 'Focus Areas', icon: Target },
  { num: 4, label: 'Compliance', icon: FileCheck },
  { num: 5, label: 'Submission', icon: Send },
];

const AccessRequest = () => {
  const { signUp } = useAuth();
  const navigate = useNavigate();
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

    // Notify admin (non-blocking)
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
    text-sand-100 placeholder-sand-600 transition-all`;

  const selectClass = `${inputClass} cursor-pointer appearance-none`;
  const labelClass = 'label-caps text-sand-400 text-[0.65rem] block mb-1.5';

  return (
    <div className="min-h-screen bg-atlantic-900 flex flex-col">
      <div className="h-0.5 bg-gradient-gold" />

      <div className="flex-1 flex items-start justify-center px-4 py-16 sm:py-20">
        <div className="w-full max-w-lg">

          <Link to="/" className="inline-flex items-center gap-2 text-sand-500 hover:text-sand-300 text-sm mb-10 transition-colors">
            <ArrowLeft size={14} />
            Return to Platform
          </Link>

          {/* Submitted state */}
          {submitted ? (
            <div className="text-center animate-fade-in-up">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/20 border border-secondary/40 mb-6">
                <CheckCircle size={28} className="text-secondary" />
              </div>
              <h2 className="font-serif text-sand-50 text-2xl font-bold mb-3">Access Request Submitted</h2>
              <p className="text-sand-400 text-sm mb-4">
                Your institutional access request has been submitted for review. Please check your email to verify your account.
              </p>
              <p className="text-sand-500 text-xs mb-8">
                Our team will verify your credentials and approve your access level within 2 business days.
                You'll receive notification at <span className="text-accent">{form.email}</span>.
              </p>
              <Link to="/login" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-bold text-sm rounded hover:bg-accent-light transition-colors">
                Go to Sign In
                <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded bg-accent/10 border border-accent/30 mb-5">
                  <Shield size={20} className="text-accent" />
                </div>
                <h1 className="font-serif text-sand-50 text-2xl font-bold mb-2">
                  Institutional Access Request
                </h1>
                <p className="text-sand-400 text-sm max-w-sm mx-auto">
                  Complete this structured onboarding form to request verified access to the Senegal Capital Intelligence platform.
                </p>
              </div>

              {/* Step progress */}
              <div className="flex items-center justify-between mb-8 px-2">
                {stepMeta.map((s, idx) => {
                  const Icon = s.icon;
                  const isActive = step === s.num;
                  const isDone = step > s.num;
                  return (
                    <div key={s.num} className="flex items-center gap-0">
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-semibold transition-all
                          ${isActive ? 'bg-accent text-atlantic-900' : ''}
                          ${isDone ? 'bg-secondary text-sand-50' : ''}
                          ${!isActive && !isDone ? 'bg-atlantic-800 text-sand-500 border border-sand-200/15' : ''}`}>
                          {isDone ? <CheckCircle size={14} /> : <Icon size={14} />}
                        </div>
                        <span className={`mt-1 text-[0.6rem] font-medium whitespace-nowrap
                          ${isActive ? 'text-accent' : 'text-sand-600'}`}>
                          {s.label}
                        </span>
                      </div>
                      {idx < stepMeta.length - 1 && (
                        <div className={`w-8 sm:w-12 h-px mx-1 mb-4 transition-colors
                          ${step > s.num ? 'bg-secondary' : 'bg-atlantic-700'}`} />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-start gap-3 p-4 bg-red-950/40 border border-red-500/30 rounded mb-5">
                  <p className="text-red-300 text-sm">{error}</p>
                </div>
              )}

              {/* Step panels */}
              <div className="bg-atlantic-800 border border-sand-200/10 rounded p-6 sm:p-8 animate-fade-in">

                {/* Step 1: Organisation */}
                {step === 1 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 mb-5 pb-4 border-b border-sand-200/10">
                      <Building2 size={16} className="text-accent" />
                      <span className="font-semibold text-sand-100 text-sm">Organisation Details</span>
                    </div>
                    <div>
                      <label className={labelClass}>Institution Name *</label>
                      <input className={inputClass} placeholder="e.g. BOAD, IFC Sub-Saharan Africa"
                        value={form.orgName} onChange={e => set('orgName', e.target.value)} maxLength={100} />
                    </div>
                    <div>
                      <label className={labelClass}>Institution Type *</label>
                      <select className={selectClass} value={form.orgType} onChange={e => set('orgType', e.target.value)}>
                        <option value="">Select institution type</option>
                        {INSTITUTION_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>Country of Registration *</label>
                        <input className={inputClass} placeholder="e.g. France, Senegal, USA"
                          value={form.country} onChange={e => set('country', e.target.value)} maxLength={60} />
                      </div>
                      <div>
                        <label className={labelClass}>AUM / Portfolio Size</label>
                        <input className={inputClass} placeholder="e.g. USD 500M–1B"
                          value={form.aum} onChange={e => set('aum', e.target.value)} maxLength={60} />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Role & Mandate */}
                {step === 2 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 mb-5 pb-4 border-b border-sand-200/10">
                      <User size={16} className="text-accent" />
                      <span className="font-semibold text-sand-100 text-sm">Role & Mandate</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>First Name *</label>
                        <input className={inputClass} placeholder="Given name"
                          value={form.firstName} onChange={e => set('firstName', e.target.value)} maxLength={50} />
                      </div>
                      <div>
                        <label className={labelClass}>Family Name *</label>
                        <input className={inputClass} placeholder="Surname"
                          value={form.lastName} onChange={e => set('lastName', e.target.value)} maxLength={50} />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Professional Title</label>
                      <input className={inputClass} placeholder="e.g. Head of Emerging Markets"
                        value={form.title} onChange={e => set('title', e.target.value)} maxLength={100} />
                    </div>
                    <div>
                      <label className={labelClass}>Role Category *</label>
                      <select className={selectClass} value={form.role} onChange={e => set('role', e.target.value)}>
                        <option value="">Select your role</option>
                        {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Institutional Email *</label>
                      <input type="email" className={inputClass} placeholder="name@institution.com"
                        value={form.email} onChange={e => set('email', e.target.value)} maxLength={255} />
                      <p className="mt-1 text-[0.7rem] text-sand-600">Personal email addresses will not be accepted.</p>
                    </div>
                    <div>
                      <label className={labelClass}>Password * (min 8 characters)</label>
                      <input type="password" className={inputClass} placeholder="••••••••"
                        value={form.password} onChange={e => set('password', e.target.value)} maxLength={128} />
                    </div>
                  </div>
                )}

                {/* Step 3: Areas of Interest */}
                {step === 3 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 mb-2 pb-4 border-b border-sand-200/10">
                      <Target size={16} className="text-accent" />
                      <span className="font-semibold text-sand-100 text-sm">Areas of Interest</span>
                    </div>
                    <p className="text-sand-400 text-sm mb-4">
                      Select all thematic areas relevant to your institution's mandate.
                    </p>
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
                      <label className={labelClass}>Investment Horizon</label>
                      <select className={selectClass} value={form.investmentHorizon}
                        onChange={e => set('investmentHorizon', e.target.value)}>
                        <option value="">Select horizon</option>
                        <option>Short-term (&lt;12 months)</option>
                        <option>Medium-term (1–3 years)</option>
                        <option>Long-term (3–10 years)</option>
                        <option>Infrastructure / Patient Capital (10+ years)</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 4: Compliance */}
                {step === 4 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 mb-5 pb-4 border-b border-sand-200/10">
                      <FileCheck size={16} className="text-accent" />
                      <span className="font-semibold text-sand-100 text-sm">Compliance Acknowledgement</span>
                    </div>

                    <div className="p-4 bg-accent/5 border border-accent/20 rounded">
                      <Shield size={14} className="text-accent mb-2" />
                      <p className="text-sand-300 text-sm leading-relaxed">
                        Access to this platform's restricted content constitutes receipt of material non-public information
                        relevant to sovereign capital market operations. By proceeding, you confirm your institution's
                        compliance with applicable securities regulations.
                      </p>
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
                          I confirm that I am an authorised representative of a regulated institutional entity and that
                          my access complies with applicable securities and financial services regulations. <span className="text-accent font-semibold">*</span>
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
                          I acknowledge that information accessed through this platform is confidential and may not be
                          redistributed without prior written consent. <span className="text-accent font-semibold">*</span>
                        </span>
                      </label>
                    </div>

                    <p className="text-[0.7rem] text-sand-600 border-t border-sand-200/10 pt-4">
                      This platform complies with EU GDPR, Senegalese Law on Personal Data Protection (Loi n° 2008-12),
                      and applicable FATF standards.
                    </p>
                  </div>
                )}

                {/* Step 5: Review & Submit */}
                {step === 5 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 mb-5 pb-4 border-b border-sand-200/10">
                      <Send size={16} className="text-accent" />
                      <span className="font-semibold text-sand-100 text-sm">Review & Submit</span>
                    </div>

                    <div className="space-y-4">
                      <ReviewRow label="Institution" value={`${form.orgName} (${form.orgType})`} />
                      <ReviewRow label="Country" value={form.country} />
                      {form.aum && <ReviewRow label="AUM" value={form.aum} />}
                      <ReviewRow label="Name" value={`${form.firstName} ${form.lastName}`} />
                      {form.title && <ReviewRow label="Title" value={form.title} />}
                      <ReviewRow label="Role" value={form.role} />
                      <ReviewRow label="Email" value={form.email} />
                      <ReviewRow label="Focus Areas" value={form.areas.join(', ')} />
                      {form.investmentHorizon && <ReviewRow label="Horizon" value={form.investmentHorizon} />}
                    </div>

                    <div className="p-4 bg-secondary/10 border border-secondary/30 rounded">
                      <p className="text-sand-300 text-sm">
                        ✓ Compliance acknowledged &nbsp;·&nbsp; ✓ Confidentiality accepted
                      </p>
                    </div>
                  </div>
                )}

                {/* Navigation buttons */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-sand-200/10">
                  {step > 1 ? (
                    <button onClick={back} className="flex items-center gap-2 text-sand-400 hover:text-sand-200 text-sm transition-colors">
                      <ArrowLeft size={14} /> Back
                    </button>
                  ) : <div />}

                  {step < 5 ? (
                    <button
                      onClick={next}
                      disabled={!canProceed()}
                      className="flex items-center gap-2 px-5 py-2.5 bg-accent text-atlantic-900 text-sm font-bold rounded hover:bg-accent-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Continue <ArrowRight size={14} />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={loading}
                      className="flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 text-sm font-bold rounded hover:bg-accent-light transition-colors disabled:opacity-60"
                    >
                      <Send size={14} />
                      {loading ? 'Submitting…' : 'Submit Access Request'}
                    </button>
                  )}
                </div>
              </div>

              {/* Already have account */}
              <div className="mt-6 text-center">
                <span className="text-sand-600 text-sm">Already have access? </span>
                <Link to="/login" className="text-accent text-sm hover:text-accent-light transition-colors font-medium">
                  Sign In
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
  <div className="flex items-start gap-4 py-2 border-b border-sand-200/5">
    <span className="label-caps text-sand-500 text-[0.6rem] w-24 shrink-0 mt-0.5">{label}</span>
    <span className="text-sand-200 text-sm">{value}</span>
  </div>
);

export default AccessRequest;
