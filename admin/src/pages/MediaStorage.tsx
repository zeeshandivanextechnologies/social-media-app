import { useMemo, useState } from 'react';
import { FiRefreshCw, FiTrash2 } from 'react-icons/fi';
import { MdGraphicEq } from 'react-icons/md';

interface AssetRow {
  id: string;
  filename: string;
  s3Key: string;
  category: 'Uploaded Image' | 'Reel Media' | 'Story Media' | 'Profile Picture' | 'Uploaded Audio' | 'Uploaded Video';
  categoryFilter: string;
  categoryBg: string;
  categoryColor: string;
  owner: string;
  formatSize: string;
  cdnStatus: string;
  cdnBg: string;
  cdnColor: string;
  action: string;
  thumb?: string;
  isAudio?: boolean;
}

const KPI_CARDS = [
  { label: 'Total Storage Used', value: '142.4 TB', sub: '71.2% of 200 TB quota', subColor: 'text-[#0369A1]', valueColor: 'text-text-primary' },
  { label: 'CDN Cache Hit Rate', value: '97.4%', sub: '42 edge PoPs active', subColor: 'text-[#166534]', valueColor: 'text-text-primary' },
  { label: 'Media Objects', value: '84.6M', sub: 'Images, Reels, Stories, Audio', subColor: 'text-text-secondary', valueColor: 'text-text-primary' },
  { label: 'Duplicate Media', value: '4.8 TB', sub: '112K hash matches', subColor: 'text-[#B45309]', valueColor: 'text-text-primary' },
  { label: 'Orphaned Files', value: '1.9 TB', sub: 'Unlinked > 7 days', subColor: 'text-text-secondary', valueColor: 'text-[#B91C1C]' },
];

const PRIMARY_TABS = [
  'Media Library & Assets',
  'Storage, Cloud, CDN & Compression',
  'Duplicates, Cleanup & Retention',
];

const CATEGORY_FILTERS = [
  'Media Library (All)',
  'Uploaded Images',
  'Uploaded Videos',
  'Uploaded Audio',
  'Profile Pictures',
  'Story Media',
  'Reel Media',
];

const ASSETS: AssetRow[] = [
  {
    id: '1',
    filename: 'kyoto_morning_4k.webp',
    s3Key: 's3://kanso-posts/2026/12/8821',
    category: 'Uploaded Image',
    categoryFilter: 'Uploaded Images',
    categoryBg: 'bg-[#DBEAFE]',
    categoryColor: 'text-[#1D4ED8]',
    owner: '@arjun_frames',
    formatSize: 'WEBP · 1.8 MB',
    cdnStatus: 'Cached',
    cdnBg: 'bg-[#DCFCE7]',
    cdnColor: 'text-[#166534]',
    action: 'Regen Thumb',
    thumb: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=120&q=80',
  },
  {
    id: '2',
    filename: 'morning_trail_hdr.mp4',
    s3Key: 's3://kanso-reels/2026/12/4410',
    category: 'Reel Media',
    categoryFilter: 'Reel Media',
    categoryBg: 'bg-[#FEF3C7]',
    categoryColor: 'text-[#92400E]',
    owner: '@daniel_runs',
    formatSize: 'H.265 · 38.4 MB',
    cdnStatus: 'HLS Ready',
    cdnBg: 'bg-[#DCFCE7]',
    cdnColor: 'text-[#166534]',
    action: 'Inspect HLS',
    thumb: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=120&q=80',
  },
  {
    id: '3',
    filename: 'pour_over_story_24h.jpg',
    s3Key: 's3://kanso-stories/ttl-24h/9012',
    category: 'Story Media',
    categoryFilter: 'Story Media',
    categoryBg: 'bg-[#E0F2FE]',
    categoryColor: 'text-[#0369A1]',
    owner: '@sophia_roast',
    formatSize: 'AVIF · 640 KB',
    cdnStatus: 'TTL 14h',
    cdnBg: 'bg-[#FEF3C7]',
    cdnColor: 'text-[#92400E]',
    action: 'Archive',
    thumb: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=120&q=80',
  },
  {
    id: '4',
    filename: 'avatar_alex_512.webp',
    s3Key: 's3://kanso-avatars/u_9941',
    category: 'Profile Picture',
    categoryFilter: 'Profile Pictures',
    categoryBg: 'bg-[#DCFCE7]',
    categoryColor: 'text-[#166534]',
    owner: '@alex_chen',
    formatSize: 'WEBP · 92 KB',
    cdnStatus: 'Cached',
    cdnBg: 'bg-[#DCFCE7]',
    cdnColor: 'text-[#166534]',
    action: 'Purge',
    thumb: 'https://i.pravatar.cc/80?img=12',
  },
  {
    id: '5',
    filename: 'lofi_kyoto_rain_stem.aac',
    s3Key: 's3://kanso-audio/licensed/3301',
    category: 'Uploaded Audio',
    categoryFilter: 'Uploaded Audio',
    categoryBg: 'bg-[#E0F2FE]',
    categoryColor: 'text-[#0369A1]',
    owner: '@kanso_sounds',
    formatSize: 'AAC · 3.4 MB',
    cdnStatus: 'Verified',
    cdnBg: 'bg-[#DCFCE7]',
    cdnColor: 'text-[#166534]',
    action: 'Verify',
    isAudio: true,
  },
  {
    id: '6',
    filename: 'studio_tour_1080p.mp4',
    s3Key: 's3://kanso-videos/2026/12/7109',
    category: 'Uploaded Video',
    categoryFilter: 'Uploaded Videos',
    categoryBg: 'bg-[#FEF3C7]',
    categoryColor: 'text-[#92400E]',
    owner: '@maya_design',
    formatSize: 'MP4 · 64.2 MB',
    cdnStatus: 'Transcoded',
    cdnBg: 'bg-[#DCFCE7]',
    cdnColor: 'text-[#166534]',
    action: 'Re-encode',
    thumb: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=120&q=80',
  },
];

export default function MediaStorage() {
  const [primaryTab, setPrimaryTab] = useState(PRIMARY_TABS[0]);
  const [categoryFilter, setCategoryFilter] = useState('Media Library (All)');

  const filteredAssets = useMemo(() => {
    return ASSETS.filter(
      (a) =>
        categoryFilter === 'Media Library (All)' ||
        a.categoryFilter === categoryFilter
    );
  }, [categoryFilter]);

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
          Media &amp; Storage Management
        </h1>
        <p className="text-sm text-text-secondary mt-0.5">
          Manage uploaded media libraries, cloud S3 buckets, CDN edge caching,
          compression, thumbnails, deduplication, and retention.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-border text-xs font-medium text-text-primary hover:bg-card transition-colors cursor-pointer"
        >
          <FiRefreshCw size={13} />
          Purge CDN Cache
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
        >
          <FiTrash2 size={13} />
          Run Orphan Cleanup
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
            <span className={`text-xl font-bold font-heading ${card.valueColor}`}>
              {card.value}
            </span>
            <span className={`text-[11px] font-mono font-medium ${card.subColor}`}>
              {card.sub}
            </span>
          </div>
        ))}
      </div>

      {/* Primary Tabs + Region Badge */}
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
          S3 · us-west-2 + ap-south-1
        </span>
      </div>

      {/* Tab 1: Media Library & Assets */}
      {primaryTab === 'Media Library & Assets' && (
      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORY_FILTERS.map((cf) => {
              const isActive = categoryFilter === cf;
              return (
                <button
                  key={cf}
                  type="button"
                  onClick={() => setCategoryFilter(cf)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-card border border-border text-primary font-semibold'
                      : 'bg-transparent border border-transparent text-text-secondary hover:bg-card/50'
                  }`}
                >
                  {cf}
                </button>
              );
            })}
          </div>
          <span className="text-[11px] text-text-secondary">
            Showing latest indexed objects
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-card/50">
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Asset Preview &amp; Key
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Category
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Owner
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Format &amp; Size
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  CDN Status
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {filteredAssets.map((asset) => (
                <tr
                  key={asset.id}
                  className="hover:bg-card/35 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      {asset.isAudio ? (
                        <div className="w-10 h-10 rounded-full bg-[#FEE2E2]/60 border border-border flex items-center justify-center shrink-0">
                          <MdGraphicEq size={18} className="text-primary" />
                        </div>
                      ) : (
                        <img
                          src={asset.thumb}
                          alt={asset.filename}
                          className="w-10 h-10 rounded-full object-cover border border-border shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-text-primary">
                          {asset.filename}
                        </div>
                        <div className="text-xs font-mono text-text-secondary">
                          {asset.s3Key}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${asset.categoryBg} ${asset.categoryColor}`}
                    >
                      {asset.category}
                    </span>
                  </td>

                  <td className="py-3 px-4 font-mono text-xs text-text-primary whitespace-nowrap">
                    {asset.owner}
                  </td>

                  <td className="py-3 px-4 font-mono text-xs text-text-primary whitespace-nowrap">
                    {asset.formatSize}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${asset.cdnBg} ${asset.cdnColor}`}
                    >
                      {asset.cdnStatus}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      className="px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card transition-colors cursor-pointer"
                    >
                      {asset.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      )}

      {/* Tab 2: Storage, Cloud, CDN & Compression */}
      {primaryTab === 'Storage, Cloud, CDN & Compression' && (
        <div className="flex flex-col gap-4">
          <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              Bucket Storage Breakdown (5 Buckets)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                { name: 'kanso-posts', used: '54.2 TB', pct: 72, color: '#A6331B' },
                { name: 'kanso-reels', used: '48.6 TB', pct: 68, color: '#0F5C54' },
                { name: 'kanso-stories', used: '18.4 TB', pct: 46, color: '#1F618D' },
                { name: 'kanso-avatars', used: '9.8 TB', pct: 32, color: '#9A5B13' },
                { name: 'kanso-audio', used: '11.4 TB', pct: 38, color: '#4A7D77' },
              ].map((b) => (
                <div key={b.name} className="bg-card border border-border/70 rounded-xl p-3.5 flex flex-col gap-2">
                  <div className="font-mono text-xs font-semibold text-text-primary">{b.name}</div>
                  <div className="text-lg font-bold font-heading text-text-primary">{b.used}</div>
                  <div className="w-full h-2 rounded-full bg-surface overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${b.pct}%`, backgroundColor: b.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-2.5 text-xs">
              <h3 className="text-sm font-bold font-heading text-text-primary m-0 mb-1">Cloud Storage Configuration</h3>
              <div className="flex justify-between py-2 border-b border-border/60"><span className="text-text-secondary">Provider</span><span className="font-mono font-semibold text-text-primary">AWS S3 (Multi-Region)</span></div>
              <div className="flex justify-between py-2 border-b border-border/60"><span className="text-text-secondary">Primary Region</span><span className="font-mono text-text-primary">us-west-2</span></div>
              <div className="flex justify-between py-2"><span className="text-text-secondary">Replication</span><span className="font-mono text-[#166534] font-semibold">Active → ap-south-1</span></div>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-2.5 text-xs">
              <h3 className="text-sm font-bold font-heading text-text-primary m-0 mb-1">CDN Configuration</h3>
              <div className="flex justify-between py-2 border-b border-border/60"><span className="text-text-secondary">Edge Network</span><span className="font-mono font-semibold text-text-primary">CloudFront · 42 PoPs</span></div>
              <div className="flex justify-between py-2 border-b border-border/60"><span className="text-text-secondary">Default TTL</span><span className="font-mono text-text-primary">86,400s (24h)</span></div>
              <div className="flex justify-between py-2"><span className="text-text-secondary">Cache Hit Ratio</span><span className="font-mono text-[#166534] font-semibold">97.4%</span></div>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-2.5 text-xs">
              <h3 className="text-sm font-bold font-heading text-text-primary m-0 mb-1">Media Compression Settings</h3>
              <div className="flex justify-between py-2 border-b border-border/60"><span className="text-text-secondary">Image Format</span><span className="font-mono font-semibold text-text-primary">WEBP / AVIF (q=82)</span></div>
              <div className="flex justify-between py-2 border-b border-border/60"><span className="text-text-secondary">Video Codec</span><span className="font-mono text-text-primary">H.265 / HLS Adaptive</span></div>
              <div className="flex justify-between py-2"><span className="text-text-secondary">Audio Bitrate</span><span className="font-mono text-text-primary">AAC 128 kbps</span></div>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-2.5 text-xs">
              <h3 className="text-sm font-bold font-heading text-text-primary m-0 mb-1">Thumbnail Management</h3>
              <div className="flex justify-between py-2 border-b border-border/60"><span className="text-text-secondary">Sizes Generated</span><span className="font-mono text-text-primary">150px, 480px, 1080px</span></div>
              <div className="flex justify-between py-2 border-b border-border/60"><span className="text-text-secondary">Auto-Regen Queue</span><span className="font-mono text-[#0369A1] font-semibold">Idle (0 jobs)</span></div>
              <div className="pt-2">
                <button type="button" className="px-4 py-1.5 rounded-full bg-primary text-button-text text-xs font-semibold border-none cursor-pointer hover:bg-primary-light">
                  Rebuild Missing Thumbnails
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Duplicates, Cleanup & Retention */}
      {primaryTab === 'Duplicates, Cleanup & Retention' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold font-heading text-text-primary m-0">Duplicate Media Detection</h3>
                <p className="text-xs text-text-secondary mt-1">
                  112,480 SHA-256 hash matches detected across buckets, consuming <strong className="text-text-primary">4.8 TB</strong>.
                </p>
              </div>
              <button type="button" className="w-fit px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold border-none cursor-pointer hover:bg-primary-light">
                Merge &amp; Deduplicate
              </button>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold font-heading text-text-primary m-0">Orphan Media Cleanup</h3>
                <p className="text-xs text-text-secondary mt-1">
                  Unlinked objects older than 7 days ready to purge, reclaiming <strong className="text-[#B91C1C]">1.9 TB</strong>.
                </p>
              </div>
              <button type="button" className="w-fit px-4 py-2 rounded-full bg-[#FEE2E2] text-[#B91C1C] text-xs font-semibold border-none cursor-pointer hover:opacity-85">
                Sweep Orphaned Media
              </button>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">Media Retention Policies</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Media Type</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Retention Window</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Storage Tier</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {[
                    { type: '24h Stories', window: '24 Hours (TTL)', tier: 'Hot Edge', status: 'Active' },
                    { type: 'Deleted Posts / Reels', window: '30 Days Grace', tier: 'Standard IA', status: 'Active' },
                    { type: 'Orphaned Uploads', window: '7 Days', tier: 'Auto-Purge', status: 'Active' },
                    { type: 'Moderation Evidence', window: '5 Years', tier: 'Glacier Vault', status: 'Locked' },
                  ].map((r) => (
                    <tr key={r.type} className="hover:bg-card/35">
                      <td className="py-3 px-5 text-xs font-semibold text-text-primary">{r.type}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-primary">{r.window}</td>
                      <td className="py-3 px-5 text-xs text-text-secondary">{r.tier}</td>
                      <td className="py-3 px-5 text-right">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${r.status === 'Locked' ? 'bg-[#E0F2FE] text-[#0369A1]' : 'bg-[#DCFCE7] text-[#166534]'}`}>
                          {r.status}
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
    </div>
  );
}
