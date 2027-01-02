import { useMemo, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';

interface CreatorRow {
  id: string;
  name: string;
  handle: string;
  category: string;
  avatar: string;
  verified: boolean;
  featured: boolean;
  performance: string;
  reach: string;
  monetization: 'Monetized' | 'Application Pending' | 'Payouts Paused';
  monetizationBg: string;
  monetizationColor: string;
  earnings: string;
  restriction: string;
  restrictionBg: string;
  restrictionColor: string;
  statusFilter: string;
  actions: { label: string; bg: string; color: string }[];
}

const PRIMARY_TABS = [
  'Creators Directory',
  'Ranking & Analytics',
  'Applications, Complaints & Support',
];

const KPI_CARDS = [
  { label: 'All Creators', value: '8,420', sub: '2,140 Verified · 180 Featured', subColor: 'text-[#166534]' },
  { label: 'Creator Applications', value: '34', sub: 'Pending partner review', subColor: 'text-[#B45309]' },
  { label: 'Creator Earnings (30d)', value: '$482,910', sub: 'Avg 6.4% engagement', subColor: 'text-[#0369A1]' },
  { label: 'Restrictions & Complaints', value: '12', sub: '5 Restricted · 7 Complaints', subColor: 'text-[#B91C1C]' },
];

const FILTER_PILLS = [
  'All Creators',
  'Verified Creators',
  'Featured Creators',
  'Creator Applications',
  'Creator Restrictions',
  'Creator Complaints',
];

const CREATORS: CreatorRow[] = [
  {
    id: '1',
    name: 'Sophia Lin',
    handle: '@sophia.kyoto',
    category: 'Design & Architecture',
    avatar: 'https://i.pravatar.cc/80?img=47',
    verified: true,
    featured: true,
    performance: '412K followers · 8.4% ER',
    reach: '2.9M monthly reach',
    monetization: 'Monetized',
    monetizationBg: 'bg-[#DCFCE7]',
    monetizationColor: 'text-[#166534]',
    earnings: '$18,420 (30d)',
    restriction: 'Healthy · 0 Complaints',
    restrictionBg: 'bg-[#DCFCE7]',
    restrictionColor: 'text-[#166534]',
    statusFilter: 'Featured Creators',
    actions: [
      { label: 'Unfeature', bg: 'bg-card border border-border', color: 'text-text-primary' },
      { label: 'Restrict', bg: 'bg-[#FEF3C7]', color: 'text-[#92400E]' },
    ],
  },
  {
    id: '2',
    name: 'Alex Morgan',
    handle: '@alex.morgan',
    category: 'Coffee & Culinary',
    avatar: 'https://i.pravatar.cc/80?img=12',
    verified: true,
    featured: false,
    performance: '128.4K followers · 6.9% ER',
    reach: '940K monthly reach',
    monetization: 'Monetized',
    monetizationBg: 'bg-[#DCFCE7]',
    monetizationColor: 'text-[#166534]',
    earnings: '$7,840 (30d)',
    restriction: '1 Open Complaint',
    restrictionBg: 'bg-[#FEF3C7]',
    restrictionColor: 'text-[#92400E]',
    statusFilter: 'Creator Complaints',
    actions: [
      { label: 'Feature', bg: 'bg-[#CCFBF1]', color: 'text-[#0F766E]' },
      { label: 'Support', bg: 'bg-card border border-border', color: 'text-text-primary' },
    ],
  },
  {
    id: '3',
    name: 'Olivia Chen',
    handle: '@olivia.chen',
    category: 'Fitness & Wellness',
    avatar: 'https://i.pravatar.cc/80?img=45',
    verified: false,
    featured: false,
    performance: '44.2K followers · 7.1% ER',
    reach: '380K monthly reach',
    monetization: 'Application Pending',
    monetizationBg: 'bg-[#FEF3C7]',
    monetizationColor: 'text-[#92400E]',
    earnings: '$0 (Eligible)',
    restriction: 'Healthy · 0 Complaints',
    restrictionBg: 'bg-[#DCFCE7]',
    restrictionColor: 'text-[#166534]',
    statusFilter: 'Creator Applications',
    actions: [
      { label: 'Approve App', bg: 'bg-[#DCFCE7]', color: 'text-[#166534]' },
      { label: 'Decline', bg: 'bg-[#FEE2E2]', color: 'text-[#B91C1C]' },
    ],
  },
  {
    id: '4',
    name: 'Daniel Smith',
    handle: '@daniel.arch',
    category: 'Photography & Film',
    avatar: 'https://i.pravatar.cc/80?img=33',
    verified: false,
    featured: false,
    performance: '19.6K followers · 3.1% ER',
    reach: '112K monthly reach',
    monetization: 'Payouts Paused',
    monetizationBg: 'bg-[#FEE2E2]',
    monetizationColor: 'text-[#B91C1C]',
    earnings: '$420 (Held)',
    restriction: 'Restricted · 3 Complaints',
    restrictionBg: 'bg-[#FEE2E2]',
    restrictionColor: 'text-[#B91C1C]',
    statusFilter: 'Creator Restrictions',
    actions: [
      { label: 'Lift Restriction', bg: 'bg-[#DCFCE7]', color: 'text-[#166534]' },
    ],
  },
];

export default function CreatorsManagement() {
  const [primaryTab, setPrimaryTab] = useState(PRIMARY_TABS[0]);
  const [activeFilter, setActiveFilter] = useState('All Creators');
  const [category, setCategory] = useState('All Creator Categories');
  const [query, setQuery] = useState('');

  const filteredCreators = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CREATORS.filter((c) => {
      const matchFilter =
        activeFilter === 'All Creators'
          ? true
          : activeFilter === 'Verified Creators'
            ? c.verified
            : c.statusFilter === activeFilter;

      const matchCat =
        category === 'All Creator Categories' || c.category === category;

      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);

      return matchFilter && matchCat && matchQuery;
    });
  }, [activeFilter, category, query]);

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
          Creators &amp; Influencers
        </h1>
        <p className="text-sm text-text-secondary mt-0.5">
          Manage creator profiles, applications, categories, performance,
          monetization, earnings, rankings, restrictions, and support.
        </p>
      </div>

      {/* Primary Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {PRIMARY_TABS.map((tab) => {
          const isActive = primaryTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setPrimaryTab(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-primary text-button-text border border-primary font-semibold'
                  : 'bg-surface border border-border text-text-primary hover:bg-card'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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

      {/* Tab 1: Creators Directory */}
      {primaryTab === 'Creators Directory' && (
      <>
      <div className="bg-surface border border-border rounded-2xl p-4 flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="flex items-center gap-2 px-3.5 h-10 flex-1 rounded-full border border-border bg-card focus-within:border-primary transition-colors">
            <FiSearch size={15} className="text-text-secondary shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search creators by name, @handle, or category..."
              className="w-full border-none outline-none bg-transparent text-xs text-text-primary placeholder:text-text-secondary/70"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 h-10 rounded-full bg-surface border border-border text-xs font-medium text-text-primary outline-none focus:border-primary cursor-pointer"
          >
            <option>All Creator Categories</option>
            <option>Design &amp; Architecture</option>
            <option>Coffee &amp; Culinary</option>
            <option>Fitness &amp; Wellness</option>
            <option>Photography &amp; Film</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_PILLS.map((pill) => {
            const isActive = activeFilter === pill;
            return (
              <button
                key={pill}
                type="button"
                onClick={() => setActiveFilter(pill)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-primary text-button-text border border-primary'
                    : 'bg-card text-text-primary border border-border/60 hover:border-border'
                }`}
              >
                {pill}
              </button>
            );
          })}
        </div>
      </div>

      {/* Creators Table */}
      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-card/50">
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Creator Profile &amp; Category
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Performance &amp; Engagement
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Monetization &amp; Earnings
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Restrictions / Complaints
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {filteredCreators.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-sm text-text-secondary">
                    No creators found matching your filter.
                  </td>
                </tr>
              ) : (
                filteredCreators.map((c) => (
                  <tr key={c.id} className="hover:bg-card/35 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={c.avatar}
                          alt={c.name}
                          className="w-10 h-10 rounded-full object-cover border border-border shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-semibold text-text-primary">
                              {c.name}
                            </span>
                            {c.verified && <MdVerified size={15} className="text-[#1D4ED8] shrink-0" />}
                            {c.featured && (
                              <span className="px-2 py-0.5 rounded-full bg-[#CCFBF1] text-[#0F766E] text-[10px] font-semibold">
                                Featured
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-text-secondary">
                            {c.handle} · {c.category}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-xs">
                      <div className="font-mono font-medium text-text-primary">{c.performance}</div>
                      <div className="text-text-secondary mt-0.5">{c.reach}</div>
                    </td>

                    <td className="py-3.5 px-4 text-xs">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${c.monetizationBg} ${c.monetizationColor}`}>
                        {c.monetization}
                      </span>
                      <div className="font-mono text-text-primary mt-1">{c.earnings}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${c.restrictionBg} ${c.restrictionColor}`}>
                        {c.restriction}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-col items-end gap-1.5">
                        {c.actions.map((a) => (
                          <button
                            key={a.label}
                            type="button"
                            className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer hover:opacity-85 whitespace-nowrap ${a.bg} ${a.color}`}
                          >
                            {a.label}
                          </button>
                        ))}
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

      {/* Tab 2: Ranking & Analytics */}
      {primaryTab === 'Ranking & Analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Creator Ranking (Top Performers)
              </h2>
              <span className="font-mono text-xs text-text-secondary">30-Day Window</span>
            </div>
            <div className="divide-y divide-border/70">
              {[
                { rank: '#1', name: 'Sophia Lin', handle: '@sophia.kyoto', reach: '2.9M reach', er: '8.4% ER', earnings: '$18,420' },
                { rank: '#2', name: 'Alex Morgan', handle: '@alex.morgan', reach: '940K reach', er: '6.9% ER', earnings: '$7,840' },
                { rank: '#3', name: 'Olivia Chen', handle: '@olivia.chen', reach: '380K reach', er: '7.1% ER', earnings: '$3,120' },
                { rank: '#4', name: 'Daniel Smith', handle: '@daniel.arch', reach: '112K reach', er: '3.1% ER', earnings: '$420' },
              ].map((r) => (
                <div key={r.rank} className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-card/35">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-full bg-card border border-border font-mono text-xs font-bold text-primary flex items-center justify-center shrink-0">
                      {r.rank}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-text-primary truncate">{r.name}</div>
                      <div className="text-xs font-mono text-text-secondary truncate">{r.handle} · {r.reach}</div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-xs font-bold text-[#166534]">{r.earnings}</div>
                    <div className="font-mono text-[11px] text-text-secondary">{r.er}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              Engagement &amp; Performance Analytics
            </h2>
            <div className="flex flex-col gap-2.5">
              {[
                { label: 'Avg Engagement Rate', value: '6.4%', color: 'text-[#166534]' },
                { label: 'Total Creator Reach (30d)', value: '48.2M', color: 'text-text-primary' },
                { label: 'Avg Reels Completion Rate', value: '71.8%', color: 'text-[#0369A1]' },
                { label: 'Subscriber Retention (D30)', value: '84.2%', color: 'text-[#166534]' },
              ].map((m) => (
                <div key={m.label} className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-card border border-border/70 text-xs">
                  <span className="text-text-secondary font-medium">{m.label}</span>
                  <span className={`font-mono font-bold ${m.color}`}>{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Applications, Complaints & Support */}
      {primaryTab === 'Applications, Complaints & Support' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Creator Applications Queue
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E] font-mono text-[11px] font-medium">
                34 Pending
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              {[
                { name: 'Olivia Chen', handle: '@olivia.chen · Fitness & Wellness', stats: '44.2K followers · 7.1% ER' },
                { name: 'Rohan Mehta', handle: '@rohan.frames · Travel & Film', stats: '62.8K followers · 5.8% ER' },
              ].map((app) => (
                <div key={app.name} className="p-3.5 rounded-xl bg-card border border-border/70 flex flex-col gap-2.5">
                  <div>
                    <div className="text-sm font-semibold text-text-primary">{app.name}</div>
                    <div className="text-xs text-text-secondary">{app.handle}</div>
                    <div className="text-[11px] font-mono text-text-primary mt-1">{app.stats}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" className="px-3.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] text-xs font-semibold border-none cursor-pointer hover:opacity-85">
                      Approve
                    </button>
                    <button type="button" className="px-3.5 py-1 rounded-full bg-[#FEE2E2] text-[#B91C1C] text-xs font-semibold border-none cursor-pointer hover:opacity-85">
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Complaints &amp; Dedicated Support
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#B91C1C] font-mono text-[11px] font-medium">
                7 Open
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              {[
                { name: 'Alex Morgan (@alex.morgan)', issue: 'Delayed payout settlement on batch #PAY-2026-11' },
                { name: 'Daniel Smith (@daniel.arch)', issue: 'Appeal against monetization restriction (3 flags)' },
              ].map((c) => (
                <div key={c.name} className="p-3.5 rounded-xl bg-card border border-border/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                  <div>
                    <div className="text-xs font-semibold text-text-primary">{c.name}</div>
                    <div className="text-xs text-text-secondary mt-0.5">{c.issue}</div>
                  </div>
                  <button type="button" className="px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-semibold text-primary hover:bg-card cursor-pointer shrink-0 w-fit">
                    Assist Creator
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
