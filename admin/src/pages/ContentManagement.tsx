import { useMemo, useState } from 'react';
import { FiAtSign, FiHash, FiMessageSquare, FiSearch, FiShare2 } from 'react-icons/fi';

interface ContentItem {
  id: string;
  code: string;
  title: string;
  sub: string;
  type: 'Image Post' | 'Reel' | 'Video' | 'Story' | 'Comment' | 'Hashtag' | 'Mention' | 'Shared';
  typeTab: string;
  author: string;
  visibility: string;
  status: 'Featured' | 'Trending' | 'Reported' | 'Pending' | 'Hidden' | 'Removed' | 'Archived' | 'Deleted';
  statusFilter: string;
  statusBg: string;
  statusColor: string;
  reachShares: string;
  tags: string;
  image?: string;
  iconType?: 'comment' | 'hash' | 'mention' | 'share';
}

const KPI_CARDS = [
  { label: 'All Posts & Images', value: '12.4M', sub: '+4.2% this week', subColor: 'text-[#166534]', valueColor: 'text-text-primary' },
  { label: 'Reels & Videos', value: '2.84M', sub: '+11.8% this week', subColor: 'text-[#166534]', valueColor: 'text-text-primary' },
  { label: 'Active Stories', value: '412.8K', sub: '24h ephemeral', subColor: 'text-text-secondary', valueColor: 'text-text-primary' },
  { label: 'Comments & Mentions', value: '38.9M', sub: '99.2% clean', subColor: 'text-[#166534]', valueColor: 'text-text-primary' },
  { label: 'Pending & Reported', value: '184', sub: 'Needs review', subColor: 'text-[#B45309]', valueColor: 'text-[#B45309]' },
];

const TYPE_TABS = [
  'All Posts',
  'All Reels',
  'All Stories',
  'All Videos',
  'All Images',
  'All Comments',
  'All Hashtags',
  'All Mentions',
  'All Shared Content',
];

const STATUS_FILTERS = [
  'All',
  'Featured Posts',
  'Trending Content',
  'Reported Content',
  'Pending Content Review',
  'Hidden Content',
  'Removed Content',
  'Archived Content',
  'Deleted Content',
];

const CONTENT_ITEMS: ContentItem[] = [
  {
    id: '1',
    code: 'CNT-9041',
    title: 'Morning light in Higashiyama',
    sub: 'Pinned · 84.2K reach',
    type: 'Image Post',
    typeTab: 'All Images',
    author: '@sophia.kyoto',
    visibility: 'Public',
    status: 'Featured',
    statusFilter: 'Featured Posts',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
    reachShares: '84.2K / 1,420',
    tags: '#kyoto #minimal #morning · @kanso',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80',
  },
  {
    id: '2',
    code: 'CNT-9042',
    title: 'Pour-over ritual at Kanso',
    sub: '142.5K reach · 4.8K shares',
    type: 'Reel',
    typeTab: 'All Reels',
    author: '@alex.morgan',
    visibility: 'Public',
    status: 'Trending',
    statusFilter: 'Trending Content',
    statusBg: 'bg-[#DBEAFE]',
    statusColor: 'text-[#1D4ED8]',
    reachShares: '142.5K / 4,820',
    tags: '#coffee #pourover #design',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
  },
  {
    id: '3',
    code: 'CNT-9043',
    title: 'Urban sprint training session',
    sub: '3 reports · Audio claim',
    type: 'Video',
    typeTab: 'All Videos',
    author: '@daniel.arch',
    visibility: 'Followers',
    status: 'Reported',
    statusFilter: 'Reported Content',
    statusBg: 'bg-[#FEF3C7]',
    statusColor: 'text-[#92400E]',
    reachShares: '19.4K / 310',
    tags: '#running #city #fitness',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=80',
  },
  {
    id: '4',
    code: 'CNT-9044',
    title: 'Minimal oak studio tour',
    sub: '24h Story · Queued',
    type: 'Story',
    typeTab: 'All Stories',
    author: '@olivia.studio',
    visibility: 'Public',
    status: 'Pending',
    statusFilter: 'Pending Content Review',
    statusBg: 'bg-[#FEF9C3]',
    statusColor: 'text-[#854D0E]',
    reachShares: '6.8K / 92',
    tags: '#interior #oak #studio',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
  },
  {
    id: '5',
    code: 'CNT-9045',
    title: 'Check out this airdrop link...',
    sub: 'Auto-hidden by ML',
    type: 'Comment',
    typeTab: 'All Comments',
    author: '@promo_bot_88',
    visibility: 'Hidden',
    status: 'Hidden',
    statusFilter: 'Hidden Content',
    statusBg: 'bg-card',
    statusColor: 'text-text-secondary',
    reachShares: '0 / 0',
    tags: '#spam #auto-flagged',
    iconType: 'comment',
  },
  {
    id: '6',
    code: 'CNT-9046',
    title: '#kansoautumn2026',
    sub: '62.1K tagged posts',
    type: 'Hashtag',
    typeTab: 'All Hashtags',
    author: '@system.tag',
    visibility: 'Removed',
    status: 'Removed',
    statusFilter: 'Removed Content',
    statusBg: 'bg-[#FEE2E2]',
    statusColor: 'text-[#B91C1C]',
    reachShares: '62.1K / —',
    tags: '#kansoautumn2026',
    iconType: 'hash',
  },
  {
    id: '7',
    code: 'CNT-9047',
    title: 'Mentioned @olivia.studio',
    sub: 'Archived thread',
    type: 'Mention',
    typeTab: 'All Mentions',
    author: '@alex.morgan',
    visibility: 'Archived',
    status: 'Archived',
    statusFilter: 'Archived Content',
    statusBg: 'bg-card',
    statusColor: 'text-text-secondary',
    reachShares: '1.2K / 14',
    tags: '@olivia.studio',
    iconType: 'mention',
  },
  {
    id: '8',
    code: 'CNT-9048',
    title: 'Repost: Kyoto Tea House Guide',
    sub: '610 shares · Soft-deleted',
    type: 'Shared',
    typeTab: 'All Shared Content',
    author: '@sophia.kyoto',
    visibility: 'Deleted',
    status: 'Deleted',
    statusFilter: 'Deleted Content',
    statusBg: 'bg-[#FEE2E2]',
    statusColor: 'text-[#B91C1C]',
    reachShares: '12.4K / 610',
    tags: '#kyoto #tea #guide',
    iconType: 'share',
  },
];

function ContentIcon({ type }: { type?: ContentItem['iconType'] }) {
  const cls = 'text-text-secondary';
  if (type === 'hash') return <FiHash size={17} className={cls} />;
  if (type === 'mention') return <FiAtSign size={17} className={cls} />;
  if (type === 'share') return <FiShare2 size={17} className={cls} />;
  return <FiMessageSquare size={17} className={cls} />;
}

export default function ContentManagement() {
  const [activeType, setActiveType] = useState('All Posts');
  const [activeStatus, setActiveStatus] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState('1');
  const [saved, setSaved] = useState(false);

  const selected =
    CONTENT_ITEMS.find((item) => item.id === selectedId) ?? CONTENT_ITEMS[0];

  const [caption, setCaption] = useState(selected.title);
  const [tags, setTags] = useState(selected.tags);
  const [visibility, setVisibility] = useState('Public (All Users)');

  const handleSelect = (item: ContentItem) => {
    setSelectedId(item.id);
    setCaption(item.title);
    setTags(item.tags);
    setVisibility(
      item.visibility === 'Public'
        ? 'Public (All Users)'
        : `${item.visibility} Only`
    );
    setSaved(false);
  };

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CONTENT_ITEMS.filter((item) => {
      const matchType =
        activeType === 'All Posts' || item.typeTab === activeType;
      const matchStatus =
        activeStatus === 'All' || item.statusFilter === activeStatus;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.tags.toLowerCase().includes(q);
      return matchType && matchStatus && matchQuery;
    });
  }, [activeType, activeStatus, query]);

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
            Content Management
          </h1>
          <p className="text-sm text-text-secondary mt-0.5">
            Manage posts, reels, stories, videos, images, comments, hashtags,
            mentions, and shared content.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3.5 h-10 w-full md:w-72 rounded-full border border-border bg-surface focus-within:border-primary transition-colors">
          <FiSearch size={15} className="text-text-secondary shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search caption, @user, #tag..."
            className="w-full border-none outline-none bg-transparent text-sm text-text-primary placeholder:text-text-secondary/70"
          />
        </div>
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
            <span className={`text-xl font-bold font-heading ${card.valueColor}`}>
              {card.value}
            </span>
            <span className={`text-[11px] font-mono font-medium ${card.subColor}`}>
              {card.sub}
            </span>
          </div>
        ))}
      </div>

      {/* Type Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {TYPE_TABS.map((tab) => {
          const isActive = activeType === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveType(tab)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-primary text-button-text border border-primary'
                  : 'bg-surface text-text-primary border border-border hover:bg-card'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Filter Status Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-text-secondary font-medium mr-1">
          Filter Status:
        </span>
        {STATUS_FILTERS.map((st) => {
          const isActive = activeStatus === st;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setActiveStatus(st)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#99F6E4] text-[#0F766E] border border-[#99F6E4]'
                  : 'bg-surface text-text-primary border border-border hover:bg-card'
              }`}
            >
              {st}
            </button>
          );
        })}
      </div>

      {/* Main Split: Content Table + Content Details Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* Table */}
        <div className="xl:col-span-8 bg-surface border border-border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-card/50">
                  <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                    Content
                  </th>
                  <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                    Type
                  </th>
                  <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                    Author
                  </th>
                  <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                    Visibility
                  </th>
                  <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {filteredItems.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 px-4 text-center text-sm text-text-secondary"
                    >
                      No content matches your filters.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => {
                    const isSelected = item.id === selected.id;
                    return (
                      <tr
                        key={item.id}
                        onClick={() => handleSelect(item)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-card/60' : 'hover:bg-card/35'
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-10 h-10 rounded-lg object-cover border border-border shrink-0"
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center shrink-0">
                                <ContentIcon type={item.iconType} />
                              </div>
                            )}
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-text-primary leading-snug">
                                {item.title}
                              </div>
                              <div className="text-xs text-text-secondary">
                                {item.sub}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-xs font-medium text-text-primary whitespace-nowrap">
                          {item.type}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-text-primary whitespace-nowrap">
                          {item.author}
                        </td>
                        <td className="py-3 px-4 text-xs text-text-secondary whitespace-nowrap">
                          {item.visibility}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${item.statusBg} ${item.statusColor}`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Inspector: Content Details */}
        <div className="xl:col-span-4 bg-surface border border-border rounded-2xl p-4 md:p-5 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-mono text-[11px] text-text-secondary">
                {selected.code}
              </div>
              <h2 className="text-base font-bold font-heading text-text-primary m-0">
                Content Details
              </h2>
            </div>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${selected.statusBg} ${selected.statusColor}`}
            >
              {selected.status}
            </span>
          </div>

          {selected.image ? (
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full h-40 rounded-xl object-cover border border-border"
            />
          ) : (
            <div className="w-full h-32 rounded-xl bg-card border border-border flex items-center justify-center">
              <ContentIcon type={selected.iconType} />
            </div>
          )}

          <div className="flex items-center justify-between text-xs pb-3 border-b border-border/70">
            <div>
              <div className="text-text-secondary">Author</div>
              <div className="font-mono font-semibold text-text-primary mt-0.5">
                {selected.author}
              </div>
            </div>
            <div className="text-right">
              <div className="text-text-secondary">Reach / Shares</div>
              <div className="font-mono font-semibold text-text-primary mt-0.5">
                {selected.reachShares}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold font-heading text-text-primary uppercase tracking-wider m-0">
              Edit Content Metadata
            </h3>

            <div className="flex flex-col gap-1">
              <label className="text-xs text-text-secondary font-medium">
                Caption / Title
              </label>
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="px-3 py-2 rounded-lg bg-card border border-border text-xs text-text-primary outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs text-text-secondary font-medium">
                Hashtags &amp; Mentions
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="px-3 py-2 rounded-lg bg-card border border-border text-xs font-mono text-text-primary outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs text-text-secondary font-medium">
                Content Visibility Control
              </label>
              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value)}
                className="px-3 py-2 rounded-lg bg-card border border-border text-xs text-text-primary outline-none focus:border-primary"
              >
                <option>Public (All Users)</option>
                <option>Followers Only</option>
                <option>Hidden Only</option>
                <option>Archived Only</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setSaved(true);
                setTimeout(() => setSaved(false), 2000);
              }}
              className="w-full py-2.5 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
            >
              {saved ? 'Metadata Saved!' : 'Save Metadata'}
            </button>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                className="py-2 rounded-full bg-card border border-border text-xs font-semibold text-text-primary hover:bg-border/30 transition-colors cursor-pointer"
              >
                Unpin Content
              </button>
              <button
                type="button"
                className="py-2 rounded-full bg-[#DCFCE7] border border-transparent text-xs font-semibold text-[#166534] hover:opacity-85 transition-opacity cursor-pointer"
              >
                Restore Content
              </button>
            </div>

            <button
              type="button"
              className="w-full py-2 rounded-full bg-[#FEE2E2] border border-transparent text-xs font-semibold text-[#B91C1C] hover:opacity-85 transition-opacity cursor-pointer"
            >
              Remove Content
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
