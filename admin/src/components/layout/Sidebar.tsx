import { NavLink } from 'react-router-dom';
import {
  FiActivity,
  FiBarChart2,
  FiCheckCircle,
  FiClock,
  FiCloud,
  FiCompass,
  FiCpu,
  FiDatabase,
  FiDollarSign,
  FiFileText,
  FiHeadphones,
  FiImage,
  FiLock,
  FiMessageSquare,
  FiRadio,
  FiServer,
  FiSettings,
  FiShare2,
  FiShield,
  FiSmartphone,
  FiStar,
  FiUsers,
  FiX,
} from 'react-icons/fi';
import { BiSolidMegaphone } from 'react-icons/bi';
import { HiOutlineBuildingLibrary } from 'react-icons/hi2';
import { LuLayoutDashboard } from 'react-icons/lu';
import type { IconType } from 'react-icons';

interface SidebarProps {
  collapsed?: boolean;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  onLogout?: () => void;
}

interface NavItem {
  label: string;
  path: string;
  icon: IconType;
  badge?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: LuLayoutDashboard },
      { label: 'Platform Analytics', path: '/analytics', icon: FiBarChart2 },
    ],
  },
  {
    title: 'OPERATIONS',
    items: [
      { label: 'User Management', path: '/users', icon: FiUsers },
      { label: 'Creators', path: '/creators', icon: FiStar },
      { label: 'Verification', path: '/verification', icon: FiCheckCircle },
      { label: 'Content & Media', path: '/content', icon: FiImage },
      { label: 'Media & Storage', path: '/media-storage', icon: FiCloud },
      { label: 'Moderation', path: '/moderation', icon: FiShield, badge: '64' },
      { label: 'Communities', path: '/communities', icon: FiMessageSquare },
      { label: 'Live Streams', path: '/live-streams', icon: FiRadio },
      { label: 'Explore Curation', path: '/explore', icon: FiCompass },
    ],
  },
  {
    title: 'GROWTH & SYSTEM',
    items: [
      { label: 'Monetization', path: '/monetization', icon: FiDollarSign },
      {
        label: 'Payment & Finance',
        path: '/finance',
        icon: HiOutlineBuildingLibrary,
      },
      { label: 'Ad Management', path: '/ads', icon: BiSolidMegaphone },
      { label: 'Campaigns', path: '/campaigns', icon: BiSolidMegaphone },
      { label: 'AI & RecSys', path: '/ai-recsys', icon: FiCpu },
      { label: 'Support Tickets', path: '/support', icon: FiHeadphones },
      { label: 'Roles & RBAC', path: '/roles', icon: FiActivity },
      { label: 'Security & Access', path: '/security', icon: FiLock },
      { label: 'Audit Logs', path: '/audit-logs', icon: FiClock },
      { label: 'Database & Backups', path: '/database', icon: FiDatabase },
      { label: 'API & Integrations', path: '/integrations', icon: FiShare2 },
      { label: 'App Releases', path: '/releases', icon: FiSmartphone },
      { label: 'Legal & Compliance', path: '/legal', icon: FiFileText },
      { label: 'System Health', path: '/system-health', icon: FiServer },
      { label: 'Platform Settings', path: '/settings', icon: FiSettings },
    ],
  },
];

export default function Sidebar({
  collapsed = false,
  mobileOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const sidebarContent = (isMobile: boolean) => {
    const isMini = !isMobile && collapsed;

    return (
      <aside
        className={`h-full bg-card border-r border-border flex flex-col justify-between p-3 font-body transition-all duration-200 ${isMini ? 'w-16 items-center' : 'w-[244px]'
          }`}
      >
        <div className="flex flex-col min-h-0 flex-1 w-full">
          {/* Brand Header */}
          <div
            className={`flex items-center justify-between pb-3 mb-2 shrink-0 ${isMini ? 'justify-center' : 'px-1'
              }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary text-button-text flex items-center justify-center shrink-0">
                <LuLayoutDashboard size={22} />
              </div>
              {!isMini && (
                <div>
                  <div className="font-heading font-bold text-lg text-text-primary leading-tight">
                    Kanso
                  </div>
                  <div className="font-mono text-xs text-text-secondary">
                    Admin Suite
                  </div>
                </div>
              )}
            </div>

            {isMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close sidebar"
                className="w-8 h-8 rounded-full border border-border bg-surface flex items-center justify-center text-text-primary cursor-pointer"
              >
                <FiX size={16} />
              </button>
            )}
          </div>

          {/* Scrollable Navigation Sections */}
          <nav className="flex-1 overflow-y-auto no-scrollbar pr-0.5 flex flex-col gap-3">
            {NAV_SECTIONS.map((section) => (
              <div key={section.title} className="flex flex-col gap-0.5">
                {!isMini && (
                  <div className="px-2.5 mb-0.5 text-[10px] font-semibold tracking-wider text-text-secondary/80 uppercase">
                    {section.title}
                  </div>
                )}

                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => isMobile && onCloseMobile?.()}
                      title={isMini ? item.label : undefined}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-2.5 py-1.5 text-sm transition-colors no-underline ${isMini ? 'justify-center px-2' : ''
                        } ${isActive
                          ? 'bg-surface border border-border text-primary font-semibold shadow-[0_1px_2px_rgba(31,27,23,0.04)]'
                          : 'border border-transparent text-text-primary/85 font-medium hover:bg-surface/60'
                        }`
                      }
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon size={17} className="shrink-0" />
                        {!isMini && <span className="truncate">{item.label}</span>}
                      </span>

                      {!isMini && item.badge && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E] font-mono text-[11px] font-medium shrink-0">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom Super Admin Status Card */}
        <div
          className={`mt-2 pt-2 shrink-0 w-full ${isMini ? 'flex justify-center' : ''
            }`}
        >
          {isMini ? (
            <NavLink
              to="/profile"
              onClick={() => isMobile && onCloseMobile?.()}
              title="Super Admin · My Profile & Settings"
              className="w-11 h-11 rounded-xl bg-surface border border-border flex items-center justify-center no-underline hover:border-primary/40 transition-colors"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" />
            </NavLink>
          ) : (
            <NavLink
              to="/profile"
              onClick={() => isMobile && onCloseMobile?.()}
              className={({ isActive }) =>
                `bg-surface border rounded-xl px-3.5 py-3 flex items-center justify-between no-underline transition-colors ${
                  isActive
                    ? 'border-primary'
                    : 'border-border hover:border-primary/40'
                }`
              }
            >
              <div>
                <div className="text-sm font-semibold text-text-primary leading-tight">
                  Super Admin
                </div>
                <div className="text-xs text-text-secondary mt-0.5">
                  My Profile &amp; Settings
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] shrink-0" />
            </NavLink>
          )}
        </div>
      </aside>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block sticky top-0 h-screen shrink-0">
        {sidebarContent(false)}
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-text-primary/40"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{sidebarContent(true)}</div>
        </div>
      )}
    </>
  );
}
