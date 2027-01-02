import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';

type FilterTab =
  | 'All Users'
  | 'Active Users'
  | 'Inactive Users'
  | 'Verified Users'
  | 'Unverified Users'
  | 'Suspended Users'
  | 'Banned Users'
  | 'Restricted Users'
  | 'Deleted Users'
  | 'New Registrations';

interface UserRow {
  id: string;
  name: string;
  handle: string;
  email: string;
  avatar?: string;
  initials?: string;
  initialsBg?: string;
  initialsColor?: string;
  verified: boolean;
  status: string;
  statusKey: FilterTab;
  statusBg: string;
  statusColor: string;
  followers: string;
  following: string;
  registered: string;
  actions: { label: string; color: string }[];
}

const KPI_CARDS = [
  {
    label: 'All Users',
    value: '1,284,920',
    sub: '+4,820 new today',
    subColor: 'text-[#166534]',
    valueColor: 'text-text-primary',
  },
  {
    label: 'Active / Inactive',
    value: '942.1K / 342.8K',
    sub: '73.3% active rate',
    subColor: 'text-[#166534]',
    valueColor: 'text-text-primary',
  },
  {
    label: 'Verified / Unverified',
    value: '48.2K / 1.23M',
    sub: '142 pending review',
    subColor: 'text-text-secondary',
    valueColor: 'text-text-primary',
  },
  {
    label: 'Suspended / Banned',
    value: '2,140 / 1,044',
    sub: '89 restricted',
    subColor: 'text-[#B45309]',
    valueColor: 'text-[#B91C1C]',
  },
  {
    label: 'Deleted Accounts',
    value: '18,410',
    sub: '30-day retention',
    subColor: 'text-text-secondary',
    valueColor: 'text-text-primary',
  },
];

const FILTER_TABS: FilterTab[] = [
  'All Users',
  'Active Users',
  'Inactive Users',
  'Verified Users',
  'Unverified Users',
  'Suspended Users',
  'Banned Users',
  'Restricted Users',
  'Deleted Users',
  'New Registrations',
];

const USERS: UserRow[] = [
  {
    id: '1',
    name: 'Sophia Chen',
    handle: '@sophia.kyoto',
    email: 'sophia@kanso.studio',
    avatar: 'https://i.pravatar.cc/80?img=47',
    verified: true,
    status: 'Active',
    statusKey: 'Active Users',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
    followers: '342.1K',
    following: '412',
    registered: 'Nov 02, 2024',
    actions: [
      { label: 'View Profile', color: 'text-primary' },
      { label: 'Edit', color: 'text-text-primary' },
      { label: 'Restrict', color: 'text-[#B45309]' },
    ],
  },
  {
    id: '2',
    name: 'Alex Rivera',
    handle: '@alex.rivera',
    email: 'alex@design.co',
    avatar: 'https://i.pravatar.cc/80?img=12',
    verified: false,
    status: 'New Registration',
    statusKey: 'New Registrations',
    statusBg: 'bg-[#DCFCE7]',
    statusColor: 'text-[#166534]',
    followers: '128',
    following: '94',
    registered: 'Today, 08:42',
    actions: [
      { label: 'View Profile', color: 'text-primary' },
      { label: 'Verify', color: 'text-[#0F766E]' },
      { label: 'Suspend', color: 'text-[#B91C1C]' },
    ],
  },
  {
    id: '3',
    name: 'Daniel Kim',
    handle: '@daniel.arch',
    email: 'dkim@studio.io',
    avatar: 'https://i.pravatar.cc/80?img=33',
    verified: false,
    status: 'Inactive (64d)',
    statusKey: 'Inactive Users',
    statusBg: 'bg-card',
    statusColor: 'text-text-secondary',
    followers: '19.6K',
    following: '610',
    registered: 'Mar 22, 2025',
    actions: [
      { label: 'View Profile', color: 'text-primary' },
      { label: 'Reset PW', color: 'text-[#0F766E]' },
    ],
  },
  {
    id: '4',
    name: 'Marco K.',
    handle: '@marco.promo',
    email: 'mk@promo.net',
    initials: 'MK',
    initialsBg: 'bg-[#FEF9C3]',
    initialsColor: 'text-[#854D0E]',
    verified: false,
    status: 'Restricted',
    statusKey: 'Restricted Users',
    statusBg: 'bg-[#FEF9C3]',
    statusColor: 'text-[#854D0E]',
    followers: '4.2K',
    following: '1,890',
    registered: 'Jul 19, 2025',
    actions: [
      { label: 'View Profile', color: 'text-primary' },
      { label: 'Suspend', color: 'text-[#B91C1C]' },
    ],
  },
  {
    id: '5',
    name: 'Spam Bot 91',
    handle: '@spam_bot_91',
    email: 'bot91@mail.xyz',
    initials: 'SB',
    initialsBg: 'bg-[#FEE2E2]',
    initialsColor: 'text-[#991B1B]',
    verified: false,
    status: 'Suspended (14d)',
    statusKey: 'Suspended Users',
    statusBg: 'bg-[#FEF3C7]',
    statusColor: 'text-[#92400E]',
    followers: '12',
    following: '4,900',
    registered: 'Dec 11, 2026',
    actions: [
      { label: 'View Profile', color: 'text-primary' },
      { label: 'Ban', color: 'text-[#B91C1C]' },
    ],
  },
  {
    id: '6',
    name: 'Vex Account',
    handle: '@vex_abuse',
    email: 'vex@temp.org',
    initials: 'VX',
    initialsBg: 'bg-[#FEE2E2]',
    initialsColor: 'text-[#991B1B]',
    verified: false,
    status: 'Banned',
    statusKey: 'Banned Users',
    statusBg: 'bg-[#FEE2E2]',
    statusColor: 'text-[#B91C1C]',
    followers: '0',
    following: '0',
    registered: 'Oct 03, 2025',
    actions: [
      { label: 'View Profile', color: 'text-primary' },
      { label: 'Unban', color: 'text-[#166534]' },
    ],
  },
  {
    id: '7',
    name: 'Deleted User #8841',
    handle: '@deleted_8841',
    email: 'archived',
    initials: 'DL',
    initialsBg: 'bg-card',
    initialsColor: 'text-text-secondary',
    verified: false,
    status: 'Deleted',
    statusKey: 'Deleted Users',
    statusBg: 'bg-card',
    statusColor: 'text-text-secondary',
    followers: '0',
    following: '0',
    registered: 'Jan 09, 2025',
    actions: [{ label: 'Audit Log', color: 'text-text-primary' }],
  },
];

export default function UserManagement() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<FilterTab>('All Users');
  const [query, setQuery] = useState('');

  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return USERS.filter((user) => {
      const matchesTab =
        activeTab === 'All Users'
          ? true
          : activeTab === 'Verified Users'
            ? user.verified
            : activeTab === 'Unverified Users'
              ? !user.verified
              : user.statusKey === activeTab;

      const matchesQuery =
        !q ||
        user.name.toLowerCase().includes(q) ||
        user.handle.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q);

      return matchesTab && matchesQuery;
    });
  }, [activeTab, query]);

  return (
    <div className="flex flex-col gap-5 font-body">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold font-heading text-text-primary leading-tight">
            User Directory &amp; Management
          </h1>
          <p className="text-sm text-text-secondary mt-0.5">
            Manage all registered, active, inactive, verified, suspended,
            banned, restricted, deleted, and newly registered accounts.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-2 px-3.5 h-10 flex-1 sm:flex-none sm:w-64 rounded-full border border-border bg-surface focus-within:border-primary transition-colors">
            <FiSearch size={15} className="text-text-secondary shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search @handle, name, or email..."
              className="w-full border-none outline-none bg-transparent text-sm text-text-primary placeholder:text-text-secondary/70"
            />
          </div>

          <button
            type="button"
            className="px-4 h-10 rounded-full bg-primary text-button-text text-xs font-semibold hover:bg-primary-light transition-colors cursor-pointer border-none whitespace-nowrap"
          >
            Export CSV
          </button>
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

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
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

      {/* Users Table */}
      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-card/50">
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  User
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Verification
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Account Status
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Followers / Following
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Registered
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold tracking-wider text-text-secondary uppercase text-right">
                  Quick Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 px-4 text-center text-sm text-text-secondary"
                  >
                    No users found matching your filter.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-card/35 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        {user.avatar ? (
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-9 h-9 rounded-full object-cover border border-border shrink-0"
                          />
                        ) : (
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${user.initialsBg} ${user.initialsColor}`}
                          >
                            {user.initials}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-text-primary">
                            {user.name}
                          </div>
                          <div className="text-xs text-text-secondary">
                            {user.handle} · {user.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          user.verified
                            ? 'bg-[#DBEAFE] text-[#1D4ED8]'
                            : 'bg-card text-text-secondary'
                        }`}
                      >
                        {user.verified ? 'Verified' : 'Unverified'}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.statusBg} ${user.statusColor}`}
                      >
                        {user.status}
                      </span>
                    </td>

                    <td className="py-3 px-4 font-mono text-xs text-text-primary">
                      {user.followers} / {user.following}
                    </td>

                    <td className="py-3 px-4 font-mono text-xs text-text-primary whitespace-nowrap">
                      {user.registered}
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2.5 flex-wrap">
                        {user.actions.map((action) => (
                          <button
                            key={action.label}
                            type="button"
                            onClick={() => {
                              if (action.label === 'View Profile') {
                                navigate(`/users/usr_${user.id}`);
                              }
                            }}
                            className={`text-xs font-semibold bg-transparent border-none cursor-pointer hover:underline ${action.color}`}
                          >
                            {action.label}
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
    </div>
  );
}
