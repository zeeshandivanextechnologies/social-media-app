import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

const ACTION_BUTTONS = [
  { label: 'Verify User', bg: 'bg-[#DBEAFE]', text: 'text-[#1D4ED8]' },
  { label: 'Restrict Account', bg: 'bg-[#FEF9C3]', text: 'text-[#854D0E]' },
  { label: 'Suspend Account', bg: 'bg-[#FEF3C7]', text: 'text-[#92400E]' },
  { label: 'Ban Account', bg: 'bg-[#FEE2E2]', text: 'text-[#B91C1C]' },
  { label: 'Unban Account', bg: 'bg-[#DCFCE7]', text: 'text-[#166534]' },
  { label: 'Force Logout', bg: 'bg-card', text: 'text-text-primary' },
  { label: 'Reset Password Request', bg: 'bg-card', text: 'text-text-primary' },
];

const LOGIN_HISTORY = [
  {
    location: 'San Francisco, US · IP 172.58.41.19 (TOTP)',
    time: '2h ago · Success',
    color: 'text-[#166534]',
  },
  {
    location: 'Oakland, US · IP 172.58.44.08 (Passkey)',
    time: '3d ago · Success',
    color: 'text-[#166534]',
  },
  {
    location: 'Tokyo, JP · IP 103.21.14.88 (Blocked 2FA)',
    time: '12d ago · Blocked',
    color: 'text-[#B91C1C]',
  },
];

const DEVICE_HISTORY = [
  {
    device: 'iPhone 15 Pro · iOS 18.2 · Kanso v4.8.1',
    status: 'Active Now',
    color: 'text-[#166534]',
  },
  {
    device: 'MacBook Pro 14" · Chrome 131 · Web',
    status: 'Last seen 1d ago',
    color: 'text-text-secondary',
  },
  {
    device: 'iPad Air M2 · iPadOS 18.1 · Kanso v4.7.9',
    status: 'Revoked 14d ago',
    color: 'text-text-secondary',
  },
];

const ACTIVITY_HISTORY = [
  { label: 'Published Reel #REEL-4812', time: '4h ago' },
  { label: 'Commented on @sophia.kyoto', time: '6h ago' },
  { label: 'Updated profile bio & link', time: '2d ago' },
];

const REPORTS_HISTORY = [
  { label: 'Reports Received (90d)', value: '0 Strikes', color: 'text-[#166534]' },
  { label: 'Reports Submitted by User', value: '3 (2 Actioned)', color: 'text-text-primary' },
  { label: 'Appeal History', value: 'None', color: 'text-text-secondary' },
];

const CONTENT_HISTORY = [
  { label: 'Feed Posts Published', value: '248 (0 Flagged)' },
  { label: 'Reels & Short Videos', value: '64 (1.4M Views)' },
  { label: '24h Stories & Highlights', value: '312 Stories' },
];

export default function UserProfileDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [fullName, setFullName] = useState('Alex Morgan');
  const [username, setUsername] = useState('@alex.morgan');
  const [email, setEmail] = useState('alex.morgan@kanso.studio');
  const [role, setRole] = useState('Verified Creator');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col gap-4 font-body">
      {/* Breadcrumb Back */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate('/users')}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card hover:border-primary/40 hover:text-primary transition-all cursor-pointer w-fit"
        >
          <FiArrowLeft size={14} />
          Back to User Management
        </button>

        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-text-secondary">
          <span>User Management</span>
          <span>/</span>
          <span className="font-mono font-semibold text-text-primary">
            {username}
          </span>
        </span>
      </div>

      {/* Top Profile Summary + Quick Actions Card */}
      <div className="bg-surface border border-border rounded-2xl p-4 md:p-5 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <img
            src="https://i.pravatar.cc/120?img=12"
            alt={fullName}
            className="w-16 h-16 rounded-full object-cover border border-border shrink-0"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold font-heading text-text-primary m-0">
                {fullName}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] text-xs font-medium">
                Active
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-xs font-medium">
                Verified Creator
              </span>
            </div>
            <p className="text-xs font-mono text-text-secondary mt-1 break-all">
              {username} · {email} · +1 (415) 555-0192 · ID: {id || 'usr_94812'}
            </p>
            <p className="text-xs text-text-secondary mt-1">
              Minimalist product designer &amp; specialty coffee photographer
              based in San Francisco. Joined Jan 14, 2025.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/70">
          {ACTION_BUTTONS.map((btn) => (
            <button
              key={btn.label}
              type="button"
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border border-transparent cursor-pointer transition-opacity hover:opacity-85 ${btn.bg} ${btn.text}`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Row 2: Edit User Details + Account Verification + Followers & Following */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Edit User Details */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-6 bg-surface border border-border rounded-2xl p-4 md:p-5 flex flex-col gap-3.5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold font-heading text-text-primary m-0">
              Edit User Details
            </h2>
            <span className="font-mono text-[11px] text-text-secondary">
              {id || 'usr_94812'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="px-3 py-2 rounded-lg bg-card border border-border text-sm text-text-primary outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="px-3 py-2 rounded-lg bg-card border border-border text-sm font-mono text-text-primary outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-3 py-2 rounded-lg bg-card border border-border text-sm text-text-primary outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">
                Account Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="px-3 py-2 rounded-lg bg-card border border-border text-sm text-text-primary outline-none focus:border-primary"
              >
                <option>Verified Creator</option>
                <option>Standard User</option>
                <option>Business Account</option>
                <option>Moderator</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            {saved && (
              <span className="text-xs font-medium text-[#166534]">
                Details saved!
              </span>
            )}
            <button
              type="submit"
              className="px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
            >
              Save User Details
            </button>
          </div>
        </form>

        {/* Account Verification */}
        <div className="lg:col-span-3 bg-surface border border-border rounded-2xl p-4 md:p-5 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold font-heading text-text-primary mb-3">
              Account Verification
            </h2>
            <div className="flex flex-col gap-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Badge Status</span>
                <span className="font-mono font-semibold text-[#1D4ED8]">Verified</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Government ID</span>
                <span className="font-mono font-semibold text-[#166534]">Passport OK</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">2FA Security</span>
                <span className="font-mono font-semibold text-[#0F766E]">TOTP Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Verified Date</span>
                <span className="font-mono text-text-primary">Feb 18, 2025</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="w-full py-2 rounded-full border border-border bg-surface text-xs font-semibold text-text-primary hover:bg-card transition-colors cursor-pointer"
          >
            Review KYC Docs
          </button>
        </div>

        {/* Followers & Following */}
        <div className="lg:col-span-3 bg-surface border border-border rounded-2xl p-4 md:p-5 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold font-heading text-text-primary mb-3">
              Followers &amp; Following
            </h2>
            <div className="grid grid-cols-2 gap-2.5 mb-3">
              <div className="bg-card rounded-xl p-2.5">
                <div className="text-[11px] text-text-secondary">Followers</div>
                <div className="text-base font-bold font-heading text-text-primary">
                  128,410
                </div>
              </div>
              <div className="bg-card rounded-xl p-2.5">
                <div className="text-[11px] text-text-secondary">Following</div>
                <div className="text-base font-bold font-heading text-text-primary">
                  482
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Mutual Connections</span>
                <span className="font-mono font-semibold text-text-primary">314</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Close Friends List</span>
                <span className="font-mono font-semibold text-text-primary">28</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="w-full py-2 rounded-full border border-border bg-surface text-xs font-semibold text-text-primary hover:bg-card transition-colors cursor-pointer"
          >
            Inspect Graph
          </button>
        </div>
      </div>

      {/* Row 3: Login History & Device History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-surface border border-border rounded-2xl p-4 md:p-5">
          <h2 className="text-sm font-semibold font-heading text-text-primary mb-3">
            User Login History
          </h2>
          <div className="flex flex-col divide-y divide-border/70">
            {LOGIN_HISTORY.map((item) => (
              <div
                key={item.location}
                className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs"
              >
                <span className="text-text-primary">{item.location}</span>
                <span className={`font-mono font-medium shrink-0 ${item.color}`}>
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-4 md:p-5">
          <h2 className="text-sm font-semibold font-heading text-text-primary mb-3">
            User Device History
          </h2>
          <div className="flex flex-col divide-y divide-border/70">
            {DEVICE_HISTORY.map((item) => (
              <div
                key={item.device}
                className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs"
              >
                <span className="text-text-primary">{item.device}</span>
                <span className={`font-mono font-medium shrink-0 ${item.color}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Activity History + Reports History + Content History */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface border border-border rounded-2xl p-4 md:p-5">
          <h2 className="text-sm font-semibold font-heading text-text-primary mb-3">
            User Activity History
          </h2>
          <div className="flex flex-col divide-y divide-border/70">
            {ACTIVITY_HISTORY.map((item) => (
              <div
                key={item.label}
                className="py-2 flex items-center justify-between gap-2 text-xs"
              >
                <span className="text-text-primary truncate">{item.label}</span>
                <span className="font-mono text-text-secondary shrink-0">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-4 md:p-5">
          <h2 className="text-sm font-semibold font-heading text-text-primary mb-3">
            User Reports History
          </h2>
          <div className="flex flex-col divide-y divide-border/70">
            {REPORTS_HISTORY.map((item) => (
              <div
                key={item.label}
                className="py-2 flex items-center justify-between gap-2 text-xs"
              >
                <span className="text-text-secondary">{item.label}</span>
                <span className={`font-mono font-semibold shrink-0 ${item.color}`}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-4 md:p-5">
          <h2 className="text-sm font-semibold font-heading text-text-primary mb-3">
            User Content History
          </h2>
          <div className="flex flex-col divide-y divide-border/70">
            {CONTENT_HISTORY.map((item) => (
              <div
                key={item.label}
                className="py-2 flex items-center justify-between gap-2 text-xs"
              >
                <span className="text-text-secondary">{item.label}</span>
                <span className="font-mono font-semibold text-text-primary shrink-0">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
