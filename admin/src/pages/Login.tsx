import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiKey } from 'react-icons/fi';
import { LuLayoutDashboard } from 'react-icons/lu';
import { MdContrast } from 'react-icons/md';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('olivia@kanso.social');
  const [password, setPassword] = useState('••••••••••••');
  const [code, setCode] = useState('482 910');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-background font-body">
      {/* Left Brand / Info Panel */}
      <div className="bg-card border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between p-6 md:p-10">
        {/* Top Brand + Theme Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary text-button-text flex items-center justify-center shrink-0">
              <LuLayoutDashboard size={20} />
            </div>
            <div>
              <div className="font-heading font-bold text-base text-text-primary leading-tight">
                Kanso
              </div>
              <div className="font-mono text-[11px] text-text-secondary">
                Admin Suite
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full flex items-center justify-center text-secondary hover:bg-surface/60 transition-colors cursor-pointer bg-transparent border-none"
          >
            <MdContrast size={20} />
          </button>
        </div>

        {/* Center Hero Copy */}
        <div className="my-10 lg:my-0 max-w-md">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#99F6E4] text-[#0F766E] text-xs font-medium mb-5">
            Internal Operations Portal
          </span>

          <h1 className="font-heading font-bold text-3xl md:text-4xl text-text-primary leading-tight">
            Calm, accountable moderation &amp; platform control.
          </h1>

          <p className="text-sm text-text-secondary mt-4 leading-relaxed">
            All administrative sessions are protected with hardware-backed 2FA
            and logged to the immutable audit trail.
          </p>
        </div>

        {/* Bottom Status */}
        <div className="flex items-center gap-2 font-mono text-xs text-text-secondary">
          <span className="w-2 h-2 rounded-full bg-[#16A34A] inline-block" />
          <span>US-West-1 Operational</span>
          <span className="ml-2 text-text-secondary/80">v2.8.0-admin</span>
        </div>
      </div>

      {/* Right Sign-In Card Panel */}
      <div className="bg-background flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-[390px] bg-surface border border-border rounded-2xl p-6 md:p-7">
          <h2 className="font-heading font-bold text-xl text-text-primary m-0">
            Sign in to Kanso Admin
          </h2>
          <p className="text-xs text-text-secondary mt-1 mb-6">
            Enter your staff credentials and 6-digit authenticator code.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-email"
                className="text-xs font-medium text-text-primary"
              >
                Work Email
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="olivia@kanso.social"
                className="w-full px-3.5 py-2.5 rounded-lg bg-card border border-border text-sm text-text-primary outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-password"
                className="text-xs font-medium text-text-primary"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3.5 py-2.5 rounded-lg bg-card border border-border text-sm text-text-primary outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-2fa"
                className="text-xs font-medium text-text-primary"
              >
                2FA Authenticator Code
              </label>
              <input
                id="admin-2fa"
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="482 910"
                className="w-full px-3.5 py-2.5 rounded-lg bg-card border border-border text-sm font-mono tracking-widest text-text-primary outline-none focus:border-primary transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-2.5 rounded-full bg-primary text-button-text text-sm font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
            >
              Verify &amp; Sign In
            </button>

            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="w-full py-2.5 rounded-full bg-card border border-border text-text-primary text-sm font-medium flex items-center justify-center gap-2 hover:bg-border/30 transition-colors cursor-pointer"
            >
              <FiKey size={15} />
              Continue with Okta SSO
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
