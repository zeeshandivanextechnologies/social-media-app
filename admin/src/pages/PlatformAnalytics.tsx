import { useState } from 'react';
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { FiDownload } from 'react-icons/fi';

const KPI_CARDS = [
  { label: 'Daily Active Users', value: '1.42M', sub: '+14.2% MoM', subColor: 'text-[#166534]' },
  { label: 'Monthly Active Users', value: '4.85M', sub: '+9.8% MoM', subColor: 'text-[#166534]' },
  { label: 'Engagement Rate', value: '6.84%', sub: '24m 18s avg session', subColor: 'text-[#0369A1]' },
  { label: 'D30 Retention', value: '46.4%', sub: '+1.9% vs cohort', subColor: 'text-[#166534]' },
  { label: 'Monthly Churn', value: '2.14%', sub: '-0.4% improved', subColor: 'text-[#166534]' },
];

const TABS = [
  'Users, Retention & Churn',
  'Content, Posts, Reels & Stories',
  'Chat, Communities, Live & Creators',
  'Revenue, Ads, Geo & Devices',
];

const RETENTION_COHORTS = [
  { label: 'D1 Retention', value: '74.2%', color: 'text-[#166534]' },
  { label: 'D7 Retention', value: '58.9%', color: 'text-[#0F5C54]' },
  { label: 'D30 Retention', value: '46.4%', color: 'text-[#0369A1]' },
  { label: '30-Day Churn Rate', value: '2.14%', color: 'text-[#B45309]' },
];

const CHART_SERIES_BY_TAB: Record<string, { title: string; badge: string; data: number[] }> = {
  'Users, Retention & Churn': {
    title: 'User & Engagement Analytics (Weekly Active)',
    badge: '+18.4% YoY',
    data: [108, 128, 146, 165, 184, 162, 144],
  },
  'Content, Posts, Reels & Stories': {
    title: 'Content Creation Velocity (Weekly)',
    badge: '+11.8% WoW',
    data: [130, 142, 168, 152, 178, 195, 172],
  },
  'Chat, Communities, Live & Creators': {
    title: 'Messages & Live Interactions (Weekly)',
    badge: '+22.1% MoM',
    data: [95, 118, 134, 149, 170, 188, 165],
  },
  'Revenue, Ads, Geo & Devices': {
    title: 'Gross Revenue Velocity (Weekly $K)',
    badge: '+19.3% MoM',
    data: [112, 124, 138, 155, 172, 186, 168],
  },
};

export default function PlatformAnalytics() {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [range, setRange] = useState('Last 30 Days');

  const current = CHART_SERIES_BY_TAB[activeTab];

  const chartOptions: ApexOptions = {
    chart: {
      type: 'bar',
      toolbar: { show: false },
      fontFamily: 'JetBrains Mono, monospace',
    },
    colors: ['#C27D66', '#B5634A', '#B85A3A', '#A6331B', '#9E2D16', '#0F5C54', '#4A7D77'],
    plotOptions: {
      bar: {
        distributed: true,
        borderRadius: 6,
        borderRadiusApplication: 'end',
        columnWidth: '72%',
      },
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    grid: {
      borderColor: '#E0BFB9',
      strokeDashArray: 3,
      xaxis: { lines: { show: false } },
    },
    xaxis: {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: '#58413C', fontSize: '12px' } },
    },
    yaxis: { show: false },
    tooltip: { theme: 'light' },
  };

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
          Analytics &amp; Reports
        </h1>
        <p className="text-sm text-text-secondary mt-0.5">
          Unified telemetry across users, content formats, chat, communities,
          live streams, revenue, geo, devices, retention, and churn.
        </p>
      </div>

      {/* Controls Row */}
      <div className="flex flex-wrap items-center gap-2.5">
        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          className="px-4 py-2 rounded-full bg-surface border border-border text-xs font-medium text-text-primary outline-none focus:border-primary cursor-pointer"
        >
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
          <option>Last 90 Days</option>
          <option>This Year</option>
        </select>

        <button
          type="button"
          className="px-4 py-2 rounded-full bg-surface border border-border text-xs font-medium text-text-primary hover:bg-card transition-colors cursor-pointer"
        >
          Export CSV
        </button>

        <button
          type="button"
          className="px-4 py-2 rounded-full bg-surface border border-border text-xs font-medium text-text-primary hover:bg-card transition-colors cursor-pointer"
        >
          Export Excel
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
        >
          <FiDownload size={13} />
          Export PDF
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

      {/* Category Tabs + Updated Timestamp */}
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
          Updated 2m ago
        </span>
      </div>

      {/* Tab 1: Users, Retention & Churn */}
      {activeTab === 'Users, Retention & Churn' && (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-8 bg-surface border border-border rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h2 className="text-sm font-semibold font-heading text-text-primary m-0">
              {current.title}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium shrink-0">
              {current.badge}
            </span>
          </div>

          <Chart
            options={chartOptions}
            series={[{ name: 'Activity', data: current.data }]}
            type="bar"
            height={230}
          />
        </div>

        <div className="lg:col-span-4 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
          <h2 className="text-sm font-semibold font-heading text-text-primary m-0">
            Retention &amp; Churn Cohorts
          </h2>

          <div className="flex flex-col gap-2.5">
            {RETENTION_COHORTS.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-card border border-border/60 text-xs"
              >
                <span className="text-text-secondary font-medium">
                  {item.label}
                </span>
                <span className={`font-mono font-semibold ${item.color}`}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* Tab 2: Content, Posts, Reels & Stories */}
      {activeTab === 'Content, Posts, Reels & Stories' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: 'Feed Posts (30d)', value: '2.48M', sub: '6.2% avg engagement', subColor: 'text-[#166534]' },
              { label: 'Reels & Short Video (30d)', value: '1.12M', sub: '11.4% avg completion', subColor: 'text-[#0369A1]' },
              { label: '24h Stories (30d)', value: '4.92M', sub: '78% reply/tap rate', subColor: 'text-[#166534]' },
            ].map((card) => (
              <div key={card.label} className="bg-surface border border-border rounded-xl p-4 flex flex-col gap-1">
                <span className="text-xs text-text-secondary font-medium">{card.label}</span>
                <span className="text-xl font-bold font-heading text-text-primary">{card.value}</span>
                <span className={`text-[11px] font-mono font-medium ${card.subColor}`}>{card.sub}</span>
              </div>
            ))}
          </div>

          <div className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Format Performance Comparison
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Format</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Creations</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Avg Reach</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Engagement</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Shares</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {[
                    { format: 'Feed Posts', count: '8.42M', reach: '14,200', eng: '6.2%', shares: '9.8M' },
                    { format: 'Reels & Short Video', count: '2.65M', reach: '42,800', eng: '9.4%', shares: '12.1M' },
                    { format: '24h Stories', count: '3.19M', reach: '8,400', eng: '5.1%', shares: '3.0M' },
                  ].map((row) => (
                    <tr key={row.format} className="hover:bg-card/35 transition-colors">
                      <td className="py-3 px-5 text-xs font-semibold text-text-primary">{row.format}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-primary">{row.count}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-primary">{row.reach}</td>
                      <td className="py-3 px-5 font-mono text-xs text-[#166534] font-semibold">{row.eng}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-primary text-right">{row.shares}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Chat, Communities, Live & Creators */}
      {activeTab === 'Chat, Communities, Live & Creators' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: 'Chat & Direct Messaging',
              metric: '129.6M',
              sub: 'Total messages sent',
              rows: [
                { k: 'Avg Delivery Latency', v: '42 ms' },
                { k: 'Voice Notes Sent (30d)', v: '4.12M' },
                { k: 'Active Group Chats', v: '384K' },
              ],
            },
            {
              title: 'Communities & Groups',
              metric: '18,450',
              sub: '+142 new this week',
              rows: [
                { k: 'Total Community Members', v: '642K' },
                { k: 'Daily Discussions', v: '28.4K' },
                { k: 'Moderation Health', v: '99.1% clean' },
              ],
            },
            {
              title: 'Live Streaming',
              metric: '94,210',
              sub: '312 live sessions now',
              rows: [
                { k: 'Avg View Duration', v: '18m 40s' },
                { k: 'Peak Concurrent Viewers', v: '48,920' },
                { k: 'WebRTC Stream Health', v: '99.94% UP' },
              ],
            },
            {
              title: 'Creator Payouts',
              metric: '$284,650',
              sub: '+19.3% MoM',
              rows: [
                { k: 'Active Paid Creators', v: '4,820' },
                { k: 'Pending Payout Queue', v: '$94,120' },
                { k: 'Avg Creator Earnings', v: '$1,240/mo' },
              ],
            },
          ].map((card) => (
            <div key={card.title} className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
              <div>
                <h3 className="text-sm font-bold font-heading text-text-primary m-0">{card.title}</h3>
                <div className="text-2xl font-bold font-heading text-text-primary mt-1">{card.metric}</div>
                <div className="text-xs font-mono text-[#166534]">{card.sub}</div>
              </div>
              <div className="flex flex-col gap-2 pt-2 border-t border-border/70">
                {card.rows.map((r) => (
                  <div key={r.k} className="flex items-center justify-between text-xs">
                    <span className="text-text-secondary">{r.k}</span>
                    <span className="font-mono font-semibold text-text-primary">{r.v}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Revenue, Ads, Geo & Devices */}
      {activeTab === 'Revenue, Ads, Geo & Devices' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: 'Monthly Recurring Revenue (MRR)', value: '$168,200', sub: '+14.8% MoM', subColor: 'text-[#166534]' },
              { label: 'Active Subscriptions', value: '42,810', sub: '59.1% revenue share', subColor: 'text-[#0369A1]' },
              { label: 'Advertisement Spend (30d)', value: '$184,920', sub: '+21.4% MoM', subColor: 'text-[#166534]' },
            ].map((card) => (
              <div key={card.label} className="bg-surface border border-border rounded-xl p-4 flex flex-col gap-1">
                <span className="text-xs text-text-secondary font-medium">{card.label}</span>
                <span className="text-xl font-bold font-heading text-text-primary">{card.value}</span>
                <span className={`text-[11px] font-mono font-medium ${card.subColor}`}>{card.sub}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 bg-surface border border-border rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-border">
                <h2 className="text-sm font-bold font-heading text-text-primary m-0">Country-wise Performance</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-border bg-card/50">
                      <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Country</th>
                      <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">MAU</th>
                      <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70">
                    {[
                      { name: 'India', mau: '384K', share: '35%' },
                      { name: 'United States', mau: '274K', share: '25%' },
                      { name: 'Japan', mau: '164K', share: '15%' },
                      { name: 'United Kingdom', mau: '131K', share: '12%' },
                      { name: 'Germany', mau: '98K', share: '9%' },
                    ].map((c) => (
                      <tr key={c.name} className="hover:bg-card/35">
                        <td className="py-2.5 px-5 text-xs font-semibold text-text-primary">{c.name}</td>
                        <td className="py-2.5 px-5 font-mono text-xs text-text-primary">{c.mau}</td>
                        <td className="py-2.5 px-5 font-mono text-xs text-text-secondary text-right">{c.share}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">Device-wise Breakdown</h2>
              <div className="flex flex-col gap-3">
                {[
                  { label: 'iOS (App Store)', pct: 52, color: '#A6331B' },
                  { label: 'Android (Google Play)', pct: 39, color: '#0F5C54' },
                  { label: 'Web Desktop', pct: 9, color: '#1F618D' },
                ].map((d) => (
                  <div key={d.label} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-text-primary font-medium">{d.label}</span>
                      <span className="font-mono font-semibold text-text-primary">{d.pct}%</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-card overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${d.pct}%`, backgroundColor: d.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
