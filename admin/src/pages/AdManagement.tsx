import { useMemo, useState } from 'react';
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { FiCheck, FiPlus, FiSearch, FiSlash } from 'react-icons/fi';
import { HiOutlineBuildingStorefront } from 'react-icons/hi2';

interface AdRow {
  id: string;
  title: string;
  advertiser: string;
  format: 'Sponsored Post' | 'Sponsored Reel';
  placement: string;
  category: string;
  budget: string;
  ctr: string;
  status: 'Pending' | 'Active' | 'Rejected';
  statusBg: string;
  statusColor: string;
  thumb?: string;
}

const KPI_CARDS = [
  { label: 'Ad Revenue (30d)', value: '$184,920', sub: '+21.4% vs last mo', subColor: 'text-[#166534]' },
  { label: 'Active Campaigns', value: '342', sub: '218 Posts · 124 Reels', subColor: 'text-text-secondary' },
  { label: 'Pending Ad Approvals', value: '19', sub: 'Avg review: 2h 15m', subColor: 'text-[#B45309]' },
  { label: 'Impressions & CTR', value: '14.8M', sub: '3.24% avg CTR', subColor: 'text-[#0369A1]' },
  { label: 'Verified Advertisers', value: '128', sub: '7 pending registration', subColor: 'text-[#166534]' },
];

const PRIMARY_TABS = [
  'Campaigns & Approvals',
  'Advertisers & Payments',
  'Placements, Categories & Targeting',
  'Budgets, Analytics & Revenue',
];

const AD_FILTERS = [
  'All Ads',
  'Pending Approval',
  'Sponsored Posts',
  'Sponsored Reels',
  'Active',
  'Rejected',
];

const ADS: AdRow[] = [
  {
    id: 'AD-9041',
    title: 'Kyoto Autumn Lookbook',
    advertiser: 'Studio Kyoto',
    format: 'Sponsored Post',
    placement: 'Home Feed',
    category: 'Travel & Lifestyle',
    budget: '$4,500 / $0',
    ctr: '—',
    status: 'Pending',
    statusBg: 'bg-[#FEF3C7]',
    statusColor: 'text-[#92400E]',
    thumb: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=120&q=80',
  },
  {
    id: 'AD-8994',
    title: 'Single Origin Roast Launch',
    advertiser: 'Kissa Roasters',
    format: 'Sponsored Reel',
    placement: 'Reels Feed',
    category: 'Food & Beverage',
    budget: '$8,000 / $5,240',
    ctr: '3.8% · 1.4M',
    status: 'Active',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
    thumb: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=120&q=80',
  },
  {
    id: 'AD-8972',
    title: 'Nordic Living Collection',
    advertiser: 'Atelier Nord',
    format: 'Sponsored Post',
    placement: 'Explore & Feed',
    category: 'Home & Design',
    budget: '$12,000 / $9,180',
    ctr: '2.9% · 2.1M',
    status: 'Active',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
    thumb: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=120&q=80',
  },
  {
    id: 'AD-9045',
    title: 'Urban Stride Marathon Gear',
    advertiser: 'Stride Athletics',
    format: 'Sponsored Reel',
    placement: 'Reels & Stories',
    category: 'Fitness & Wellness',
    budget: '$6,200 / $0',
    ctr: '—',
    status: 'Pending',
    statusBg: 'bg-[#FEF3C7]',
    statusColor: 'text-[#92400E]',
    thumb: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=120&q=80',
  },
  {
    id: 'AD-9012',
    title: 'Instant Yield Wallet Promo',
    advertiser: 'Apex Digital',
    format: 'Sponsored Post',
    placement: 'Home Feed',
    category: 'Restricted Finance',
    budget: '$3,000 / $0',
    ctr: '—',
    status: 'Rejected',
    statusBg: 'bg-[#FEE2E2]',
    statusColor: 'text-[#B91C1C]',
  },
];

const ADVERTISERS = [
  { name: 'Studio Kyoto', contact: 'ads@studiokyoto.jp', spend: '$42,800', kyc: 'Verified', status: 'Active' },
  { name: 'Kissa Roasters', contact: 'growth@kissaroasters.com', spend: '$28,450', kyc: 'Verified', status: 'Active' },
  { name: 'Atelier Nord', contact: 'billing@ateliernord.dk', spend: '$61,200', kyc: 'Verified', status: 'Active' },
  { name: 'Stride Athletics', contact: 'media@stride.co', spend: '$19,600', kyc: 'Pending KYC', status: 'Review' },
  { name: 'Apex Digital', contact: 'ops@apexdigital.io', spend: '$0', kyc: 'Rejected', status: 'Blocked' },
];

const INVOICES = [
  { id: 'INV-4412', advertiser: 'Atelier Nord', amount: '$12,000', method: 'Stripe (ACH)', date: 'Dec 22, 2026', status: 'Paid' },
  { id: 'INV-4409', advertiser: 'Kissa Roasters', amount: '$8,000', method: 'Visa •••• 4242', date: 'Dec 18, 2026', status: 'Paid' },
  { id: 'INV-4402', advertiser: 'Studio Kyoto', amount: '$4,500', method: 'Stripe (Card)', date: 'Dec 14, 2026', status: 'Pending' },
];

const REVENUE_BREAKDOWN = [
  { month: 'Dec 2026', posts: '$98,420', reels: '$64,200', stories: '$22,300', total: '$184,920' },
  { month: 'Nov 2026', posts: '$84,100', reels: '$51,900', stories: '$16,380', total: '$152,380' },
  { month: 'Oct 2026', posts: '$76,800', reels: '$44,200', stories: '$14,120', total: '$135,120' },
];

export default function AdManagement() {
  const [primaryTab, setPrimaryTab] = useState(PRIMARY_TABS[0]);
  const [adFilter, setAdFilter] = useState('All Ads');
  const [query, setQuery] = useState('');
  const [placements, setPlacements] = useState([
    { id: 'feed', name: 'Home Feed (Sponsored Posts)', cpm: '$6.50', enabled: true },
    { id: 'reels', name: 'Reels Feed (Vertical Video)', cpm: '$8.20', enabled: true },
    { id: 'stories', name: '24h Stories (Full-Screen)', cpm: '$5.40', enabled: true },
    { id: 'explore', name: 'Explore Grid Placement', cpm: '$4.80', enabled: false },
  ]);
  const [guardrails, setGuardrails] = useState([
    { id: 'minor', label: 'Block behavioral ad targeting for users under 18', checked: true },
    { id: 'eu', label: 'Require explicit GDPR opt-in for EU/UK personalized ads', checked: true },
    { id: 'sensitive', label: 'Exclude sensitive content & flagged threads automatically', checked: true },
  ]);

  const formatChartOptions: ApexOptions = {
    chart: { type: 'bar', toolbar: { show: false }, fontFamily: 'JetBrains Mono, monospace' },
    colors: ['#A6331B', '#0F5C54', '#1F618D'],
    plotOptions: { bar: { distributed: true, borderRadius: 6, columnWidth: '52%' } },
    dataLabels: { enabled: false },
    legend: { show: false },
    grid: { borderColor: '#E0BFB9', strokeDashArray: 3, xaxis: { lines: { show: false } } },
    xaxis: {
      categories: ['Sponsored Posts', 'Sponsored Reels', '24h Stories'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: '#58413C', fontSize: '11px' } },
    },
    yaxis: { show: false },
  };

  const filteredAds = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ADS.filter((ad) => {
      const matchFilter =
        adFilter === 'All Ads'
          ? true
          : adFilter === 'Pending Approval'
            ? ad.status === 'Pending'
            : adFilter === 'Sponsored Posts'
              ? ad.format === 'Sponsored Post'
              : adFilter === 'Sponsored Reels'
                ? ad.format === 'Sponsored Reel'
                : adFilter === 'Active'
                  ? ad.status === 'Active'
                  : ad.status === 'Rejected';

      const matchQuery =
        !q ||
        ad.title.toLowerCase().includes(q) ||
        ad.advertiser.toLowerCase().includes(q) ||
        ad.id.toLowerCase().includes(q);

      return matchFilter && matchQuery;
    });
  }, [adFilter, query]);

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
          Advertisement Management
        </h1>
        <p className="text-sm text-text-secondary mt-0.5">
          Manage advertisers, sponsored posts &amp; reels, ad approvals,
          placements, targeting rules, budgets, and ad revenue.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-border text-xs font-medium text-text-primary hover:bg-card transition-colors cursor-pointer"
        >
          <HiOutlineBuildingStorefront size={14} />
          Register Advertiser
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
        >
          <FiPlus size={14} />
          Create Advertisement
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

      {/* Primary Tabs + Policy Badge */}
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
          Ad Policy v3.2 Active
        </span>
      </div>

      {/* Tab 1: Campaigns & Approvals */}
      {primaryTab === 'Campaigns & Approvals' && (
      <>
      {/* Filter Pills + Search */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {AD_FILTERS.map((f) => {
            const isActive = adFilter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setAdFilter(f)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-card border border-border text-primary font-semibold'
                    : 'bg-transparent border border-transparent text-text-secondary hover:bg-surface hover:border-border'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 px-3.5 h-9 w-full md:w-64 rounded-full border border-border bg-surface focus-within:border-primary transition-colors">
          <FiSearch size={14} className="text-text-secondary shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search campaign, advertiser, ID..."
            className="w-full border-none outline-none bg-transparent text-xs text-text-primary placeholder:text-text-secondary/70"
          />
        </div>
      </div>

      {/* Campaigns Table */}
      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-card/50">
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Creative &amp; Campaign
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Advertiser
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Format &amp; Placement
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Category
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Budget / Spent
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  CTR / Impr.
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Status
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {filteredAds.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="py-10 px-4 text-center text-sm text-text-secondary"
                  >
                    No campaigns match your filters.
                  </td>
                </tr>
              ) : (
                filteredAds.map((ad) => (
                  <tr key={ad.id} className="hover:bg-card/35 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        {ad.thumb ? (
                          <img
                            src={ad.thumb}
                            alt={ad.title}
                            className="w-10 h-10 rounded-lg object-cover border border-border shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center shrink-0">
                            <FiSlash size={16} className="text-text-secondary" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-text-primary leading-snug">
                            {ad.title}
                          </div>
                          <div className="text-[11px] font-mono text-text-secondary">
                            {ad.id}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-xs text-text-primary whitespace-nowrap">
                      {ad.advertiser}
                    </td>

                    <td className="py-3 px-4 text-xs">
                      <div className="font-semibold text-text-primary">{ad.format}</div>
                      <div className="text-text-secondary">{ad.placement}</div>
                    </td>

                    <td className="py-3 px-4 text-xs text-text-secondary">
                      {ad.category}
                    </td>

                    <td className="py-3 px-4 font-mono text-xs text-text-primary whitespace-nowrap">
                      {ad.budget}
                    </td>

                    <td className="py-3 px-4 font-mono text-xs text-text-primary whitespace-nowrap">
                      {ad.ctr}
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${ad.statusBg} ${ad.statusColor}`}
                      >
                        {ad.status}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1.5 whitespace-nowrap">
                        {ad.status === 'Pending' && (
                          <>
                            <button
                              type="button"
                              className="px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] text-[11px] font-semibold border-none cursor-pointer hover:opacity-85"
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              className="px-2.5 py-1 rounded-full bg-[#FEE2E2] text-[#B91C1C] text-[11px] font-semibold border-none cursor-pointer hover:opacity-85"
                            >
                              Reject
                            </button>
                            <button
                              type="button"
                              className="px-2.5 py-1 rounded-full bg-surface border border-border text-[11px] font-semibold text-text-primary cursor-pointer hover:bg-card"
                            >
                              Edit
                            </button>
                          </>
                        )}
                        {ad.status === 'Active' && (
                          <>
                            <button
                              type="button"
                              className="px-2.5 py-1 rounded-full bg-surface border border-border text-[11px] font-semibold text-text-primary cursor-pointer hover:bg-card"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="px-2.5 py-1 rounded-full bg-surface border border-border text-[11px] font-semibold text-text-primary cursor-pointer hover:bg-card"
                            >
                              Pause
                            </button>
                          </>
                        )}
                        {ad.status === 'Rejected' && (
                          <button
                            type="button"
                            className="px-3 py-1 rounded-full bg-surface border border-border text-[11px] font-semibold text-text-primary cursor-pointer hover:bg-card"
                          >
                            View Reason
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      </>
      )}

      {/* Tab 2: Advertisers & Payments */}
      {primaryTab === 'Advertisers & Payments' && (
        <div className="flex flex-col gap-4">
          <div className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Advertiser Directory &amp; KYC Queue
              </h2>
              <span className="font-mono text-xs text-text-secondary">
                128 Verified · 7 Pending
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Advertiser</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Billing Contact</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Lifetime Spend</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">KYC Status</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {ADVERTISERS.map((adv) => (
                    <tr key={adv.name} className="hover:bg-card/35 transition-colors">
                      <td className="py-3 px-5 text-xs font-semibold text-text-primary">{adv.name}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-secondary">{adv.contact}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-primary">{adv.spend}</td>
                      <td className="py-3 px-5">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          adv.kyc === 'Verified'
                            ? 'bg-[#DCFCE7] text-[#166534]'
                            : adv.kyc === 'Pending KYC'
                              ? 'bg-[#FEF3C7] text-[#92400E]'
                              : 'bg-[#FEE2E2] text-[#B91C1C]'
                        }`}>
                          {adv.kyc}
                        </span>
                      </td>
                      <td className="py-3 px-5 text-right">
                        <button type="button" className="px-3 py-1 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card cursor-pointer">
                          {adv.kyc === 'Pending KYC' ? 'Review KYC' : 'Details'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Recent Invoices &amp; Ad Payments
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Invoice ID</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Advertiser</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Amount</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Method</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Date</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {INVOICES.map((inv) => (
                    <tr key={inv.id} className="hover:bg-card/35 transition-colors">
                      <td className="py-3 px-5 font-mono text-xs font-medium text-text-primary">{inv.id}</td>
                      <td className="py-3 px-5 text-xs text-text-primary">{inv.advertiser}</td>
                      <td className="py-3 px-5 font-mono text-xs font-semibold text-text-primary">{inv.amount}</td>
                      <td className="py-3 px-5 text-xs text-text-secondary">{inv.method}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-secondary">{inv.date}</td>
                      <td className="py-3 px-5">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${inv.status === 'Paid' ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#FEF3C7] text-[#92400E]'}`}>
                          {inv.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Placements, Categories & Targeting */}
      {primaryTab === 'Placements, Categories & Targeting' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              Ad Placements &amp; Floor CPM
            </h2>
            <div className="flex flex-col gap-2.5">
              {placements.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-card border border-border/70">
                  <div>
                    <div className="text-xs font-semibold text-text-primary">{p.name}</div>
                    <div className="text-[11px] font-mono text-text-secondary mt-0.5">Floor CPM: {p.cpm}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setPlacements((prev) =>
                        prev.map((item) => (item.id === p.id ? { ...item, enabled: !item.enabled } : item))
                      )
                    }
                    className={`relative w-10 h-5 rounded-full border-none cursor-pointer transition-colors shrink-0 ${
                      p.enabled ? 'bg-primary' : 'bg-border'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-4 h-4 rounded-full bg-surface transition-transform ${
                        p.enabled ? 'left-[22px]' : 'left-0.5'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Allowed &amp; Blocked Categories
              </h2>
              <div className="flex flex-wrap gap-2">
                {['Travel & Lifestyle', 'Food & Beverage', 'Home & Design', 'Fitness & Wellness'].map((c) => (
                  <span key={c} className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#166534] text-xs font-medium">{c}</span>
                ))}
                {['Restricted Finance', 'Gambling', 'Tobacco', 'Adult Content'].map((c) => (
                  <span key={c} className="px-3 py-1 rounded-full bg-[#FEE2E2] text-[#B91C1C] text-xs font-medium">{c}</span>
                ))}
              </div>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-2.5">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Privacy Targeting Guardrails
              </h2>
              {guardrails.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() =>
                    setGuardrails((prev) =>
                      prev.map((item) => (item.id === g.id ? { ...item, checked: !item.checked } : item))
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border/70 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <span className="text-xs font-medium text-text-primary">{g.label}</span>
                  <span className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${g.checked ? 'bg-primary text-button-text' : 'bg-surface border border-border'}`}>
                    {g.checked && <FiCheck size={11} />}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Budgets, Analytics & Revenue */}
      {primaryTab === 'Budgets, Analytics & Revenue' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Global Budget Caps
              </h2>
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-text-secondary font-medium">Daily Platform Ad Cap ($)</label>
                  <input type="text" defaultValue="15,000" className="px-3.5 py-2 rounded-full bg-card border border-border text-xs font-mono text-text-primary outline-none focus:border-primary" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-text-secondary font-medium">Monthly Revenue Target ($)</label>
                  <input type="text" defaultValue="250,000" className="px-3.5 py-2 rounded-full bg-card border border-border text-xs font-mono text-text-primary outline-none focus:border-primary" />
                </div>
                <button type="button" className="mt-1 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light cursor-pointer border-none w-fit">
                  Save Budget Caps
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface border border-border rounded-2xl p-5">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                  30-Day Format Revenue ($K)
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
                  +21.4% MoM
                </span>
              </div>
              <Chart
                options={formatChartOptions}
                series={[{ name: 'Revenue ($K)', data: [98.4, 64.2, 22.3] }]}
                type="bar"
                height={180}
              />
            </div>
          </div>

          <div className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Monthly Revenue Breakdown
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Month</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Sponsored Posts</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Sponsored Reels</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">24h Stories</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {REVENUE_BREAKDOWN.map((r) => (
                    <tr key={r.month} className="hover:bg-card/35 transition-colors">
                      <td className="py-3 px-5 font-mono text-xs font-medium text-text-primary">{r.month}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-primary">{r.posts}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-primary">{r.reels}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-primary">{r.stories}</td>
                      <td className="py-3 px-5 font-mono text-xs font-bold text-[#166534] text-right">{r.total}</td>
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
