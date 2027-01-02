import { useMemo, useState } from 'react';
import { FiDownload } from 'react-icons/fi';

interface AuditRow {
  id: string;
  timestamp: string;
  stream: 'Admin Activity' | 'Moderation' | 'Payment' | 'Security' | 'Login' | 'User Activity';
  streamBg: string;
  streamColor: string;
  actor: string;
  action: string;
  ip: string;
  severity: 'Info' | 'Warning' | 'Critical';
  severityBg: string;
  severityColor: string;
}

const KPI_CARDS = [
  { label: 'All System Logs (24h)', value: '2.84M', sub: 'SHA-256 tamper-sealed', subColor: 'text-[#166534]' },
  { label: 'Admin Activity Logs', value: '1,492', sub: '14 active admins', subColor: 'text-[#0369A1]' },
  { label: 'Security & Login Logs', value: '48.2K', sub: '19 flagged events', subColor: 'text-[#B45309]' },
  { label: 'API & Error Logs', value: '0.03%', sub: '99.97% 2xx responses', subColor: 'text-[#166534]' },
  { label: 'Data Exports (30d)', value: '38', sub: 'All watermarked', subColor: 'text-text-secondary' },
];

const PRIMARY_TABS = [
  'Unified Audit Stream',
  'API & Error Logs',
  'Config & Data Export History',
];

const STREAM_FILTERS = [
  'All System Logs',
  'Admin Activity',
  'User Activity',
  'Moderation Logs',
  'Payment Logs',
  'Login Logs',
  'Security Logs',
];

const AUDIT_ROWS: AuditRow[] = [
  {
    id: '1',
    timestamp: '10:24:18 UTC',
    stream: 'Admin Activity',
    streamBg: 'bg-[#DBEAFE]',
    streamColor: 'text-[#1D4ED8]',
    actor: 'olivia@kanso.social',
    action: 'Updated RBAC permission matrix for Moderator Role',
    ip: '104.28.14.91',
    severity: 'Info',
    severityBg: 'bg-[#DCFCE7]',
    severityColor: 'text-[#166534]',
  },
  {
    id: '2',
    timestamp: '10:21:05 UTC',
    stream: 'Moderation',
    streamBg: 'bg-[#FEF3C7]',
    streamColor: 'text-[#92400E]',
    actor: 'maya@kanso.social',
    action: 'Removed Reel #88412 (Harassment policy violation)',
    ip: '172.56.22.18',
    severity: 'Warning',
    severityBg: 'bg-[#FEF3C7]',
    severityColor: 'text-[#92400E]',
  },
  {
    id: '3',
    timestamp: '10:18:42 UTC',
    stream: 'Payment',
    streamBg: 'bg-[#DCFCE7]',
    streamColor: 'text-[#166534]',
    actor: 'stripe_webhook',
    action: 'Creator payout settled · $4,280.00 to @arjun_frames',
    ip: 'tx_99412a',
    severity: 'Info',
    severityBg: 'bg-[#DCFCE7]',
    severityColor: 'text-[#166534]',
  },
  {
    id: '4',
    timestamp: '10:14:09 UTC',
    stream: 'Security',
    streamBg: 'bg-[#FEE2E2]',
    streamColor: 'text-[#B91C1C]',
    actor: 'waf_engine',
    action: 'Auto-blocked IP 45.155.205.91 after 5 failed admin logins',
    ip: '45.155.205.91',
    severity: 'Critical',
    severityBg: 'bg-[#FEE2E2]',
    severityColor: 'text-[#B91C1C]',
  },
  {
    id: '5',
    timestamp: '10:04:12 UTC',
    stream: 'Login',
    streamBg: 'bg-[#E0F2FE]',
    streamColor: 'text-[#0369A1]',
    actor: 'elena@kanso.social',
    action: 'Admin login verified via Hardware Passkey + TOTP',
    ip: '198.51.100.42',
    severity: 'Info',
    severityBg: 'bg-[#DCFCE7]',
    severityColor: 'text-[#166534]',
  },
  {
    id: '6',
    timestamp: '09:58:31 UTC',
    stream: 'User Activity',
    streamBg: 'bg-[#E0F2FE]',
    streamColor: 'text-[#0369A1]',
    actor: '@alex_chen',
    action: 'Enabled 2FA Authenticator & rotated backup recovery codes',
    ip: '172.58.11.4',
    severity: 'Info',
    severityBg: 'bg-[#DCFCE7]',
    severityColor: 'text-[#166534]',
  },
];

export default function AuditLogs() {
  const [primaryTab, setPrimaryTab] = useState(PRIMARY_TABS[0]);
  const [streamFilter, setStreamFilter] = useState('All System Logs');
  const [severityFilter, setSeverityFilter] = useState('All Severities');

  const filteredRows = useMemo(() => {
    return AUDIT_ROWS.filter((row) => {
      const matchStream =
        streamFilter === 'All System Logs'
          ? true
          : streamFilter.startsWith(row.stream);
      const matchSeverity =
        severityFilter === 'All Severities' || row.severity === severityFilter;
      return matchStream && matchSeverity;
    });
  }, [streamFilter, severityFilter]);

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
          Audit Logs &amp; Activity Tracking
        </h1>
        <p className="text-sm text-text-secondary mt-0.5">
          Immutable system, admin, user, moderation, payment, login, security,
          API, error, config-diff, and export trails.
        </p>
      </div>

      {/* Export Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          className="px-4 py-2 rounded-full bg-surface border border-border text-xs font-medium text-text-primary hover:bg-card transition-colors cursor-pointer"
        >
          Export JSON
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
        >
          <FiDownload size={13} />
          Export Audit Logs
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

      {/* Primary Tabs + Retention Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {PRIMARY_TABS.map((tab) => {
            const isActive = primaryTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setPrimaryTab(tab)}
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
          Retention: 365 Days Immutable
        </span>
      </div>

      {/* Tab 1: Unified Audit Stream */}
      {primaryTab === 'Unified Audit Stream' && (
      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex flex-wrap items-center justify-between gap-2.5 bg-surface">
          <div className="flex flex-wrap items-center gap-1.5">
            {STREAM_FILTERS.map((sf) => {
              const isActive = streamFilter === sf;
              return (
                <button
                  key={sf}
                  type="button"
                  onClick={() => setStreamFilter(sf)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-card border border-border text-primary font-semibold'
                      : 'bg-transparent border border-transparent text-text-secondary hover:bg-card/50'
                  }`}
                >
                  {sf}
                </button>
              );
            })}
          </div>

          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="px-3 py-1.5 rounded-full bg-surface border border-border text-xs font-medium text-text-primary outline-none focus:border-primary cursor-pointer"
          >
            <option>All Severities</option>
            <option>Info</option>
            <option>Warning</option>
            <option>Critical</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-card/50">
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Timestamp
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Stream
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Actor
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Action &amp; Target
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  IP / Trace
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Severity
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 px-4 text-center text-sm text-text-secondary"
                  >
                    No audit logs match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-card/35 transition-colors"
                  >
                    <td className="py-3 px-4 font-mono text-xs text-text-primary whitespace-nowrap">
                      {row.timestamp}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${row.streamBg} ${row.streamColor}`}
                      >
                        {row.stream}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-text-primary whitespace-nowrap">
                      {row.actor}
                    </td>
                    <td className="py-3 px-4 text-xs text-text-primary">
                      {row.action}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-text-primary whitespace-nowrap">
                      {row.ip}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${row.severityBg} ${row.severityColor}`}
                      >
                        {row.severity}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      )}

      {/* Tab 2: API & Error Logs */}
      {primaryTab === 'API & Error Logs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                API Logs (Live Gateway)
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
                99.97% 2xx
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Endpoint</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Status</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Latency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {[
                    { ep: 'GET /v2/feed/for-you', status: '200 OK', latency: '18 ms', ok: true },
                    { ep: 'POST /v2/webhooks/stripe', status: '200 OK', latency: '42 ms', ok: true },
                    { ep: 'POST /v2/auth/otp', status: '429 Rate Limit', latency: '4 ms', ok: false },
                    { ep: 'PUT /v2/media/presign', status: '200 OK', latency: '29 ms', ok: true },
                    { ep: 'GET /v2/users/profile', status: '200 OK', latency: '12 ms', ok: true },
                  ].map((r) => (
                    <tr key={r.ep} className="hover:bg-card/35">
                      <td className="py-3 px-5 font-mono text-xs text-text-primary">{r.ep}</td>
                      <td className="py-3 px-5">
                        <span className={`px-2 py-0.5 rounded-full font-mono text-[11px] font-medium ${r.ok ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#FEF3C7] text-[#92400E]'}`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="py-3 px-5 font-mono text-xs text-text-secondary text-right">{r.latency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              Active Error Logs
            </h2>
            <div className="flex flex-col gap-2.5">
              {[
                { code: 'ERR_502', msg: 'Media transcoder timeout on node-04', time: '4m ago', severity: 'Critical' },
                { code: 'ERR_429', msg: 'OTP burst limit hit for IP 185.22.14.9', time: '12m ago', severity: 'Warning' },
                { code: 'ERR_401', msg: 'Expired partner token kn_part_11f2', time: '28m ago', severity: 'Info' },
              ].map((e) => (
                <div key={e.code} className="p-3 rounded-xl bg-card border border-border/70 flex flex-col gap-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#B91C1C]">{e.code}</span>
                    <span className="font-mono text-[11px] text-text-secondary">{e.time}</span>
                  </div>
                  <div className="text-xs text-text-primary">{e.msg}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Config & Data Export History */}
      {primaryTab === 'Config & Data Export History' && (
        <div className="flex flex-col gap-4">
          <div className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Configuration Change History
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Config Key</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Diff</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Changed By</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {[
                    { key: 'rate_limit.public_read', diff: '800 → 1000 req/min', admin: 'olivia@kanso.social', time: '2h ago' },
                    { key: 'auth.mfa_required', diff: 'false → true', admin: 'elena@kanso.social', time: '1d ago' },
                    { key: 'ads.floor_cpm_reels', diff: '$7.50 → $8.20', admin: 'alex@kanso.social', time: '3d ago' },
                  ].map((c) => (
                    <tr key={c.key} className="hover:bg-card/35">
                      <td className="py-3 px-5 font-mono text-xs font-medium text-text-primary">{c.key}</td>
                      <td className="py-3 px-5 font-mono text-xs text-[#0369A1]">{c.diff}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-secondary">{c.admin}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-secondary text-right">{c.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Data Export History
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Report</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Format</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Requested By</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {[
                    { report: 'December 2026 P&L Statement', format: 'PDF', by: 'olivia@kanso.social', date: 'Dec 28, 2026' },
                    { report: 'User Directory Export (Full)', format: 'CSV', by: 'maya@kanso.social', date: 'Dec 24, 2026' },
                    { report: 'Q4 Audit Trail Bundle', format: 'JSON', by: 'elena@kanso.social', date: 'Dec 20, 2026' },
                  ].map((d) => (
                    <tr key={d.report} className="hover:bg-card/35">
                      <td className="py-3 px-5 text-xs font-semibold text-text-primary">{d.report}</td>
                      <td className="py-3 px-5"><span className="px-2 py-0.5 rounded-full bg-card border border-border font-mono text-[11px] font-medium text-text-primary">{d.format}</span></td>
                      <td className="py-3 px-5 font-mono text-xs text-text-secondary">{d.by}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-secondary text-right">{d.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
