import { useState } from 'react';
import { FiCheck } from 'react-icons/fi';
import { IoRocketOutline } from 'react-icons/io5';

const KPI_CARDS = [
  { label: 'Latest Android', value: 'v4.12.0', sub: '82% adoption · Play Store', subColor: 'text-[#166534]' },
  { label: 'Latest iOS', value: 'v4.12.1', sub: '86% adoption · App Store', subColor: 'text-[#166534]' },
  { label: 'Crash-Free Sessions', value: '99.94%', sub: '+0.06% vs v4.11.x', subColor: 'text-[#166534]' },
  { label: 'Active Beta Testers', value: '14,280', sub: 'TestFlight + Play Beta', subColor: 'text-[#0369A1]' },
  { label: 'Min Supported', value: 'v4.8.0', sub: 'Force update < 4.8.0', subColor: 'text-[#B45309]' },
];

const TABS = [
  'Versions, Update Rules & Notes',
  'Feature Rollout & Beta Testing',
  'App Crash Analytics',
];

const VERSION_ROWS = [
  {
    platform: 'Android (Google Play)',
    build: 'v4.12.0 (Build 41208)',
    rollout: '100% Production',
    min: 'v4.8.0',
    status: 'Live',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
    action: 'Manage',
  },
  {
    platform: 'iOS (App Store)',
    build: 'v4.12.1 (Build 41214)',
    rollout: '100% Phased',
    min: 'v4.8.0',
    status: 'Live',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
    action: 'Manage',
  },
  {
    platform: 'Android + iOS Beta',
    build: 'v4.13.0-rc2 (Build 41302)',
    rollout: '14,280 Testers',
    min: 'v4.12.0',
    status: 'Beta Track',
    statusBg: 'bg-[#DBEAFE]',
    statusColor: 'text-[#1D4ED8]',
    action: 'Promote',
  },
];

export default function AppReleases() {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [minAndroid, setMinAndroid] = useState('4.8.0');
  const [minIos, setMinIos] = useState('4.8.0');
  const [forceUpdate, setForceUpdate] = useState(true);
  const [optionalBanner, setOptionalBanner] = useState(true);
  const [pushNotify, setPushNotify] = useState(true);
  const [notes, setNotes] = useState(
    '• Faster 4K HDR Reels playback with adaptive bitrate streaming\n• New AI Smart Replies & voice note waveform scrubbing in Chat\n• Improved battery efficiency during Live Audio Rooms\n• Fixed rare crash when switching accounts on iOS 18.2'
  );
  const [policySaved, setPolicySaved] = useState(false);

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
          App Release &amp; Version Management
        </h1>
        <p className="text-sm text-text-secondary mt-0.5">
          Android &amp; iOS version control, minimum supported gates,
          force/optional update rules, release notes, staged rollouts, beta
          tracks, and crash analytics.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          className="px-4 py-2 rounded-full bg-surface border border-border text-xs font-medium text-text-primary hover:bg-card transition-colors cursor-pointer"
        >
          Send Update Notification
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
        >
          <IoRocketOutline size={14} />
          Publish New Release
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

      {/* Tabs + CI/CD Badge */}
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
          CI/CD · Fastlane Synced
        </span>
      </div>

      {/* Tab 1: Versions, Update Rules & Notes */}
      {activeTab === 'Versions, Update Rules & Notes' && (
      <>
      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              App Version Overview (Android &amp; iOS)
            </h2>
            <p className="text-xs text-text-secondary mt-0.5">
              Live store tracks, build numbers, rollout percentage, and minimum
              supported version.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
            Stores Synced
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-card/50">
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Platform
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Version &amp; Build
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Rollout
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Min Supported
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
              {VERSION_ROWS.map((row) => (
                <tr key={row.platform} className="hover:bg-card/35 transition-colors">
                  <td className="py-3.5 px-5 text-xs font-semibold text-text-primary whitespace-nowrap">
                    {row.platform}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs text-text-primary whitespace-nowrap">
                    {row.build}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs text-text-primary whitespace-nowrap">
                    {row.rollout}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs text-text-primary whitespace-nowrap">
                    {row.min}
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
                      {row.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Split: Force & Optional Update Settings + Release Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Update Settings */}
        <div className="lg:col-span-7 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                Force &amp; Optional Update Settings
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Minimum supported gates and update notification prompts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPolicySaved(true);
                setTimeout(() => setPolicySaved(false), 2000);
              }}
              className="px-4 py-1.5 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none shrink-0"
            >
              {policySaved ? 'Saved!' : 'Save Policy'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">
                Min Android Version
              </label>
              <input
                type="text"
                value={minAndroid}
                onChange={(e) => setMinAndroid(e.target.value)}
                className="px-3.5 py-2 rounded-full bg-card border border-border text-xs font-mono text-text-primary outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">
                Min iOS Version
              </label>
              <input
                type="text"
                value={minIos}
                onChange={(e) => setMinIos(e.target.value)}
                className="px-3.5 py-2 rounded-full bg-card border border-border text-xs font-mono text-text-primary outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {[
              { label: 'Force Update below Minimum Version (Hard Gate)', checked: forceUpdate, toggle: () => setForceUpdate((v) => !v) },
              { label: 'Optional Update Banner for v4.9.0 – v4.11.x', checked: optionalBanner, toggle: () => setOptionalBanner((v) => !v) },
              { label: 'Send Push + In-App Update Notifications', checked: pushNotify, toggle: () => setPushNotify((v) => !v) },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.toggle}
                className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border/70 flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <span className="text-xs font-medium text-text-primary">
                  {item.label}
                </span>
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                    item.checked
                      ? 'bg-primary text-button-text'
                      : 'bg-surface border border-border'
                  }`}
                >
                  {item.checked && <FiCheck size={11} />}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Release Notes */}
        <div className="lg:col-span-5 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                Release Notes (v4.12.x)
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Store changelog &amp; in-app &ldquo;What&apos;s New&rdquo; modal copy.
              </p>
            </div>
            <button
              type="button"
              className="px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card transition-colors cursor-pointer shrink-0"
            >
              Publish Notes
            </button>
          </div>

          <textarea
            rows={6}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="flex-1 w-full p-3.5 rounded-xl bg-card border border-border text-xs text-text-primary leading-relaxed outline-none focus:border-primary resize-none"
          />
        </div>
      </div>
      </>
      )}

      {/* Tab 2: Feature Rollout & Beta Testing */}
      {activeTab === 'Feature Rollout & Beta Testing' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Staged Feature Rollout
              </h2>
              <span className="font-mono text-xs text-text-secondary">4 Active Flags</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Feature</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Rollout</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {[
                    { name: '4K HDR Reels Playback', pct: '100%', status: 'Live' },
                    { name: 'AI Smart Replies (Chat)', pct: '45%', status: 'Rolling Out' },
                    { name: 'Voice Note Waveform Scrub', pct: '75%', status: 'Rolling Out' },
                    { name: 'Live Audio Room Boosts', pct: '15%', status: 'Beta Only' },
                  ].map((f) => (
                    <tr key={f.name} className="hover:bg-card/35">
                      <td className="py-3 px-5 text-xs font-semibold text-text-primary">{f.name}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-primary">{f.pct}</td>
                      <td className="py-3 px-5 text-right">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          f.status === 'Live'
                            ? 'bg-[#DCFCE7] text-[#166534]'
                            : f.status === 'Rolling Out'
                              ? 'bg-[#E0F2FE] text-[#0369A1]'
                              : 'bg-[#FEF3C7] text-[#92400E]'
                        }`}>
                          {f.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              Beta Testing Management
            </h2>
            <div className="flex flex-col gap-2.5">
              <div className="p-3.5 rounded-xl bg-card border border-border/70 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-text-primary">iOS TestFlight</div>
                  <div className="text-text-secondary mt-0.5">v4.13.0-rc2 · 6,420 testers</div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">Open</span>
              </div>
              <div className="p-3.5 rounded-xl bg-card border border-border/70 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-text-primary">Google Play Open Beta</div>
                  <div className="text-text-secondary mt-0.5">v4.13.0-rc2 · 7,860 testers</div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">Open</span>
              </div>
            </div>
            <button type="button" className="w-fit mt-1 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold border-none cursor-pointer hover:bg-primary-light">
              Invite Beta Testers
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: App Crash Analytics */}
      {activeTab === 'App Crash Analytics' && (
        <div className="bg-surface border border-border rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              App Crash Analytics
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
              99.94% Crash-Free
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-card/50">
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Crash Signature</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Platform</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Version</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Impacted Users</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Status</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {[
                  { sig: 'NSInvalidArgumentException · AccountSwitcher', plat: 'iOS', ver: 'v4.12.0', users: '142', status: 'Fixed in 4.12.1' },
                  { sig: 'OutOfMemoryError · ReelsDecoder', plat: 'Android', ver: 'v4.12.0', users: '84', status: 'Investigating' },
                  { sig: 'NullPointerException · StoryReplyBar', plat: 'Android', ver: 'v4.11.4', users: '19', status: 'Monitoring' },
                ].map((c) => (
                  <tr key={c.sig} className="hover:bg-card/35">
                    <td className="py-3.5 px-5 font-mono text-xs text-text-primary">{c.sig}</td>
                    <td className="py-3.5 px-5 text-xs text-text-secondary">{c.plat}</td>
                    <td className="py-3.5 px-5 font-mono text-xs text-text-primary">{c.ver}</td>
                    <td className="py-3.5 px-5 font-mono text-xs font-semibold text-[#B91C1C]">{c.users}</td>
                    <td className="py-3.5 px-5">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        c.status.startsWith('Fixed')
                          ? 'bg-[#DCFCE7] text-[#166534]'
                          : c.status === 'Investigating'
                            ? 'bg-[#FEF3C7] text-[#92400E]'
                            : 'bg-[#E0F2FE] text-[#0369A1]'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <button type="button" className="px-3.5 py-1 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card cursor-pointer">
                        View Trace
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
