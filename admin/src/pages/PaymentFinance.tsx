import { useMemo, useState } from 'react';
import { FiDownload, FiSearch } from 'react-icons/fi';

interface TxnRow {
  id: string;
  account: string;
  type: 'Subscription' | 'Creator Payment' | 'Gift Payment' | 'Advertisement';
  typeBg: string;
  typeColor: string;
  gateway: string;
  grossFee: string;
  status: 'Completed' | 'Pending' | 'Failed';
  statusBg: string;
  statusColor: string;
  action: string;
}

const KPI_CARDS = [
  { label: 'Platform Revenue (Net)', value: '$614,820', sub: '+16.4% vs last mo', subColor: 'text-[#166534]' },
  { label: 'Gross Transaction Volume', value: '$1,482,300', sub: '84,210 transactions', subColor: 'text-text-secondary' },
  { label: 'Payout Requests', value: '$94,120', sub: '38 pending release', subColor: 'text-[#B45309]' },
  { label: 'Failed & Pending Txns', value: '184', sub: '62 failed · 122 pending', subColor: 'text-[#B91C1C]' },
  { label: 'Refunds & Disputes', value: '$4,890', sub: '0.33% refund rate', subColor: 'text-[#0369A1]' },
];

const PRIMARY_TABS = [
  'All Transactions',
  'Payouts & Bank KYC',
  'Refund Management',
  'Gateways & Commissions',
  'Tax & Financial Reports',
];

const TXN_FILTERS = [
  'All Transactions',
  'Subscription Payments',
  'Creator Payments',
  'Gift Payments',
  'Advertisement Payments',
  'Pending Transactions',
  'Failed Transactions',
];

const TRANSACTIONS: TxnRow[] = [
  {
    id: 'TXN-99412',
    account: '@sophia.kyoto',
    type: 'Subscription',
    typeBg: 'bg-[#DBEAFE]',
    typeColor: 'text-[#1D4ED8]',
    gateway: 'Stripe (Visa •••• 4242)',
    grossFee: '$19.99 ($0.88 fee)',
    status: 'Completed',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
    action: 'Refund',
  },
  {
    id: 'TXN-99408',
    account: '@daniel.lens',
    type: 'Creator Payment',
    typeBg: 'bg-[#CCFBF1]',
    typeColor: 'text-[#0F766E]',
    gateway: 'Apple Pay',
    grossFee: '$120.00 ($6.00 fee)',
    status: 'Completed',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
    action: 'Invoice',
  },
  {
    id: 'TXN-99395',
    account: '@olivia.reads',
    type: 'Gift Payment',
    typeBg: 'bg-[#FEF3C7]',
    typeColor: 'text-[#92400E]',
    gateway: 'Razorpay (UPI)',
    grossFee: '$45.00 ($13.50 fee)',
    status: 'Pending',
    statusBg: 'bg-[#FEF3C7]',
    statusColor: 'text-[#92400E]',
    action: 'Reconcile',
  },
  {
    id: 'TXN-99381',
    account: '@kanso.studio',
    type: 'Advertisement',
    typeBg: 'bg-card',
    typeColor: 'text-text-primary',
    gateway: 'Stripe (ACH)',
    grossFee: '$1,250.00 ($150.00 fee)',
    status: 'Completed',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
    action: 'Receipt',
  },
  {
    id: 'TXN-99364',
    account: '@alex.morgan',
    type: 'Subscription',
    typeBg: 'bg-[#DBEAFE]',
    typeColor: 'text-[#1D4ED8]',
    gateway: 'PayPal (Insufficient funds)',
    grossFee: '$9.99 ($0.00 fee)',
    status: 'Failed',
    statusBg: 'bg-[#FEE2E2]',
    statusColor: 'text-[#B91C1C]',
    action: 'Retry Charge',
  },
];

export default function PaymentFinance() {
  const [primaryTab, setPrimaryTab] = useState(PRIMARY_TABS[0]);
  const [txnFilter, setTxnFilter] = useState('All Transactions');
  const [query, setQuery] = useState('');
  const [gateways, setGateways] = useState([
    { id: 'stripe', name: 'Stripe Connect', meta: 'Cards, ACH & Global Payouts', enabled: true },
    { id: 'razorpay', name: 'Razorpay', meta: 'UPI, NetBanking & India Cards', enabled: true },
    { id: 'apple', name: 'Apple Pay & Google Pay', meta: 'Express Mobile Checkout', enabled: true },
    { id: 'paypal', name: 'PayPal', meta: 'Wallets & International Transfers', enabled: false },
  ]);
  const [rates, setRates] = useState({ gifts: '30', fanClub: '15', tips: '5', ads: '12' });

  const filteredTxns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRANSACTIONS.filter((txn) => {
      const matchFilter =
        txnFilter === 'All Transactions'
          ? true
          : txnFilter === 'Subscription Payments'
            ? txn.type === 'Subscription'
            : txnFilter === 'Creator Payments'
              ? txn.type === 'Creator Payment'
              : txnFilter === 'Gift Payments'
                ? txn.type === 'Gift Payment'
                : txnFilter === 'Advertisement Payments'
                  ? txn.type === 'Advertisement'
                  : txnFilter === 'Pending Transactions'
                    ? txn.status === 'Pending'
                    : txn.status === 'Failed';

      const matchQuery =
        !q ||
        txn.id.toLowerCase().includes(q) ||
        txn.account.toLowerCase().includes(q) ||
        txn.gateway.toLowerCase().includes(q);

      return matchFilter && matchQuery;
    });
  }, [txnFilter, query]);

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Top Heading + Live Badge + Export Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight m-0">
            Payment &amp; Finance Management
          </h1>
          <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-xs font-medium">
            Live Gateways
          </span>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card transition-colors cursor-pointer w-fit"
        >
          <FiDownload size={14} />
          Export Financial Report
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

      {/* Primary Tabs + Settlement Currency */}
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
          Settlement Currency: USD
        </span>
      </div>

      {/* Tab 1: All Transactions */}
      {primaryTab === 'All Transactions' && (
      <>
      <div className="flex flex-wrap items-center gap-2">
        {TXN_FILTERS.map((f) => {
          const isActive = txnFilter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setTxnFilter(f)}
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

      {/* Search Bar */}
      <div className="flex items-center gap-2 px-3.5 h-10 w-full sm:w-72 rounded-full border border-border bg-surface focus-within:border-primary transition-colors">
        <FiSearch size={15} className="text-text-secondary shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search TXN ID, @user, gateway..."
          className="w-full border-none outline-none bg-transparent text-sm text-text-primary placeholder:text-text-secondary/70"
        />
      </div>

      {/* Transactions Table */}
      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-card/50">
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Transaction ID
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Account
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Payment Type
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Gateway
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Gross / Fee
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Status
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {filteredTxns.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 px-4 text-center text-sm text-text-secondary"
                  >
                    No transactions match your filter.
                  </td>
                </tr>
              ) : (
                filteredTxns.map((txn) => (
                  <tr
                    key={txn.id}
                    className="hover:bg-card/35 transition-colors"
                  >
                    <td className="py-3 px-4 font-mono text-xs font-medium text-text-primary whitespace-nowrap">
                      {txn.id}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-text-primary whitespace-nowrap">
                      {txn.account}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${txn.typeBg} ${txn.typeColor}`}
                      >
                        {txn.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-text-secondary">
                      {txn.gateway}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-text-primary whitespace-nowrap">
                      {txn.grossFee}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${txn.statusBg} ${txn.statusColor}`}
                      >
                        {txn.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        className="text-xs font-semibold text-primary bg-transparent border-none cursor-pointer hover:underline"
                      >
                        {txn.action}
                      </button>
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

      {/* Tab 2: Payouts & Bank KYC */}
      {primaryTab === 'Payouts & Bank KYC' && (
        <div className="bg-surface border border-border rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">
                Creator Payouts &amp; Bank Verification Status
              </h2>
              <p className="text-xs text-text-secondary mt-0.5">
                38 pending release · $94,120 total queue
              </p>
            </div>
            <button type="button" className="px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold border-none cursor-pointer hover:bg-primary-light">
              Release Verified Payouts
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-card/50">
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Creator</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Amount</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Bank / Method</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Bank KYC</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {[
                  { creator: '@arjun_frames', amount: '$4,280.00', bank: 'HDFC Bank •••• 8821', kyc: 'Verified', action: 'Approve & Pay' },
                  { creator: '@sophia.kyoto', amount: '$8,940.00', bank: 'Stripe Express (US)', kyc: 'Verified', action: 'Approve & Pay' },
                  { creator: '@daniel.lens', amount: '$1,620.00', bank: 'Revolut EU •••• 4410', kyc: 'Pending KYC', action: 'Verify Bank' },
                ].map((p) => (
                  <tr key={p.creator} className="hover:bg-card/35">
                    <td className="py-3 px-5 font-mono text-xs font-medium text-text-primary">{p.creator}</td>
                    <td className="py-3 px-5 font-mono text-xs font-semibold text-text-primary">{p.amount}</td>
                    <td className="py-3 px-5 text-xs text-text-secondary">{p.bank}</td>
                    <td className="py-3 px-5">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${p.kyc === 'Verified' ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#FEF3C7] text-[#92400E]'}`}>
                        {p.kyc}
                      </span>
                    </td>
                    <td className="py-3 px-5 text-right">
                      <button type="button" className="px-3.5 py-1 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card cursor-pointer">
                        {p.action}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Refund Management */}
      {primaryTab === 'Refund Management' && (
        <div className="bg-surface border border-border rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold font-heading text-text-primary m-0">Refund Management</h2>
              <p className="text-xs text-text-secondary mt-0.5">Pending and settled refund requests.</p>
            </div>
            <button type="button" className="px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold border-none cursor-pointer hover:bg-primary-light">
              + Issue Manual Refund
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-card/50">
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Refund ID</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Account</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Reason</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Amount</th>
                  <th className="py-3 px-5 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {[
                  { id: 'RF-2041', user: '@olivia.reads', reason: 'Duplicate gift charge', amount: '$45.00', status: 'Pending' },
                  { id: 'RF-2038', user: '@alex.morgan', reason: 'Cancelled subscription', amount: '$19.99', status: 'Settled' },
                  { id: 'RF-2031', user: '@kanso.studio', reason: 'Ad impression adjustment', amount: '$320.00', status: 'Settled' },
                ].map((r) => (
                  <tr key={r.id} className="hover:bg-card/35">
                    <td className="py-3 px-5 font-mono text-xs font-medium text-text-primary">{r.id}</td>
                    <td className="py-3 px-5 font-mono text-xs text-text-primary">{r.user}</td>
                    <td className="py-3 px-5 text-xs text-text-secondary">{r.reason}</td>
                    <td className="py-3 px-5 font-mono text-xs font-semibold text-text-primary">{r.amount}</td>
                    <td className="py-3 px-5">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${r.status === 'Settled' ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#FEF3C7] text-[#92400E]'}`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Gateways & Commissions */}
      {primaryTab === 'Gateways & Commissions' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">Payment Gateway Settings</h2>
            {gateways.map((g) => (
              <div key={g.id} className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-card border border-border/70">
                <div>
                  <div className="text-xs font-semibold text-text-primary">{g.name}</div>
                  <div className="text-[11px] text-text-secondary mt-0.5">{g.meta}</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setGateways((prev) =>
                      prev.map((item) => (item.id === g.id ? { ...item, enabled: !item.enabled } : item))
                    )
                  }
                  className={`relative w-10 h-5 rounded-full border-none cursor-pointer transition-colors shrink-0 ${
                    g.enabled ? 'bg-primary' : 'bg-border'
                  }`}
                >
                  <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-surface transition-transform ${g.enabled ? 'left-[22px]' : 'left-0.5'}`} />
                </button>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-5 flex flex-col gap-4">
            <h2 className="text-sm font-bold font-heading text-text-primary m-0">Commission Management (%)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { key: 'gifts', label: 'Live Gifts (%)' },
                { key: 'fanClub', label: 'Fan Club Subscriptions (%)' },
                { key: 'tips', label: 'Creator Tips (%)' },
                { key: 'ads', label: 'Ad Campaign Fee (%)' },
              ].map((item) => (
                <div key={item.key} className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-text-secondary">{item.label}</label>
                  <input
                    type="text"
                    value={rates[item.key as keyof typeof rates]}
                    onChange={(e) => setRates((prev) => ({ ...prev, [item.key]: e.target.value }))}
                    className="px-3.5 py-2 rounded-full bg-card border border-border text-xs font-mono text-text-primary outline-none focus:border-primary"
                  />
                </div>
              ))}
            </div>
            <button type="button" className="w-fit px-4 py-2 rounded-full bg-primary text-button-text text-xs font-semibold border-none cursor-pointer hover:bg-primary-light">
              Save Commission Rates
            </button>
          </div>
        </div>
      )}

      {/* Tab 5: Tax & Financial Reports */}
      {primaryTab === 'Tax & Financial Reports' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'VAT / GST Tax Summary', desc: 'Regional tax breakdown across EU, UK, US & India for Q4 2026.', badge: 'Ready' },
            { title: '1099-K & W-8BEN Ledger', desc: 'Creator tax documentation & annual payout withholding records.', badge: 'Ready' },
            { title: 'December 2026 P&L Statement', desc: 'Gross revenue, gateway fees, refunds, and net platform profit.', badge: 'Updated' },
            { title: 'Platform Revenue Reconciliation', desc: 'Stripe, Razorpay, and Apple Pay settlement matching report.', badge: 'Verified' },
          ].map((rep) => (
            <div key={rep.title} className="bg-surface border border-border rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold font-heading text-text-primary m-0">{rep.title}</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-[11px] font-medium">{rep.badge}</span>
                </div>
                <p className="text-xs text-text-secondary mt-1.5">{rep.desc}</p>
              </div>
              <button type="button" className="inline-flex items-center gap-1.5 w-fit px-4 py-2 rounded-full bg-surface border border-border text-xs font-semibold text-text-primary hover:bg-card cursor-pointer">
                <FiDownload size={13} />
                Download Report
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
