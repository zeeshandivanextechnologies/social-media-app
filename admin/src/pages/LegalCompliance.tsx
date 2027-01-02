import { useState } from 'react';
import { FiCheck, FiUpload } from 'react-icons/fi';

const KPI_CARDS = [
  { label: 'GDPR / CCPA SLA', value: '99.4%', sub: 'Avg fulfillment: 18h', subColor: 'text-[#166534]' },
  { label: 'Data Deletion Queue', value: '42', sub: '11 due within 48h', subColor: 'text-[#B45309]' },
  { label: 'Data Access Requests', value: '19', sub: 'Auto-archive ready', subColor: 'text-[#0369A1]' },
  { label: 'Legal Complaints', value: '8', sub: 'DMCA · Court orders', subColor: 'text-[#B45309]' },
  { label: 'User Appeals', value: '34', sub: '12 pending review', subColor: 'text-text-secondary' },
];

const TABS = [
  'Policies, Consent & Age Rules',
  'Data Deletion & Access (DSAR)',
  'Legal Complaints, Appeals & Reports',
];

const DOCUMENTS = [
  { name: 'Privacy Policy Management', version: 'v3.4.0', updated: 'Dec 12, 2026', status: 'Published' },
  { name: 'Terms & Conditions Management', version: 'v4.1.0', updated: 'Nov 28, 2026', status: 'Published' },
  { name: 'Community Guidelines', version: 'v2.9.0', updated: 'Dec 04, 2026', status: 'Published' },
  { name: 'Copyright Policy (DMCA)', version: 'v2.2.1', updated: 'Oct 15, 2026', status: 'Published' },
];

const RETENTION_RULES = [
  { label: 'Deleted Content Grace Window', value: '30 Days' },
  { label: 'DMCA Takedown Evidence Archive', value: '5 Years' },
  { label: 'Law Enforcement Preservation Hold', value: '90 Days (Renewable)' },
  { label: 'Minor Safety & NCMEC Reports', value: '7 Years Immutable' },
];

export default function LegalCompliance() {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [minAge, setMinAge] = useState('13+ Years (Standard)');
  const [euAge, setEuAge] = useState('16+ Years (GDPR Art. 8)');
  const [cookieConsent, setCookieConsent] = useState(true);
  const [parentalApproval, setParentalApproval] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
          Legal &amp; Compliance Management
        </h1>
        <p className="text-sm text-text-secondary mt-0.5">
          Privacy policy, terms, guidelines, copyright, DSAR deletion &amp;
          access requests, consent, age gates, retention, legal complaints, and
          appeals.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          className="px-4 py-2 rounded-full bg-surface border border-border text-xs font-medium text-text-primary hover:bg-card transition-colors cursor-pointer"
        >
          Export Compliance Report
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
        >
          <FiUpload size={13} />
          Publish Policy Update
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

      {/* Tabs + Regulations Badge */}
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
          GDPR · CCPA · DSA · DPDP
        </span>
      </div>

      {/* Tab 1: Policies, Consent & Age Rules */}
      {activeTab === 'Policies, Consent & Age Rules' && (
      <>
      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              Core Legal Documents &amp; Policies
            </h2>
            <p className="text-xs text-text-secondary mt-0.5">
              Versioned legal agreements synced to mobile onboarding and web
              footer.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
            All Published
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[660px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-card/50">
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Policy Document
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Version
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Last Updated
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Status
                </th>
                <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {DOCUMENTS.map((doc) => (
                <tr key={doc.name} className="hover:bg-card/35 transition-colors">
                  <td className="py-3.5 px-5 text-xs font-semibold text-text-primary whitespace-nowrap">
                    {doc.name}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs text-text-primary whitespace-nowrap">
                    {doc.version}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs text-text-primary whitespace-nowrap">
                    {doc.updated}
                  </td>
                  <td className="py-3.5 px-5 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#DCFCE7] text-[#166534]">
                      {doc.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      className="px-3.5 py-1 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Split: Consent & Age Restriction Settings + Content Retention Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Consent & Age Restriction */}
        <div className="lg:col-span-7 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                Consent &amp; Age Restriction Settings
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Regional consent &amp; age verification gates.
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
              {saved ? 'Saved!' : 'Save Rules'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">
                Global Minimum Age
              </label>
              <select
                value={minAge}
                onChange={(e) => setMinAge(e.target.value)}
                className="px-3.5 py-2 rounded-full bg-card border border-border text-xs text-text-primary outline-none focus:border-primary cursor-pointer"
              >
                <option>13+ Years (Standard)</option>
                <option>16+ Years (Strict)</option>
                <option>18+ Years (Adult Only)</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">
                EU / EEA Digital Consent
              </label>
              <select
                value={euAge}
                onChange={(e) => setEuAge(e.target.value)}
                className="px-3.5 py-2 rounded-full bg-card border border-border text-xs text-text-primary outline-none focus:border-primary cursor-pointer"
              >
                <option>16+ Years (GDPR Art. 8)</option>
                <option>14+ Years (Member State)</option>
                <option>13+ Years (Member State)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {[
              {
                label: 'Granular Cookie & Ad Tracking Consent (EU/UK)',
                checked: cookieConsent,
                toggle: () => setCookieConsent((v) => !v),
              },
              {
                label: 'Require Parental Approval for Under-16 Accounts',
                checked: parentalApproval,
                toggle: () => setParentalApproval((v) => !v),
              },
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

        {/* Right: Content Retention Rules */}
        <div className="lg:col-span-5 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                Content Retention Rules
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Legal hold overrides and statutory evidence preservation.
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] font-mono text-[11px] font-medium shrink-0">
              WORM Vault
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {RETENTION_RULES.map((rule) => (
              <div
                key={rule.label}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-card border border-border/70 text-xs"
              >
                <span className="text-text-secondary font-medium">
                  {rule.label}
                </span>
                <span className="font-mono font-semibold text-text-primary shrink-0">
                  {rule.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      </>
      )}

      {/* Tab 2: Data Deletion & Access (DSAR) */}
      {activeTab === 'Data Deletion & Access (DSAR)' && (
        <div className="bg-surface border border-border rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Data Deletion &amp; Data Access Requests (DSAR)
              </h2>
              <p className="text-xs text-text-secondary mt-0.5">
                GDPR &amp; CCPA fulfillment queue · Avg fulfillment: 18h
              </p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">
              99.4% SLA
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-card/50">
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Request ID</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Account</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Type</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Due In</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Status</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {[
                  { id: 'DSAR-4021', user: '@marco.promo', type: 'Data Deletion', due: '12h left', status: 'Pending', action: 'Execute Purge' },
                  { id: 'DSAR-4018', user: '@sophia.kyoto', type: 'Data Access (Export)', due: '36h left', status: 'Ready', action: 'Send Archive' },
                  { id: 'DSAR-4012', user: '@daniel.arch', type: 'Data Deletion', due: '4d left', status: 'Pending', action: 'Execute Purge' },
                ].map((r) => (
                  <tr key={r.id} className="hover:bg-card/35">
                    <td className="py-3.5 px-5 font-mono text-xs font-medium text-text-primary">{r.id}</td>
                    <td className="py-3.5 px-5 font-mono text-xs text-text-primary">{r.user}</td>
                    <td className="py-3.5 px-5 text-xs text-text-secondary">{r.type}</td>
                    <td className="py-3.5 px-5 font-mono text-xs text-[#B45309]">{r.due}</td>
                    <td className="py-3.5 px-5">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${r.status === 'Ready' ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#FEF3C7] text-[#92400E]'}`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <button type="button" className={`px-3.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                        r.action === 'Execute Purge'
                          ? 'bg-[#FEE2E2] text-[#B91C1C] border-none hover:opacity-85'
                          : 'bg-surface border border-border text-text-primary hover:bg-card'
                      }`}>
                        {r.action}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Legal Complaints, Appeals & Reports */}
      {activeTab === 'Legal Complaints, Appeals & Reports' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-8 bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Legal Complaints &amp; User Appeals
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Case ID</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Category</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Target</th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {[
                    { id: 'LEG-884', cat: 'DMCA Takedown', target: 'Reel #88412', status: 'Under Review' },
                    { id: 'LEG-881', cat: 'Court Order', target: 'Account @vex_abuse', status: 'Preserved' },
                    { id: 'APP-312', cat: 'Ban Appeal', target: '@alex_dev', status: 'Pending' },
                  ].map((c) => (
                    <tr key={c.id} className="hover:bg-card/35">
                      <td className="py-3 px-5 font-mono text-xs font-medium text-text-primary">{c.id}</td>
                      <td className="py-3 px-5 text-xs font-semibold text-text-primary">{c.cat}</td>
                      <td className="py-3 px-5 font-mono text-xs text-text-secondary">{c.target}</td>
                      <td className="py-3 px-5 text-right">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          c.status === 'Preserved'
                            ? 'bg-[#E0F2FE] text-[#0369A1]'
                            : 'bg-[#FEF3C7] text-[#92400E]'
                        }`}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-4 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              Compliance Reports
            </h2>
            {[
              { title: 'EU DSA Transparency Report', meta: 'Q4 2026 · PDF' },
              { title: 'GDPR DPIA Assessment', meta: 'Updated Dec 2026 · PDF' },
            ].map((rep) => (
              <div key={rep.title} className="p-3.5 rounded-xl bg-card border border-border/70 flex flex-col gap-2">
                <div>
                  <div className="text-xs font-semibold text-text-primary">{rep.title}</div>
                  <div className="text-[11px] font-mono text-text-secondary mt-0.5">{rep.meta}</div>
                </div>
                <button type="button" className="w-fit px-3.5 py-1 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card cursor-pointer">
                  Download PDF
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
