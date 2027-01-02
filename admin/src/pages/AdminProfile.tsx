import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiCamera,
  FiKey,
  FiLogOut,
  FiMonitor,
  FiMoon,
  FiShield,
  FiSmartphone,
  FiSun,
} from 'react-icons/fi';

const TABS = [
  'Profile & Preferences',
  'Password & 2FA',
  'Personal Notifications',
  'Sessions, Login & Activity',
];

const THEMES = [
  { id: 'light', label: 'Warm Stone Light', icon: FiSun },
  { id: 'dark', label: 'Espresso Charcoal Dark', icon: FiMoon },
  { id: 'os', label: 'Sync with OS', icon: FiMonitor },
];

export default function AdminProfile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [fullName, setFullName] = useState('Olivia Martin');
  const [roleTitle, setRoleTitle] = useState('VP of Trust, Safety & Operations');
  const [email, setEmail] = useState('olivia@kanso.social');
  const [phone, setPhone] = useState('+1 (415) 890-4421');
  const [note, setNote] = useState(
    'Primary on-call executive for Sev-1 trust incidents, GDPR compliance sign-offs, and creator payout batch approvals.'
  );
  const [selectedTheme, setSelectedTheme] = useState('light');
  const [language, setLanguage] = useState('English (United States)');
  const [saved, setSaved] = useState(false);

  // Password & 2FA state
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwSaved, setPwSaved] = useState(false);

  // Notifications state
  const [notifPrefs, setNotifPrefs] = useState([
    { id: 'security', title: 'Security & Login Alerts', desc: 'Get notified on new device logins, failed 2FA attempts, and IP blocks.', enabled: true },
    { id: 'moderation', title: 'Moderation Escalations', desc: 'High-priority reports and Sev-1 trust & safety incidents.', enabled: true },
    { id: 'payouts', title: 'Creator Payout Approvals', desc: 'Alerts when payout batches require Super Admin sign-off.', enabled: true },
    { id: 'health', title: 'System Health Incidents', desc: 'Downtime, latency spikes, and CDN cache degradation alerts.', enabled: true },
    { id: 'digest', title: 'Weekly Analytics Digest', desc: 'Monday morning summary of growth, revenue, and retention.', enabled: false },
  ]);

  const toggleNotif = (id: string) => {
    setNotifPrefs((prev) =>
      prev.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item))
    );
  };

  const handleReset = () => {
    setFullName('Olivia Martin');
    setRoleTitle('VP of Trust, Safety & Operations');
    setEmail('olivia@kanso.social');
    setPhone('+1 (415) 890-4421');
    setNote(
      'Primary on-call executive for Sev-1 trust incidents, GDPR compliance sign-offs, and creator payout batch approvals.'
    );
    setSaved(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Top Heading + Sign Out */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
            Super Admin Profile &amp; Personal Settings
          </h1>
          <p className="text-sm text-text-secondary mt-0.5">
            Manage your personal credentials, 2FA security, workspace theme, and
            active sessions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/login')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FEE2E2] text-[#B91C1C] border border-[#FECACA] text-xs font-semibold hover:opacity-85 transition-opacity cursor-pointer w-fit"
        >
          <FiLogOut size={14} />
          Sign Out
        </button>
      </div>

      {/* Profile Summary Card */}
      <div className="bg-surface border border-border rounded-2xl p-4 md:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">
          <div className="relative w-16 h-16 shrink-0">
            <img
              src="https://i.pravatar.cc/120?img=47"
              alt={fullName}
              className="w-16 h-16 rounded-full object-cover border border-border"
            />
            <button
              type="button"
              aria-label="Change avatar"
              className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-surface border border-border flex items-center justify-center text-text-primary cursor-pointer hover:bg-card"
            >
              <FiCamera size={12} />
            </button>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold font-heading text-text-primary m-0">
                {fullName}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-xs font-medium">
                Super Admin
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] text-xs font-medium">
                2FA Verified
              </span>
            </div>
            <p className="text-xs text-text-secondary mt-0.5">
              VP of Trust, Safety &amp; Platform Operations · San Francisco, CA
            </p>
            <p className="text-xs font-mono text-text-secondary mt-1 break-all">
              {email} &nbsp; ID: ADM-0001 &nbsp; Last login: Today, 09:14 UTC
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 sm:gap-6 shrink-0 border-t lg:border-t-0 lg:border-l border-border/70 pt-4 lg:pt-0 lg:pl-6">
          <div>
            <div className="text-[11px] text-text-secondary">Active Sessions</div>
            <div className="text-xl font-bold font-heading text-text-primary">3</div>
          </div>
          <div>
            <div className="text-[11px] text-text-secondary">Security Keys</div>
            <div className="text-xl font-bold font-heading text-text-primary">2</div>
          </div>
          <div>
            <div className="text-[11px] text-text-secondary">30d Actions</div>
            <div className="text-xl font-bold font-heading text-text-primary">418</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {TABS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${isActive
                ? 'bg-card border border-border text-primary font-semibold'
                : 'bg-transparent border border-transparent text-text-secondary hover:bg-surface hover:border-border'
                }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'Profile & Preferences' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left: Edit Profile Form */}
          <form
            onSubmit={handleSave}
            className="lg:col-span-8 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-bold font-heading text-text-primary m-0">
                  Edit Profile
                </h3>
                <p className="text-xs text-text-secondary mt-0.5">
                  Update your admin identity and contact details.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-card border border-border font-mono text-[11px] text-text-secondary shrink-0">
                Synced to Audit
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-text-secondary">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="px-3.5 py-2.5 rounded-lg bg-card border border-border text-sm text-text-primary outline-none focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-text-secondary">
                  Role Title
                </label>
                <input
                  type="text"
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  className="px-3.5 py-2.5 rounded-lg bg-card border border-border text-sm text-text-primary outline-none focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-text-secondary">
                  Work Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-3.5 py-2.5 rounded-lg bg-card border border-border text-sm font-mono text-text-primary outline-none focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-text-secondary">
                  Recovery Phone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-3.5 py-2.5 rounded-lg bg-card border border-border text-sm font-mono text-text-primary outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-text-secondary">
                Internal Escalation Note
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="px-3.5 py-2.5 rounded-lg bg-card border border-border text-sm text-text-primary outline-none focus:border-primary resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              {saved && (
                <span className="text-xs font-medium text-[#166534] mr-2">
                  Changes saved!
                </span>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card transition-colors cursor-pointer"
              >
                Reset
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
              >
                Save Changes
              </button>
            </div>
          </form>

          {/* Right: Theme Selection & Language Selection */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
              <div>
                <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                  Theme Selection
                </h3>
                <p className="text-xs text-text-secondary mt-0.5">
                  Choose your admin workspace appearance.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                {THEMES.map((t) => {
                  const Icon = t.icon;
                  const isActive = selectedTheme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTheme(t.id)}
                      className={`w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-xs font-medium cursor-pointer transition-colors ${isActive
                        ? 'bg-card border border-primary/40 text-text-primary font-semibold'
                        : 'bg-card/60 border border-border text-text-primary hover:bg-card'
                        }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon size={15} className="text-text-secondary" />
                        {t.label}
                      </span>
                      {isActive && (
                        <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[10px] font-medium">
                          Active
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
              <div>
                <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                  Language Selection
                </h3>
                <p className="text-xs text-text-secondary mt-0.5">
                  Set your preferred console language and locale.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-text-secondary font-medium">
                  Interface Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="px-3 py-2.5 rounded-lg bg-card border border-border text-xs text-text-primary outline-none focus:border-primary cursor-pointer"
                >
                  <option>English (United States)</option>
                  <option>English (United Kingdom)</option>
                  <option>Hindi (India)</option>
                  <option>Japanese (Japan)</option>
                </select>
              </div>

              <div className="text-[11px] font-mono text-text-secondary">
                Timezone &nbsp; America/Los_Angeles (UTC-8)
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Password & 2FA' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setPwSaved(true);
              setCurrentPw('');
              setNewPw('');
              setConfirmPw('');
              setTimeout(() => setPwSaved(false), 2000);
            }}
            className="lg:col-span-7 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-4"
          >
            <div>
              <h3 className="text-base font-bold font-heading text-text-primary m-0">
                Change Password
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Use a strong password with at least 12 characters.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-text-secondary">Current Password</label>
                <input
                  type="password"
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  placeholder="Enter current password"
                  className="px-3.5 py-2.5 rounded-lg bg-card border border-border text-sm text-text-primary outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-text-secondary">New Password</label>
                <input
                  type="password"
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  placeholder="Minimum 12 characters"
                  className="px-3.5 py-2.5 rounded-lg bg-card border border-border text-sm text-text-primary outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-text-secondary">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                  placeholder="Re-enter new password"
                  className="px-3.5 py-2.5 rounded-lg bg-card border border-border text-sm text-text-primary outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              {pwSaved && (
                <span className="text-xs font-medium text-[#166534]">Password updated!</span>
              )}
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
              >
                Update Password
              </button>
            </div>
          </form>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <FiShield size={16} className="text-primary" />
                <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                  Two-Factor Authentication
                </h3>
              </div>

              <div className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-card border border-border/70 text-xs">
                <div>
                  <div className="font-semibold text-text-primary">TOTP Authenticator</div>
                  <div className="text-text-secondary mt-0.5">1Password · Last used 2h ago</div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
                  Active
                </span>
              </div>

              <div className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-card border border-border/70 text-xs">
                <div className="flex items-center gap-2.5">
                  <FiKey size={15} className="text-text-secondary" />
                  <div>
                    <div className="font-semibold text-text-primary">YubiKey 5C (Hardware)</div>
                    <div className="text-text-secondary mt-0.5">Added Oct 14, 2025</div>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
                  Verified
                </span>
              </div>

              <button
                type="button"
                className="w-full py-2 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card transition-colors cursor-pointer"
              >
                Regenerate Backup Codes
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Personal Notifications' && (
        <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-1">
          <div className="mb-3">
            <h3 className="text-base font-bold font-heading text-text-primary m-0">
              Personal Notification Preferences
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Choose which operational and security alerts you receive via email and console.
            </p>
          </div>

          <div className="divide-y divide-border/70">
            {notifPrefs.map((item) => (
              <div
                key={item.id}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <div>
                  <div className="text-sm font-semibold text-text-primary">{item.title}</div>
                  <div className="text-xs text-text-secondary mt-0.5">{item.desc}</div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={item.enabled}
                  onClick={() => toggleNotif(item.id)}
                  className={`relative w-11 h-6 rounded-full border-none cursor-pointer transition-colors shrink-0 ${item.enabled ? 'bg-primary' : 'bg-border'
                    }`}
                >
                  <span
                    className={`absolute top-0.5 w-5 h-5 rounded-full bg-surface transition-transform ${item.enabled ? 'left-[22px]' : 'left-0.5'
                      }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Sessions, Login & Activity' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold font-heading text-text-primary m-0">
                Active Sessions (3)
              </h3>
              <button
                type="button"
                className="text-xs font-semibold text-[#B91C1C] bg-transparent border-none cursor-pointer hover:underline"
              >
                Sign out all others
              </button>
            </div>

            <div className="divide-y divide-border/70">
              {[
                { device: 'MacBook Pro 14" · Chrome 131', meta: 'San Francisco, US · IP 104.28.14.91', status: 'Current', current: true },
                { device: 'iPhone 15 Pro · Kanso Admin iOS', meta: 'San Francisco, US · IP 172.58.41.19', status: '2h ago', current: false },
                { device: 'iPad Air M2 · Safari', meta: 'Oakland, US · IP 172.58.44.08', status: '1d ago', current: false },
              ].map((s) => (
                <div key={s.device} className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-text-secondary shrink-0">
                      <FiSmartphone size={16} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-text-primary">{s.device}</div>
                      <div className="text-xs font-mono text-text-secondary">{s.meta}</div>
                    </div>
                  </div>
                  {s.current ? (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium w-fit">
                      Current
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="px-3 py-1 rounded-full bg-surface border border-border text-xs font-semibold text-[#B91C1C] hover:bg-[#FEE2E2]/40 transition-colors cursor-pointer w-fit"
                    >
                      Revoke
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <h3 className="text-base font-bold font-heading text-text-primary m-0">
              Recent Admin Activity
            </h3>

            <div className="divide-y divide-border/70">
              {[
                { action: 'Updated RBAC permission matrix', time: '10:24 UTC' },
                { action: 'Approved creator payout batch #PAY-2026-12', time: '09:48 UTC' },
                { action: 'Verified creator @kyoto.lens', time: 'Yesterday' },
                { action: 'Signed in via Hardware Passkey + TOTP', time: 'Yesterday' },
              ].map((a) => (
                <div key={a.action} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <span className="text-text-primary">{a.action}</span>
                  <span className="font-mono text-text-secondary shrink-0">{a.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
