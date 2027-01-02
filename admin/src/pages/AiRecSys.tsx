import { useState } from 'react';
import { FiCheck, FiSave } from 'react-icons/fi';

const KPI_CARDS = [
  { label: 'AI Auto-Moderation Rate', value: '94.8%', sub: '+1.9% vs last 7d', subColor: 'text-[#166534]' },
  { label: 'Moderation Precision', value: '98.2%', sub: '1.8% false positive rate', subColor: 'text-[#0369A1]' },
  { label: 'Spam & Fake Blocked', value: '12,480', sub: '8,910 spam · 3,570 bots', subColor: 'text-text-secondary' },
  { label: 'Recommendation CTR', value: '6.84%', sub: '+0.62% Feed & Reels', subColor: 'text-[#166534]' },
  { label: 'False Positive Queue', value: '14', sub: 'Avg review SLA: 45m', subColor: 'text-[#B45309]' },
];

const TABS = [
  'AI Moderation & Safety',
  'Recommendation & Ranking',
  'Accuracy Analytics & False Positives',
];

const MATRIX_ROWS = [
  {
    label: 'Safe / Editorial',
    scope: 'Posts, Reels, Stories',
    gate: '≥ 0.75',
    action: 'Eligible for Explore & For You',
    detections: '1,428,900',
    status: 'Enabled',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
  },
  {
    label: 'Mature / Sensitive (18+)',
    scope: 'Images, Reels',
    gate: '≥ 0.80',
    action: 'Blur + Age-gate, exclude from Explore',
    detections: '14,210',
    status: 'Enforced',
    statusBg: 'bg-[#FEF3C7]',
    statusColor: 'text-[#92400E]',
  },
  {
    label: 'Hate & Harassment',
    scope: 'Text, Comments, Audio',
    gate: '≥ 0.86',
    action: 'Auto-hide & queue for Mod Review',
    detections: '3,842',
    status: 'Enabled',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
  },
  {
    label: 'Misinformation / Deepfake',
    scope: 'Video, News Posts',
    gate: '≥ 0.84',
    action: 'Attach context label & downrank 60%',
    detections: '918',
    status: 'Fact-Check',
    statusBg: 'bg-[#DBEAFE]',
    statusColor: 'text-[#1D4ED8]',
  },
  {
    label: 'Self-Harm & Crisis',
    scope: 'All Surfaces',
    gate: '≥ 0.72',
    action: 'Immediate block + Helpline resource',
    detections: '126',
    status: 'Zero-Tolerance',
    statusBg: 'bg-[#FEE2E2]',
    statusColor: 'text-[#B91C1C]',
  },
];

function CheckboxRow({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="w-full flex items-center justify-between gap-2 text-left bg-transparent border-none p-0 cursor-pointer pt-1"
    >
      <span className="text-xs font-medium text-text-primary">{label}</span>
      <span
        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
          checked ? 'bg-primary text-button-text' : 'bg-surface border border-border'
        }`}
      >
        {checked && <FiCheck size={11} />}
      </span>
    </button>
  );
}

export default function AiRecSys() {
  const [activeTab, setActiveTab] = useState(TABS[0]);

  // Sliders
  const [autoRemove, setAutoRemove] = useState(0.92);
  const [humanEscalation, setHumanEscalation] = useState(0.68);
  const [nsfwGate, setNsfwGate] = useState(0.88);
  const [violenceGate, setViolenceGate] = useState(0.82);
  const [toxicityScore, setToxicityScore] = useState(0.78);

  // Checkboxes
  const [prePublishScan, setPrePublishScan] = useState(true);
  const [dmPhishing, setDmPhishing] = useState(true);
  const [disposableEmail, setDisposableEmail] = useState(true);
  const [ocrScan, setOcrScan] = useState(true);
  const [audioAsr, setAudioAsr] = useState(true);
  const [sarcasmModel, setSarcasmModel] = useState(true);

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
          AI &amp; Recommendation Management
        </h1>
        <p className="text-sm text-text-secondary mt-0.5">
          Configure AI moderation thresholds, spam &amp; fake account detection,
          media classifiers, feed &amp; reel ranking rules, and false positive
          reviews.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          className="px-4 py-2 rounded-full bg-surface border border-border text-xs font-medium text-text-primary hover:bg-card transition-colors cursor-pointer"
        >
          Test Classifier
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none"
        >
          <FiSave size={13} />
          Publish AI Config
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
          Guard v4.2 · RecSys v3.8
        </span>
      </div>

      {/* Tab 1: AI Moderation & Safety */}
      {activeTab === 'AI Moderation & Safety' && (
        <div className="flex flex-col gap-4">
          {/* Row 1: 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* AI Moderation Settings */}
            <div className="bg-surface border border-border rounded-2xl p-4 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                    AI Moderation Settings
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[10px] font-medium">
                    Active
                  </span>
                </div>
                <p className="text-[11px] text-text-secondary mt-1">
                  Global confidence gates for Kanso-Guard v4.2 automated
                  pipeline.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-text-secondary">Auto-Remove Threshold</span>
                    <span className="font-mono font-semibold text-text-primary">{autoRemove.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="0.99"
                    step="0.01"
                    value={autoRemove}
                    onChange={(e) => setAutoRemove(Number(e.target.value))}
                    className="w-full accent-[#A6331B]"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-text-secondary">Human Review Escalation</span>
                    <span className="font-mono font-semibold text-text-primary">{humanEscalation.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.3"
                    max="0.95"
                    step="0.01"
                    value={humanEscalation}
                    onChange={(e) => setHumanEscalation(Number(e.target.value))}
                    className="w-full accent-[#A6331B]"
                  />
                </div>
              </div>

              <CheckboxRow
                label="Pre-publish media scan"
                checked={prePublishScan}
                onToggle={() => setPrePublishScan((v) => !v)}
              />
            </div>

            {/* Spam Detection Settings */}
            <div className="bg-surface border border-border rounded-2xl p-4 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                    Spam Detection Settings
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#DBEAFE] text-[#1D4ED8] font-mono text-[10px] font-medium">
                    Strict
                  </span>
                </div>
                <p className="text-[11px] text-text-secondary mt-1">
                  Detect link farms, duplicate captions, and automated
                  DM/comment bursts.
                </p>
              </div>

              <div className="flex flex-col gap-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-text-secondary">Max duplicate posts / 10m</span>
                  <span className="px-3 py-1 rounded-full bg-card border border-border font-mono font-semibold text-text-primary">3</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-text-secondary">Shortened URL risk score</span>
                  <span className="px-3 py-1 rounded-full bg-card border border-border text-[11px] font-medium text-text-primary">Quarantine &amp; Verify</span>
                </div>
              </div>

              <CheckboxRow
                label="DM phishing link shield"
                checked={dmPhishing}
                onToggle={() => setDmPhishing((v) => !v)}
              />
            </div>

            {/* Fake Account Detection */}
            <div className="bg-surface border border-border rounded-2xl p-4 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                    Fake Account Detection
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[10px] font-medium">
                    97.4% Acc
                  </span>
                </div>
                <p className="text-[11px] text-text-secondary mt-1">
                  Cluster device fingerprints, signup velocity, and bot bio
                  patterns.
                </p>
              </div>

              <div className="flex flex-col gap-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-text-secondary">Accounts / IP threshold</span>
                  <span className="px-3 py-1 rounded-full bg-card border border-border font-mono font-semibold text-text-primary">4</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-text-secondary">Bot score action (≥ 0.85)</span>
                  <span className="px-3 py-1 rounded-full bg-card border border-border text-[11px] font-medium text-text-primary">2FA / Phone Challenge</span>
                </div>
              </div>

              <CheckboxRow
                label="Disposable email blocklist"
                checked={disposableEmail}
                onToggle={() => setDisposableEmail((v) => !v)}
              />
            </div>
          </div>

          {/* Row 2: 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Image Moderation */}
            <div className="bg-surface border border-border rounded-2xl p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                  Image Moderation
                </h3>
                <span className="font-mono text-[11px] text-text-secondary">Vision-v4</span>
              </div>

              <div className="flex flex-col gap-2.5 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-text-secondary">NSFW / Explicit Gate</span>
                    <span className="font-mono font-semibold text-text-primary">{nsfwGate.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="0.99"
                    step="0.01"
                    value={nsfwGate}
                    onChange={(e) => setNsfwGate(Number(e.target.value))}
                    className="w-full accent-[#A6331B]"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-text-secondary">Violence / Gore Gate</span>
                    <span className="font-mono font-semibold text-text-primary">{violenceGate.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="0.99"
                    step="0.01"
                    value={violenceGate}
                    onChange={(e) => setViolenceGate(Number(e.target.value))}
                    className="w-full accent-[#A6331B]"
                  />
                </div>
              </div>

              <CheckboxRow
                label="OCR embedded-text scan"
                checked={ocrScan}
                onToggle={() => setOcrScan((v) => !v)}
              />
            </div>

            {/* Video Moderation */}
            <div className="bg-surface border border-border rounded-2xl p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                  Video Moderation
                </h3>
                <span className="font-mono text-[11px] text-text-secondary">Reels &amp; Live</span>
              </div>

              <div className="flex flex-col gap-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-text-secondary">Keyframe sample rate</span>
                  <select className="px-2.5 py-1 rounded-full bg-card border border-border text-[11px] text-text-primary outline-none">
                    <option>2 frames / sec</option>
                    <option>1 frame / sec</option>
                    <option>4 frames / sec</option>
                  </select>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-text-secondary">Max scan latency SLA</span>
                  <span className="font-mono font-semibold text-text-primary">1.4s avg</span>
                </div>
              </div>

              <CheckboxRow
                label="Audio ASR speech toxicity"
                checked={audioAsr}
                onToggle={() => setAudioAsr((v) => !v)}
              />
            </div>

            {/* Toxic Comment Detection */}
            <div className="bg-surface border border-border rounded-2xl p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold font-heading text-text-primary m-0">
                  Toxic Comment Detection
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[10px] font-medium">
                  24 Langs
                </span>
              </div>

              <div className="flex flex-col gap-2.5 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-text-secondary">Auto-Hide Toxicity Score</span>
                    <span className="font-mono font-semibold text-text-primary">{toxicityScore.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.4"
                    max="0.99"
                    step="0.01"
                    value={toxicityScore}
                    onChange={(e) => setToxicityScore(Number(e.target.value))}
                    className="w-full accent-[#A6331B]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-text-secondary">Repeat offender cooldown</span>
                  <span className="px-2.5 py-1 rounded-full bg-card border border-border text-[11px] font-medium text-text-primary">24h Comment Mute</span>
                </div>
              </div>

              <CheckboxRow
                label="Sarcasm & context model"
                checked={sarcasmModel}
                onToggle={() => setSarcasmModel((v) => !v)}
              />
            </div>
          </div>

          {/* Content Classification Matrix Table */}
          <div className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                  Content Classification Matrix
                </h2>
                <p className="text-xs text-text-secondary mt-0.5">
                  Multi-label taxonomy thresholds governing distribution,
                  age-gating, and automated takedowns.
                </p>
              </div>
              <span className="font-mono text-xs text-text-secondary">
                6 Active Classes
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-card/50">
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                      Classification Label
                    </th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                      Scope
                    </th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                      Confidence Gate
                    </th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                      Automated Action
                    </th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                      24h Detections
                    </th>
                    <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {MATRIX_ROWS.map((row) => (
                    <tr key={row.label} className="hover:bg-card/35 transition-colors">
                      <td className="py-3.5 px-5 text-xs font-semibold text-text-primary whitespace-nowrap">
                        {row.label}
                      </td>
                      <td className="py-3.5 px-5 text-xs text-text-secondary">
                        {row.scope}
                      </td>
                      <td className="py-3.5 px-5 font-mono text-xs text-text-primary whitespace-nowrap">
                        {row.gate}
                      </td>
                      <td className="py-3.5 px-5 text-xs text-text-secondary">
                        {row.action}
                      </td>
                      <td className="py-3.5 px-5 font-mono text-xs text-text-primary whitespace-nowrap">
                        {row.detections}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${row.statusBg} ${row.statusColor}`}
                        >
                          {row.status}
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

      {/* Tab 2: Recommendation & Ranking */}
      {activeTab === 'Recommendation & Ranking' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              For You Feed Ranking Weights
            </h2>
            {[
              { label: 'Watch Completion / Dwell Time', value: '35%' },
              { label: 'Shares & Saves Signal', value: '25%' },
              { label: 'Creator Affinity & Following', value: '20%' },
              { label: 'Recency & Freshness Boost', value: '12%' },
              { label: 'Diversity / New Topic Injection', value: '8%' },
            ].map((w) => (
              <div key={w.label} className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-card border border-border/70 text-xs">
                <span className="text-text-primary font-medium">{w.label}</span>
                <span className="font-mono font-semibold text-primary">{w.value}</span>
              </div>
            ))}
          </div>

          <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              Reels &amp; Explore Guardrails
            </h2>
            {[
              { label: 'Downrank Clickbait & Engagement Bait', status: 'Active' },
              { label: 'Suppress Duplicate Reposts (> 2 per 24h)', status: 'Active' },
              { label: 'Cold-Start Boost for New Verified Creators', status: 'Active' },
              { label: 'Regional Language Matching (24 locales)', status: 'Active' },
            ].map((g) => (
              <div key={g.label} className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-card border border-border/70 text-xs">
                <span className="text-text-primary font-medium">{g.label}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[10px] font-medium">{g.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Accuracy Analytics & False Positives */}
      {activeTab === 'Accuracy Analytics & False Positives' && (
        <div className="bg-surface border border-border rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">
              False Positive Review Queue (14)
            </h2>
            <span className="font-mono text-xs text-text-secondary">
              Avg SLA: 45m
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-card/50">
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Case ID</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Model Label</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Confidence</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Target</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {[
                  { id: 'FP-912', label: 'Hate & Harassment', conf: '0.71', target: 'Comment #44912' },
                  { id: 'FP-908', label: 'Mature / Sensitive', conf: '0.81', target: 'Post #88201' },
                  { id: 'FP-904', label: 'Spam Link Farm', conf: '0.69', target: 'DM Thread #1204' },
                ].map((f) => (
                  <tr key={f.id} className="hover:bg-card/35">
                    <td className="py-3 px-5 font-mono text-xs font-medium text-text-primary">{f.id}</td>
                    <td className="py-3 px-5 text-xs font-semibold text-text-primary">{f.label}</td>
                    <td className="py-3 px-5 font-mono text-xs text-[#B45309]">{f.conf}</td>
                    <td className="py-3 px-5 font-mono text-xs text-text-secondary">{f.target}</td>
                    <td className="py-3 px-5 text-right">
                      <button type="button" className="px-3.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] text-xs font-semibold border-none cursor-pointer hover:opacity-85">
                        Restore &amp; Retrain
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
