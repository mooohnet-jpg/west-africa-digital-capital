import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { User, Building2, CheckCircle2, Clock, XCircle, Save, Loader2, ArrowLeft, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from '@/components/ScrollReveal';
import { toast } from 'sonner';

interface Profile {
  full_name: string | null;
  institution: string | null;
  role: string | null;
  verification_status: string;
  created_at: string;
  updated_at: string;
}

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  created_at: string;
}

const UserProfile = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ full_name: '', institution: '', role: '' });

  useEffect(() => {
    if (!authLoading && !user) navigate('/login');
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const [profileRes, notifsRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('user_id', user.id).maybeSingle(),
        supabase.from('notifications').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(20),
      ]);
      if (profileRes.data) {
        const p = profileRes.data as Profile;
        setProfile(p);
        setForm({ full_name: p.full_name || '', institution: p.institution || '', role: p.role || '' });
      }
      setNotifications((notifsRes.data || []) as Notification[]);
      setLoading(false);
    };
    load();

    // Subscribe to realtime notifications
    const channel = supabase
      .channel('user-notifications')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'notifications',
        filter: `user_id=eq.${user.id}`,
      }, (payload) => {
        const n = payload.new as Notification;
        setNotifications(prev => [n, ...prev]);
        toast.info(n.title, { description: n.message });
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from('profiles').update({
      full_name: form.full_name || null,
      institution: form.institution || null,
      role: form.role || null,
    }).eq('user_id', user.id);
    if (error) toast.error('Failed to update profile');
    else {
      toast.success('Profile updated');
      setProfile(prev => prev ? { ...prev, ...form } : prev);
    }
    setSaving(false);
  };

  const markRead = async (id: string) => {
    await supabase.from('notifications').update({ read: true }).eq('id', id);
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = async () => {
    if (!user) return;
    const unread = notifications.filter(n => !n.read).map(n => n.id);
    if (unread.length === 0) return;
    await Promise.all(unread.map(id => supabase.from('notifications').update({ read: true }).eq('id', id)));
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const vs = profile?.verification_status;
  const vsConfig = {
    verified_institutional: { icon: CheckCircle2, label: 'Verified Institutional', color: 'text-secondary', bg: 'bg-secondary/10 border-secondary/20' },
    pending: { icon: Clock, label: 'Pending Verification', color: 'text-accent', bg: 'bg-accent/10 border-accent/20' },
    rejected: { icon: XCircle, label: 'Not Verified', color: 'text-destructive', bg: 'bg-destructive/10 border-destructive/20' },
  };
  const status = vsConfig[vs as keyof typeof vsConfig] || vsConfig.pending;
  const StatusIcon = status.icon;

  if (authLoading || !user) return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader2 size={24} className="text-accent animate-spin" />
    </div>
  );

  const inputClass = "w-full bg-background border border-input rounded-md px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none";

  return (
    <div className="min-h-screen pt-16">
      <section className="py-16 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <Link to="/portal" className="inline-flex items-center gap-1.5 text-accent text-xs mb-6 hover:text-accent-light transition-colors">
              <ArrowLeft size={12} /> Back to Portal
            </Link>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">Account Settings</span>
            </div>
            <h1 className="display-lg text-sand-50 mb-3">Your Profile</h1>
            <p className="text-sand-300 text-sm">Manage your account details and track your verification status.</p>
          </ScrollReveal>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={24} className="text-accent animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Verification Status */}
              <ScrollReveal variant="fade-up">
                <div className={`p-5 rounded-lg border ${status.bg}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <StatusIcon size={20} className={status.color} />
                    <h2 className="font-serif text-foreground font-semibold text-lg">{status.label}</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {vs === 'verified_institutional' && 'You have full institutional access to all premium content and deal documents.'}
                    {vs === 'pending' && 'Your verification is being reviewed by our team. This typically takes 1-2 business days.'}
                    {vs === 'rejected' && 'Your verification was not approved. Please update your institution details and contact our team.'}
                  </p>
                  {vs !== 'verified_institutional' && (
                    <Link to="/access-request" className="inline-flex items-center gap-1.5 mt-3 text-sm text-accent hover:text-accent-light font-medium transition-colors">
                      Update Application →
                    </Link>
                  )}
                </div>
              </ScrollReveal>

              {/* Profile Form */}
              <ScrollReveal variant="fade-up" delay={80}>
                <div className="bg-card border border-border rounded-lg shadow-card p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <User size={16} className="text-primary" />
                    <h2 className="font-serif text-foreground font-semibold">Profile Details</h2>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">Full Name</label>
                      <input className={inputClass} value={form.full_name} onChange={e => setForm(p => ({ ...p, full_name: e.target.value }))} placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">Institution / Organization</label>
                      <input className={inputClass} value={form.institution} onChange={e => setForm(p => ({ ...p, institution: e.target.value }))} placeholder="Your institution" />
                    </div>
                    <div>
                      <label className="label-caps text-[0.6rem] text-muted-foreground mb-1.5 block">Role / Title</label>
                      <input className={inputClass} value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))} placeholder="e.g. Investment Director" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="bg-muted/50 rounded-md px-4 py-3">
                        <p className="text-[0.6rem] label-caps text-muted-foreground">Email</p>
                        <p className="text-sm text-foreground">{user.email}</p>
                      </div>
                      <div className="bg-muted/50 rounded-md px-4 py-3">
                        <p className="text-[0.6rem] label-caps text-muted-foreground">Member Since</p>
                        <p className="text-sm text-foreground">{profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : '—'}</p>
                      </div>
                    </div>
                    <button onClick={handleSave} disabled={saving}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-md text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50">
                      {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                      {saving ? 'Saving…' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Notifications Sidebar */}
            <div className="space-y-6">
              <ScrollReveal variant="fade-up" delay={100}>
                <div className="bg-card border border-border rounded-lg shadow-card">
                  <div className="p-4 border-b border-border flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell size={14} className="text-accent" />
                      <h3 className="font-serif text-foreground font-semibold text-sm">Notifications</h3>
                      {notifications.filter(n => !n.read).length > 0 && (
                        <span className="w-5 h-5 bg-accent text-atlantic-900 text-[0.6rem] font-bold rounded-full flex items-center justify-center">
                          {notifications.filter(n => !n.read).length}
                        </span>
                      )}
                    </div>
                    {notifications.some(n => !n.read) && (
                      <button onClick={markAllRead} className="text-[0.65rem] text-accent hover:text-accent-light transition-colors">
                        Mark all read
                      </button>
                    )}
                  </div>
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-muted-foreground">
                      <Bell size={20} className="mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No notifications yet</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-border max-h-96 overflow-y-auto">
                      {notifications.map(n => (
                        <button key={n.id} onClick={() => !n.read && markRead(n.id)}
                          className={`w-full text-left p-3 hover:bg-muted/30 transition-colors ${!n.read ? 'bg-accent/5' : ''}`}>
                          <div className="flex items-start gap-2">
                            {!n.read && <div className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />}
                            <div className={!n.read ? '' : 'pl-4'}>
                              <p className="text-xs font-semibold text-foreground">{n.title}</p>
                              <p className="text-[0.7rem] text-muted-foreground mt-0.5 leading-relaxed">{n.message}</p>
                              <p className="text-[0.6rem] text-muted-foreground/60 mt-1">{new Date(n.created_at).toLocaleDateString()}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
