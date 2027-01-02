import { useState } from 'react';
import { FiCloud } from 'react-icons/fi';

const KPI_CARDS = [
  { label: 'Database Health', value: '99.99%', sub: '3/3 replicas synced', subColor: 'text-[#166534]' },
  { label: 'Database Usage', value: '1.42 TB', sub: '71% of 2.00 TB NVMe', subColor: 'text-[#0369A1]' },
  { label: 'Backup Status', value: '14m ago', sub: 'WAL + Daily verified', subColor: 'text-[#166534]' },
  { label: 'Query Performance', value: '4.2 ms', sub: 'p95 · 18.4K QPS', subColor: 'text-[#166534]' },
  { label: 'Active Connections', value: '312 / 1K', sub: 'PgBouncer pool healthy', subColor: 'text-text-secondary' },
];

const TABS = [
  'Overview, Health & Performance',
  'Backups & Restore',
  'Retention & Data Policies',
];

const NODES = [
  {
    node: 'pg-kanso-prod-01',
    role: 'Primary Writer · us-east-1a',
    cpu: '38% CPU · 62% RAM',
    storageText: '1.42 / 2.0 TB',
    pct: 71,
    barColor: '#A6331B',
    lag: '0 ms',
    health: 'Healthy',
  },
  {
    node: 'pg-kanso-read-02',
    role: 'Read Replica · us-east-1b',
    cpu: '29% CPU · 54% RAM',
    storageText: '1.42 / 2.0 TB',
    pct: 71,
    barColor: '#0F5C54',
    lag: '12 ms',
    health: 'Synced',
  },
  {
    node: 'pg-kanso-analytics-03',
    role: 'Analytics Replica · eu-central-1',
    cpu: '52% CPU · 74% RAM',
    storageText: '1.56 / 2.0 TB',
    pct: 78,
    barColor: '#9A5B13',
    lag: '84 ms',
    health: 'Synced',
  },
  {
    node: 'redis-kanso-feed-01',
    role: 'In-Memory Cache · us-east-1a',
    cpu: '21% CPU · 48% RAM',
    storageText: '61.4 / 128 GB',
    pct: 48,
    barColor: '#1F618D',
    lag: '< 1 ms',
    health: 'Healthy',
  },
];

const TOP_QUERIES = [
  { sql: 'SELECT * FROM feed_posts WHERE author_id = ANY($...', time: '2.1 ms', color: 'text-[#166534]' },
  { sql: 'INSERT INTO notifications_queue (user_id, payloa...', time: '1.8 ms', color: 'text-[#166534]' },
  { sql: 'UPDATE reels_metrics SET view_count = view_coun...', time: '18.4 ms', color: 'text-[#B45309]' },
];

const SERVICES = [
  { name: 'feed-api-service', stats: '112 active · 42 idle' },
  { name: 'chat-realtime-worker', stats: '48 active · 36 idle' },
  { name: 'analytics-etl-pipeline', stats: '24 active · 50 idle' },
];

export default function DatabaseBackups() {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [schedules, setSchedules] = useState([
    { id: 'daily', label: 'Daily Full Snapshot (02:00 UTC)', enabled: true },
    { id: 'wal', label: 'Continuous WAL Archiving (PITR)', enabled: true },
    { id: 'weekly', label: 'Weekly Cross-Region Copy (eu-central-1)', enabled: true },
  ]);

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
          Database &amp; Backup Management
        </h1>
        <p className="text-sm text-text-secondary mt-0.5">
          Cluster health, storage usage, query performance, connection pooling,
          snapshots, point-in-time recovery, and data retention.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          className="px-4 py-2 rounded-full bg-surface border border-border text-xs font-medium text-text-primary hover:bg-card transition-colors cursor-pointer"
        >
          Run Health Check
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
        >
          <FiCloud size={14} />
          Manual Backup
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

      {/* Tabs + Version Badge */}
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
          PostgreSQL 16.4 · PITR Enabled
        </span>
      </div>

      {/* Tab 1: Overview, Health & Performance */}
      {activeTab === 'Overview, Health & Performance' && (
      <>
      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              Database Overview, Health &amp; Usage
            </h2>
            <p className="text-xs text-text-secondary mt-0.5">
              Primary writer, read replicas, and cache cluster resource
              allocation.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
            All Nodes Online
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-card/50">
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Cluster Node
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Role &amp; Region
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  CPU / RAM
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Storage Usage
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Replica Lag
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Health
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {NODES.map((n) => (
                <tr key={n.node} className="hover:bg-card/35 transition-colors">
                  <td className="py-3.5 px-5 font-mono text-xs font-medium text-text-primary whitespace-nowrap">
                    {n.node}
                  </td>
                  <td className="py-3.5 px-5 text-xs text-text-secondary whitespace-nowrap">
                    {n.role}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs text-text-primary whitespace-nowrap">
                    {n.cpu}
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-24 h-2 rounded-full bg-card overflow-hidden shrink-0">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${n.pct}%`, backgroundColor: n.barColor }}
                        />
                      </div>
                      <span className="font-mono text-xs text-text-primary whitespace-nowrap">
                        {n.storageText}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs text-text-primary whitespace-nowrap">
                    {n.lag}
                  </td>
                  <td className="py-3.5 px-5 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#DCFCE7] text-[#166534]">
                      {n.health}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Split: Database Performance + Connection Monitoring */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Performance */}
        <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                Database Performance
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Query latency, buffer cache efficiency, and index scan ratios.
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] font-mono text-[11px] font-medium shrink-0">
              99.2% Cache Hit
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-card rounded-xl p-3 border border-border/60">
              <div className="text-[11px] text-text-secondary">p50 Latency</div>
              <div className="text-base font-bold font-heading text-text-primary mt-0.5">1.4 ms</div>
            </div>
            <div className="bg-card rounded-xl p-3 border border-border/60">
              <div className="text-[11px] text-text-secondary">p99 Latency</div>
              <div className="text-base font-bold font-heading text-text-primary mt-0.5">14.8 ms</div>
            </div>
            <div className="bg-card rounded-xl p-3 border border-border/60">
              <div className="text-[11px] text-text-secondary">Index Scans</div>
              <div className="text-base font-bold font-heading text-text-primary mt-0.5">98.7%</div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
              Top Active Queries
            </span>
            {TOP_QUERIES.map((q) => (
              <div
                key={q.sql}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-card border border-border/60 text-xs"
              >
                <span className="font-mono text-text-primary truncate">{q.sql}</span>
                <span className={`font-mono font-semibold shrink-0 ${q.color}`}>{q.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Connection Monitoring */}
        <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                Connection Monitoring
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                PgBouncer pool allocation across platform microservices.
              </p>
            </div>
            <button
              type="button"
              className="px-3.5 py-1 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card transition-colors cursor-pointer shrink-0"
            >
              Prune Idle
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-card rounded-xl p-3 border border-border/60">
              <div className="text-[11px] text-text-secondary">Active</div>
              <div className="text-base font-bold font-heading text-[#166534] mt-0.5">184</div>
            </div>
            <div className="bg-card rounded-xl p-3 border border-border/60">
              <div className="text-[11px] text-text-secondary">Idle in Pool</div>
              <div className="text-base font-bold font-heading text-text-primary mt-0.5">128</div>
            </div>
            <div className="bg-card rounded-xl p-3 border border-border/60">
              <div className="text-[11px] text-text-secondary">Waiting</div>
              <div className="text-base font-bold font-heading text-text-primary mt-0.5">0</div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
              Connections by Service
            </span>
            {SERVICES.map((s) => (
              <div
                key={s.name}
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-card border border-border/60 text-xs"
              >
                <span className="font-mono text-text-primary font-medium">{s.name}</span>
                <span className="font-mono text-text-secondary shrink-0">{s.stats}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      </>
      )}

      {/* Tab 2: Backups & Restore */}
      {activeTab === 'Backups & Restore' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">Manual Backup</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-text-secondary">Snapshot Scope</label>
                  <select className="px-3.5 py-2 rounded-full bg-card border border-border text-xs text-text-primary outline-none focus:border-primary cursor-pointer">
                    <option>Full Cluster (All DBs)</option>
                    <option>Primary Writer Only</option>
                    <option>Analytics Replica</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-text-secondary">Target Vault</label>
                  <select className="px-3.5 py-2 rounded-full bg-card border border-border text-xs text-text-primary outline-none focus:border-primary cursor-pointer">
                    <option>s3://kanso-backups-us-east</option>
                    <option>s3://kanso-backups-eu</option>
                  </select>
                </div>
              </div>
              <button type="button" className="w-fit mt-1 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold border-none cursor-pointer hover:bg-primary-light">
                Create Snapshot Now
              </button>
            </div>

            <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-2.5">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">Scheduled Backups</h2>
              {schedules.map((s) => (
                <div key={s.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-card border border-border/70">
                  <span className="text-xs font-medium text-text-primary">{s.label}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setSchedules((prev) =>
                        prev.map((item) => (item.id === s.id ? { ...item, enabled: !item.enabled } : item))
                      )
                    }
                    className={`relative w-10 h-5 rounded-full border-none cursor-pointer transition-colors shrink-0 ${s.enabled ? 'bg-primary' : 'bg-border'}`}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-surface transition-transform ${s.enabled ? 'left-[22px]' : 'left-0.5'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">Backup History &amp; Restore</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[660px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Snapshot ID</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Type</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Size</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Created</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {[
                    { id: 'snp-2026-12-30-02', type: 'Automated Daily', size: '1.42 TB', created: '14m ago' },
                    { id: 'snp-2026-12-29-02', type: 'Automated Daily', size: '1.41 TB', created: '1d ago' },
                    { id: 'snp-2026-12-28-man', type: 'Manual Pre-Deploy', size: '1.40 TB', created: '2d ago' },
                  ].map((b) => (
                    <tr key={b.id} className="hover:bg-card/35">
                      <td className="py-3 px-5 font-mono text-xs font-medium text-text-primary">{b.id}</td>
                      <td className="py-3 px-5 text-xs text-text-secondary">{b.type}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-primary">{b.size}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-secondary">{b.created}</td>
                      <td className="py-3 px-5 text-right">
                        <button type="button" className="px-3.5 py-1 rounded-full bg-surface border border-border text-xs font-semibold text-primary hover:bg-card cursor-pointer">
                          Restore Backup
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Retention & Data Policies */}
      {activeTab === 'Retention & Data Policies' && (
        <div className="flex flex-col gap-4">
          <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">Backup Retention Settings</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: 'Hot Snapshots', value: '14 Days' },
                { label: 'Cold Archive (Glacier)', value: '1 Year' },
                { label: 'PITR WAL Window', value: '7 Days' },
              ].map((s) => (
                <div key={s.label} className="bg-card border border-border/70 rounded-xl p-4">
                  <div className="text-xs text-text-secondary">{s.label}</div>
                  <div className="text-lg font-bold font-heading text-text-primary mt-0.5">{s.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">GDPR-Compliant Data Retention Policies</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">Compliant</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Dataset</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Retention</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Action on Expiry</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {[
                    { ds: 'Deleted User Accounts', ret: '30 Days', action: 'Hard Purge (Crypto-Erase)' },
                    { ds: 'Audit & Security Logs', ret: '365 Days', action: 'Archive to WORM Vault' },
                    { ds: 'Payment & Tax Ledgers', ret: '7 Years', action: 'Statutory Hold' },
                  ].map((r) => (
                    <tr key={r.ds} className="hover:bg-card/35">
                      <td className="py-3 px-5 text-xs font-semibold text-text-primary">{r.ds}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-primary">{r.ret}</td>
                      <td className="py-3 px-5 text-xs text-text-secondary text-right">{r.action}</td>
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
