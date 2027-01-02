import { useState } from 'react';
import { FiKey } from 'react-icons/fi';

const KPI_CARDS = [
  { label: 'API Usage (24h)', value: '42.8M', sub: '+11.4% vs 7d avg', subColor: 'text-[#166534]' },
  { label: 'Active API Keys', value: '28', sub: '4 internal · 24 partner', subColor: 'text-[#0369A1]' },
  { label: 'Rate Limit Hits', value: '0.04%', sub: '1,840 HTTP 429s', subColor: 'text-[#B45309]' },
  { label: 'Webhook Delivery', value: '99.94%', sub: '142K events · 180ms', subColor: 'text-[#166534]' },
  { label: 'Integration Health', value: '12/12', sub: 'All services online', subColor: 'text-[#166534]' },
];

const TABS = [
  'API Dashboard, Keys & Rate Limits',
  'Webhooks & Core Providers',
  'Third-party & Integration Health',
];

const API_KEYS = [
  {
    name: 'Mobile iOS / Android Gateway',
    prefix: 'kn_live_4a9f...',
    scopes: 'feed:read, media:write, auth',
    usage: '31.4M reqs',
    status: 'Active',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
  },
  {
    name: 'Creator Analytics Partner API',
    prefix: 'kn_part_82c1...',
    scopes: 'insights:read, reels:read',
    usage: '6.8M reqs',
    status: 'Active',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
  },
  {
    name: 'Internal Moderation Pipeline',
    prefix: 'kn_int_19d0...',
    scopes: 'mod:write, reports:read',
    usage: '4.6M reqs',
    status: 'Expiring 6d',
    statusBg: 'bg-[#FEF3C7]',
    statusColor: 'text-[#92400E]',
  },
];

const LIVE_LOGS = [
  { method: 'GET /v2/feed/for-you · kn_live_4a9f', status: '200 · 18ms', bg: 'bg-[#DCFCE7]', color: 'text-[#166534]' },
  { method: 'POST /v2/webhooks/stripe · sig_verified', status: '200 · 42ms', bg: 'bg-[#DCFCE7]', color: 'text-[#166534]' },
  { method: 'POST /v2/auth/otp · IP 185.22.14.9', status: '429 · 4ms', bg: 'bg-[#FEF3C7]', color: 'text-[#92400E]' },
  { method: 'PUT /v2/media/presign · s3_us_east_1', status: '200 · 29ms', bg: 'bg-[#DCFCE7]', color: 'text-[#166534]' },
];

export default function ApiIntegrations() {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [publicLimit, setPublicLimit] = useState('1000');
  const [authLimit, setAuthLimit] = useState('3000');
  const [partnerLimit, setPartnerLimit] = useState('10000');
  const [burst, setBurst] = useState('2x for 10s');
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
          API &amp; Integration Management
        </h1>
        <p className="text-sm text-text-secondary mt-0.5">
          API keys, usage telemetry, rate limits, request logs, webhooks,
          Firebase, payment, storage, email, SMS, social login, and integration
          health.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          className="px-4 py-2 rounded-full bg-surface border border-border text-xs font-medium text-text-primary hover:bg-card transition-colors cursor-pointer"
        >
          Test All Connections
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
        >
          <FiKey size={13} />
          Generate API Key
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {KPI_CARDS.map((card) => (
          <div
            key={card.label}
            className="bg-surface border border-border rounded-xl p-4 flex flex-col justify-between gap-1.5"
          >
            <span className="text-xs text-text-secondary font-medium">
              {card.label}
            </span>
            <span className="text-xl font-bold font-heading text-text-primary">
              {card.value}
            </span>
            <span className={`text-[11px] font-mono font-medium ${card.subColor}`}>
              {card.sub}
            </span>
          </div>
        ))}
      </div>

      {/* Tabs + Gateway Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-card border border-border text-primary font-semibold'
                    : 'bg-transparent border border-transparent text-text-secondary hover:bg-surface hover:border-border'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-text-secondary">
          Gateway v2.4 · TLS 1.3
        </span>
      </div>

      {/* Tab 1: API Dashboard, Keys & Rate Limits */}
      {activeTab === 'API Dashboard, Keys & Rate Limits' && (
      <>
      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              API Keys &amp; Usage
            </h2>
            <p className="text-xs text-text-secondary mt-0.5">
              Scoped credentials, 24h request volume, and rotation status.
            </p>
          </div>
          <span className="font-mono text-xs text-text-secondary">
            Auto-rotation: 90d
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-card/50">
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Key Name
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Prefix
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Scopes
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  24h Usage
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Status
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {API_KEYS.map((row) => (
                <tr key={row.name} className="hover:bg-card/35 transition-colors">
                  <td className="py-3.5 px-5 text-xs font-semibold text-text-primary whitespace-nowrap">
                    {row.name}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs text-text-primary whitespace-nowrap">
                    {row.prefix}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs text-text-secondary whitespace-nowrap">
                    {row.scopes}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs text-text-primary whitespace-nowrap">
                    {row.usage}
                  </td>
                  <td className="py-3.5 px-5 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${row.statusBg} ${row.statusColor}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      className="px-3.5 py-1 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card transition-colors cursor-pointer"
                    >
                      Rotate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Split: API Rate Limits + Live API Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: API Rate Limits */}
        <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                API Rate Limits
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Token-bucket thresholds per tier and burst allowance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSaved(true);
                setTimeout(() => setSaved(false), 2000);
              }}
              className="px-4 py-1.5 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none shrink-0"
            >
              {saved ? 'Saved!' : 'Save Limits'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">
                Public Read (req/min)
              </label>
              <input
                type="text"
                value={publicLimit}
                onChange={(e) => setPublicLimit(e.target.value)}
                className="px-3.5 py-2 rounded-full bg-card border border-border text-xs font-mono text-text-primary outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">
                Authenticated User (req/min)
              </label>
              <input
                type="text"
                value={authLimit}
                onChange={(e) => setAuthLimit(e.target.value)}
                className="px-3.5 py-2 rounded-full bg-card border border-border text-xs font-mono text-text-primary outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">
                Partner API (req/min)
              </label>
              <input
                type="text"
                value={partnerLimit}
                onChange={(e) => setPartnerLimit(e.target.value)}
                className="px-3.5 py-2 rounded-full bg-card border border-border text-xs font-mono text-text-primary outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">
                Burst Multiplier
              </label>
              <select
                value={burst}
                onChange={(e) => setBurst(e.target.value)}
                className="px-3.5 py-2 rounded-full bg-card border border-border text-xs text-text-primary outline-none focus:border-primary cursor-pointer"
              >
                <option>2x for 10s</option>
                <option>3x for 15s</option>
                <option>5x for 30s</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right: Live API Logs */}
        <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                Live API Logs
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Recent edge gateway requests, status codes, and latency.
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] font-mono text-[11px] font-medium shrink-0">
              Live Tail
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {LIVE_LOGS.map((log) => (
              <div
                key={log.method}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 px-3.5 py-2.5 rounded-xl bg-card border border-border/70 text-xs"
              >
                <span className="font-mono text-text-primary truncate">
                  {log.method}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full font-mono text-[11px] font-medium shrink-0 w-fit ${log.bg} ${log.color}`}
                >
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      </>
      )}

      {/* Tab 2: Webhooks & Core Providers */}
      {activeTab === 'Webhooks & Core Providers' && (
        <div className="flex flex-col gap-4">
          <div className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">Webhook Management</h2>
              <span className="font-mono text-xs text-text-secondary">142K events / 24h</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Endpoint URL</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Events</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Success Rate</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {[
                    { url: 'https://api.kanso.social/webhooks/stripe', events: 'payment.*', rate: '99.98%', status: 'Active' },
                    { url: 'https://api.kanso.social/webhooks/mux', events: 'video.asset.*', rate: '99.92%', status: 'Active' },
                    { url: 'https://api.kanso.social/webhooks/mod', events: 'report.flagged', rate: '99.85%', status: 'Active' },
                  ].map((w) => (
                    <tr key={w.url} className="hover:bg-card/35">
                      <td className="py-3 px-5 font-mono text-xs text-text-primary">{w.url}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-secondary">{w.events}</td>
                      <td className="py-3 px-5 font-mono text-xs text-[#166534] font-semibold">{w.rate}</td>
                      <td className="py-3 px-5 text-right">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] text-xs font-medium">{w.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Firebase', desc: 'Push notifications (FCM) & Analytics SDK', status: 'Connected' },
              { name: 'Payment Gateway', desc: 'Stripe Connect, Razorpay & Apple Pay', status: 'Connected' },
              { name: 'Cloud Storage', desc: 'AWS S3 multi-region media buckets & CloudFront', status: 'Connected' },
              { name: 'Email Service', desc: 'Postmark transactional & digest delivery', status: 'Connected' },
              { name: 'SMS & OTP', desc: 'Twilio Verify global OTP routing', status: 'Connected' },
              { name: 'Social Login Config', desc: 'Google, Apple & Passkey OAuth providers', status: 'Connected' },
            ].map((p) => (
              <div key={p.name} className="bg-surface border border-border rounded-2xl p-4 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold font-heading text-text-primary m-0">{p.name}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[10px] font-medium">{p.status}</span>
                  </div>
                  <p className="text-xs text-text-secondary mt-1">{p.desc}</p>
                </div>
                <button type="button" className="w-fit px-3.5 py-1 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card cursor-pointer">
                  Configure
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Third-party & Integration Health */}
      {activeTab === 'Third-party & Integration Health' && (
        <div className="bg-surface border border-border rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              Third-party Integrations &amp; Health Monitor
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
              All Healthy
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[660px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-card/50">
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Service</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Uptime</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Latency</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Health</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {[
                  { name: 'Mux Video & Live Streaming', uptime: '99.98%', latency: '38 ms', health: 'Healthy' },
                  { name: 'Mapbox Places & Geocoding', uptime: '99.95%', latency: '64 ms', health: 'Healthy' },
                  { name: 'Hive AI Content Moderation', uptime: '99.91%', latency: '112 ms', health: 'Healthy' },
                  { name: 'Giphy & Tenor Stickers', uptime: '99.99%', latency: '49 ms', health: 'Healthy' },
                ].map((s) => (
                  <tr key={s.name} className="hover:bg-card/35">
                    <td className="py-3.5 px-5 text-xs font-semibold text-text-primary">{s.name}</td>
                    <td className="py-3.5 px-5 font-mono text-xs text-text-primary">{s.uptime}</td>
                    <td className="py-3.5 px-5 font-mono text-xs text-text-secondary">{s.latency}</td>
                    <td className="py-3.5 px-5">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] text-xs font-medium">{s.health}</span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <button type="button" className="px-3.5 py-1 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card cursor-pointer">
                        Ping
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
