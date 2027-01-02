import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { FiCalendar, FiDownload } from 'react-icons/fi';

interface StatCard {
  label: string;
  value: string;
  sub: string;
  subColor?: string;
  valueColor?: string;
}

const USER_METRICS: StatCard[] = [
  { label: 'Total Registered Users', value: '1,284,920', sub: '+12.4% MoM', subColor: 'text-[#166534]' },
  { label: 'Active Users', value: '942,110', sub: '73.3% active', subColor: 'text-[#166534]' },
  { label: 'New Users Today', value: '4,820', sub: '+6.2% vs yesterday', subColor: 'text-[#166534]' },
  { label: 'Daily Active Users (DAU)', value: '412,380', sub: '+8.1% WoW', subColor: 'text-[#166534]' },
  { label: 'Monthly Active Users (MAU)', value: '1,095,400', sub: '37.6% DAU/MAU', subColor: 'text-[#0369A1]' },
];

const CONTENT_TOTALS: StatCard[] = [
  { label: 'Total Posts', value: '8.42M', sub: '+78.4K today', subColor: 'text-[#166534]' },
  { label: 'Total Stories', value: '3.19M', sub: '+43.6K today', subColor: 'text-[#166534]' },
  { label: 'Total Reels', value: '2.65M', sub: '+62.1K today', subColor: 'text-[#166534]' },
  { label: 'Total Comments', value: '41.8M', sub: '+312K today', subColor: 'text-[#166534]' },
  { label: 'Total Likes', value: '318.4M', sub: '+2.4M today', subColor: 'text-[#166534]' },
  { label: 'Total Shares', value: '24.9M', sub: '+190K today', subColor: 'text-[#166534]' },
  { label: 'Total Messages', value: '129.6M', sub: '+1.1M today', subColor: 'text-[#166534]' },
  { label: 'Total Communities', value: '18,450', sub: '+142 this week', subColor: 'text-[#0369A1]' },
  { label: 'Total Live Streams', value: '94,210', sub: '312 live now', subColor: 'text-[#166534]' },
  { label: 'Engagement Rate', value: '6.84%', sub: '+0.42% MoM', subColor: 'text-[#166534]' },
];

const MOD_REVENUE_METRICS: StatCard[] = [
  { label: 'Total Reports', value: '14,320', sub: 'Last 30 days', subColor: 'text-text-secondary' },
  { label: 'Pending Moderation', value: '64', sub: '18 urgent', valueColor: 'text-[#B45309]', subColor: 'text-[#B45309]' },
  { label: 'Blocked / Suspended', value: '3,184', sub: '214 auto-flagged', valueColor: 'text-[#B91C1C]', subColor: 'text-text-secondary' },
  { label: 'Total Revenue', value: '$284,650', sub: '+19.3% MoM', subColor: 'text-[#166534]' },
  { label: 'Subscription Revenue', value: '$168,200', sub: '59.1% share', subColor: 'text-[#166534]' },
  { label: 'Advertisement Revenue', value: '$116,450', sub: '40.9% share', subColor: 'text-[#166534]' },
];

const COUNTRY_USERS = [
  { name: 'India', count: '384K (35%)', pct: 88, color: '#A6331B' },
  { name: 'United States', count: '274K (25%)', pct: 66, color: '#0F5C54' },
  { name: 'Japan', count: '164K (15%)', pct: 44, color: '#1F618D' },
  { name: 'United Kingdom', count: '131K (12%)', pct: 35, color: '#2471A3' },
  { name: 'Germany', count: '98K (9%)', pct: 26, color: '#9A5B13' },
];

const RECENT_ACTIVITIES = [
  {
    avatar: 'https://i.pravatar.cc/60?img=12',
    title: 'Suspended @spam_bot_91 for automated link flooding',
    meta: 'Moderator: Daniel Smith · Moderation Queue',
    time: '2m ago',
  },
  {
    avatar: 'https://i.pravatar.cc/60?img=45',
    title: 'Approved creator verification badge for @kyoto.lens',
    meta: 'Admin: Sophia Chen · Verification',
    time: '14m ago',
  },
  {
    avatar: 'https://i.pravatar.cc/60?img=33',
    title: 'Released creator payout batch #PAY-2026-12 ($48,920)',
    meta: 'Finance: Alex Rivera · Monetization',
    time: '1h ago',
  },
];

const SYSTEM_HEALTH = [
  { label: 'API Gateway (REST / GraphQL)', status: '42 ms · Healthy', color: 'text-[#166534]' },
  { label: 'Media CDN & Video Transcoding', status: '98.4% Cache Hit', color: 'text-[#0F5C54]' },
  { label: 'Live Streaming WebRTC Cluster', status: '312 Streams · 38% Load', color: 'text-[#1D4ED8]' },
];

export default function Dashboard() {
  const userGrowthOptions: ApexOptions = {
    chart: { type: 'area', toolbar: { show: false }, sparkline: { enabled: false }, fontFamily: 'JetBrains Mono, monospace' },
    colors: ['#A6331B'],
    stroke: { curve: 'straight', width: 2.5 },
    fill: {
      type: 'gradient',
      gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.04, stops: [0, 100] },
    },
    dataLabels: { enabled: false },
    grid: { borderColor: '#E0BFB9', strokeDashArray: 3, yaxis: { lines: { show: true } }, xaxis: { lines: { show: false } } },
    xaxis: {
      categories: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: '#58413C', fontSize: '11px' } },
    },
    yaxis: { show: false },
    tooltip: { theme: 'light' },
  };

  const dauOptions: ApexOptions = {
    chart: { type: 'line', toolbar: { show: false }, fontFamily: 'JetBrains Mono, monospace' },
    colors: ['#0F5C54'],
    stroke: { curve: 'straight', width: 2.5 },
    markers: { size: [0, 0, 0, 4, 0, 4, 0, 4], colors: ['#0F5C54'] },
    dataLabels: { enabled: false },
    grid: { borderColor: '#E0BFB9', strokeDashArray: 3 },
    xaxis: {
      categories: ['Dec 01', '', 'Dec 10', '', 'Dec 20', '', '', 'Dec 30'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: '#58413C', fontSize: '11px' } },
    },
    yaxis: { show: false },
    tooltip: { theme: 'light' },
  };

  const contentGrowthOptions: ApexOptions = {
    chart: { type: 'bar', toolbar: { show: false }, fontFamily: 'JetBrains Mono, monospace' },
    colors: ['#B86B55', '#B05237', '#A6331B', '#B05237', '#A6331B', '#0F5C54', '#4A7D77'],
    plotOptions: { bar: { distributed: true, borderRadius: 4, borderRadiusApplication: 'end', columnWidth: '72%' } },
    dataLabels: { enabled: false },
    legend: { show: false },
    grid: { borderColor: '#E0BFB9', strokeDashArray: 3, xaxis: { lines: { show: false } } },
    xaxis: {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: '#58413C', fontSize: '11px' } },
    },
    yaxis: { show: false },
  };

  const engagementOptions: ApexOptions = {
    chart: { type: 'line', toolbar: { show: false }, fontFamily: 'JetBrains Mono, monospace' },
    colors: ['#A6331B', '#0F5C54', '#1F618D'],
    stroke: { curve: 'straight', width: 2 },
    dataLabels: { enabled: false },
    legend: { show: false },
    grid: { borderColor: '#E0BFB9', strokeDashArray: 3 },
    xaxis: {
      categories: ['W1', 'W2', 'W3', 'W4'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: '#58413C', fontSize: '11px' } },
    },
    yaxis: { show: false },
  };

  const revenueOptions: ApexOptions = {
    chart: { type: 'area', toolbar: { show: false }, fontFamily: 'JetBrains Mono, monospace' },
    colors: ['#0F5C54'],
    stroke: { curve: 'smooth', width: 2.5 },
    fill: {
      type: 'gradient',
      gradient: { shadeIntensity: 1, opacityFrom: 0.28, opacityTo: 0.02, stops: [0, 100] },
    },
    dataLabels: { enabled: false },
    grid: { borderColor: '#E0BFB9', strokeDashArray: 3 },
    xaxis: {
      categories: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: '#58413C', fontSize: '11px' } },
    },
    yaxis: { show: false },
  };

  const reportsDonutOptions: ApexOptions = {
    chart: { type: 'donut', fontFamily: 'Inter, sans-serif' },
    labels: ['Spam & Bots', 'Harassment / Hate', 'Copyright & Other'],
    colors: ['#A6331B', '#9A5B13', '#0F5C54'],
    legend: { show: false },
    dataLabels: { enabled: false },
    plotOptions: {
      pie: {
        donut: {
          size: '68%',
          labels: {
            show: true,
            name: { show: true, fontSize: '11px', color: '#58413C', offsetY: 16 },
            value: { show: true, fontSize: '18px', fontWeight: 700, color: '#1F1B17', offsetY: -8 },
            total: {
              show: true,
              label: 'Reports',
              fontSize: '11px',
              color: '#58413C',
              formatter: () => '14.3K',
            },
          },
        },
      },
    },
    stroke: { width: 0 },
  };

  const contentPieOptions: ApexOptions = {
    chart: { type: 'pie', fontFamily: 'Inter, sans-serif' },
    labels: ['Feed Posts', 'Reels & Video', '24h Stories'],
    colors: ['#A6331B', '#0F5C54', '#1F618D'],
    legend: { show: false },
    dataLabels: { enabled: false },
    stroke: { width: 0 },
  };

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Top Heading & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
            Admin Dashboard
          </h1>
          <p className="text-sm text-text-secondary mt-0.5">
            Platform-wide users, content velocity, engagement, moderation, revenue, and system health.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-border bg-surface text-xs font-medium text-text-primary hover:bg-card transition-colors cursor-pointer"
          >
            <FiCalendar size={14} />
            Last 30 days
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
          >
            <FiDownload size={14} />
            Export Report
          </button>
        </div>
      </div>

      {/* User Metrics */}
      <section className="flex flex-col gap-2.5">
        <h2 className="text-sm font-semibold font-heading text-text-primary">
          User Metrics
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {USER_METRICS.map((item) => (
            <div
              key={item.label}
              className="bg-surface border border-border rounded-xl p-4 flex flex-col justify-between gap-1.5"
            >
              <span className="text-xs text-text-secondary font-medium">{item.label}</span>
              <span className={`text-xl font-bold font-heading ${item.valueColor ?? 'text-text-primary'}`}>
                {item.value}
              </span>
              <span className={`text-[11px] font-mono font-medium ${item.subColor ?? 'text-text-secondary'}`}>
                {item.sub}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Content & Engagement Totals */}
      <section className="flex flex-col gap-2.5">
        <h2 className="text-sm font-semibold font-heading text-text-primary">
          Content & Engagement Totals
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {CONTENT_TOTALS.map((item) => (
            <div
              key={item.label}
              className="bg-surface border border-border rounded-xl p-4 flex flex-col justify-between gap-1.5"
            >
              <span className="text-xs text-text-secondary font-medium">{item.label}</span>
              <span className="text-xl font-bold font-heading text-text-primary">{item.value}</span>
              <span className={`text-[11px] font-mono font-medium ${item.subColor ?? 'text-text-secondary'}`}>
                {item.sub}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Moderation & Revenue Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {MOD_REVENUE_METRICS.map((item) => (
          <div
            key={item.label}
            className="bg-surface border border-border rounded-xl p-4 flex flex-col justify-between gap-1.5"
          >
            <span className="text-xs text-text-secondary font-medium">{item.label}</span>
            <span className={`text-xl font-bold font-heading ${item.valueColor ?? 'text-text-primary'}`}>
              {item.value}
            </span>
            <span className={`text-[11px] font-mono font-medium ${item.subColor ?? 'text-text-secondary'}`}>
              {item.sub}
            </span>
          </div>
        ))}
      </section>

      {/* Platform & Engagement Analytics Charts */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold font-heading text-text-primary">
            Platform & Engagement Analytics Charts
          </h2>
          <span className="text-[11px] font-mono tracking-wider text-text-secondary uppercase">
            8 Live Visualizations
          </span>
        </div>

        {/* Row 1: User Growth & DAU */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-surface border border-border rounded-2xl p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-sm font-semibold font-heading text-text-primary">User Growth</h3>
                <p className="text-xs text-text-secondary">Area Chart · Cumulative registered users</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
                +12.4%
              </span>
            </div>
            <Chart
              options={userGrowthOptions}
              series={[{ name: 'Users', data: [720, 810, 915, 1040, 1165, 1284] }]}
              type="area"
              height={180}
            />
          </div>

          <div className="bg-surface border border-border rounded-2xl p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-sm font-semibold font-heading text-text-primary">Daily Active Users (DAU)</h3>
                <p className="text-xs text-text-secondary">Line Chart · 30-day active sessions</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#0369A1] font-mono text-[11px] font-medium">
                412.3K avg
              </span>
            </div>
            <Chart
              options={dauOptions}
              series={[{ name: 'DAU', data: [340, 355, 348, 372, 380, 398, 392, 412] }]}
              type="line"
              height={180}
            />
          </div>
        </div>

        {/* Row 2: Content Growth & Engagement Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-surface border border-border rounded-2xl p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-sm font-semibold font-heading text-text-primary">Content Growth</h3>
                <p className="text-xs text-text-secondary">Bar Chart · Weekly Posts, Reels & Stories</p>
              </div>
              <span className="font-mono text-xs text-text-secondary">184.2K / day</span>
            </div>
            <Chart
              options={contentGrowthOptions}
              series={[{ name: 'Creations', data: [120, 145, 165, 142, 185, 205, 184] }]}
              type="bar"
              height={185}
            />
          </div>

          <div className="bg-surface border border-border rounded-2xl p-4">
            <div className="flex items-start justify-between mb-2 flex-wrap gap-2">
              <div>
                <h3 className="text-sm font-semibold font-heading text-text-primary">Engagement Overview</h3>
                <p className="text-xs text-text-secondary">Line Chart · Likes, Comments & Shares</p>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-text-secondary">
                <span className="flex items-center gap-1"><i className="w-2 h-2 rounded-full bg-primary inline-block" /> Likes</span>
                <span className="flex items-center gap-1"><i className="w-2 h-2 rounded-full bg-[#0F5C54] inline-block" /> Comments</span>
                <span className="flex items-center gap-1"><i className="w-2 h-2 rounded-full bg-[#1F618D] inline-block" /> Shares</span>
              </div>
            </div>
            <Chart
              options={engagementOptions}
              series={[
                { name: 'Likes', data: [48, 56, 65, 74] },
                { name: 'Comments', data: [30, 36, 42, 50] },
                { name: 'Shares', data: [18, 22, 26, 32] },
              ]}
              type="line"
              height={185}
            />
          </div>
        </div>

        {/* Row 3: Revenue Analytics & Country-wise Users */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-surface border border-border rounded-2xl p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-sm font-semibold font-heading text-text-primary">Revenue Analytics</h3>
                <p className="text-xs text-text-secondary">Area Chart · Subscriptions + Ad Revenue</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
                $284.6K
              </span>
            </div>
            <Chart
              options={revenueOptions}
              series={[{ name: 'Revenue', data: [120, 148, 178, 218, 284] }]}
              type="area"
              height={180}
            />
          </div>

          <div className="bg-surface border border-border rounded-2xl p-4 flex flex-col justify-between">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-sm font-semibold font-heading text-text-primary">Country-wise Users</h3>
                <p className="text-xs text-text-secondary">Bar Chart · Top 5 regions by MAU</p>
              </div>
              <span className="font-mono text-[11px] text-text-secondary tracking-wider">GLOBAL</span>
            </div>
            <div className="flex flex-col gap-3">
              {COUNTRY_USERS.map((c) => (
                <div key={c.name} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-text-primary font-medium">{c.name}</span>
                    <span className="font-mono text-text-primary font-semibold">{c.count}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-card overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${c.pct}%`, backgroundColor: c.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 4: Reports Analysis Donut & Content Distribution Pie */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-surface border border-border rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-5">
            <div className="w-40 shrink-0">
              <Chart options={reportsDonutOptions} series={[45, 29, 26]} type="donut" height={160} />
            </div>
            <div className="flex-1 w-full">
              <h3 className="text-sm font-semibold font-heading text-text-primary">Reports Analysis (Donut)</h3>
              <p className="text-xs text-text-secondary mb-3">Breakdown by violation category</p>
              <div className="flex flex-col gap-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-text-primary"><i className="w-2.5 h-2.5 rounded-full bg-primary inline-block" /> Spam & Bots</span>
                  <span className="font-mono font-semibold text-text-primary">45%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-text-primary"><i className="w-2.5 h-2.5 rounded-full bg-[#9A5B13] inline-block" /> Harassment / Hate</span>
                  <span className="font-mono font-semibold text-text-primary">29%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-text-primary"><i className="w-2.5 h-2.5 rounded-full bg-[#0F5C54] inline-block" /> Copyright & Other</span>
                  <span className="font-mono font-semibold text-text-primary">26%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-5">
            <div className="w-40 shrink-0">
              <Chart options={contentPieOptions} series={[42, 34, 24]} type="pie" height={160} />
            </div>
            <div className="flex-1 w-full">
              <h3 className="text-sm font-semibold font-heading text-text-primary">Content Distribution (Pie)</h3>
              <p className="text-xs text-text-secondary mb-3">184,200 daily creations</p>
              <div className="flex flex-col gap-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-text-primary"><i className="w-2.5 h-2.5 rounded-full bg-primary inline-block" /> Feed Posts</span>
                  <span className="font-mono font-semibold text-text-primary">42%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-text-primary"><i className="w-2.5 h-2.5 rounded-full bg-[#0F5C54] inline-block" /> Reels & Video</span>
                  <span className="font-mono font-semibold text-text-primary">34%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-text-primary"><i className="w-2.5 h-2.5 rounded-full bg-[#1F618D] inline-block" /> 24h Stories</span>
                  <span className="font-mono font-semibold text-text-primary">24%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Row: Recent Activities & System Health Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-surface border border-border rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold font-heading text-text-primary">Recent Activities</h3>
            <span className="text-xs font-medium text-primary cursor-pointer hover:underline">
              View Audit Log
            </span>
          </div>
          <div className="flex flex-col divide-y divide-border/70">
            {RECENT_ACTIVITIES.map((act) => (
              <div key={act.title} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={act.avatar}
                    alt=""
                    className="w-9 h-9 rounded-full object-cover border border-border shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-text-primary truncate">{act.title}</div>
                    <div className="text-xs text-text-secondary truncate">{act.meta}</div>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-text-secondary shrink-0">{act.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-surface border border-border rounded-2xl p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold font-heading text-text-primary">System Health Overview</h3>
            <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
              99.98% UP
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {SYSTEM_HEALTH.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-card border border-border/70 text-xs"
              >
                <span className="text-text-primary font-medium truncate">{item.label}</span>
                <span className={`font-mono font-semibold shrink-0 ${item.color}`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
