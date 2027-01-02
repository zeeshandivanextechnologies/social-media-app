import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBell, FiSearch, FiX } from 'react-icons/fi';
import { MdContrast } from 'react-icons/md';
import { RiMenuFoldLine, RiMenuUnfoldLine } from 'react-icons/ri';

interface HeaderProps {
  title?: string;
  collapsed?: boolean;
  onToggleSidebar?: () => void;
  onToggleTheme?: () => void;
}

export default function Header({
  title = 'Super Admin Workspace',
  collapsed = false,
  onToggleSidebar,
  onToggleTheme,
}: HeaderProps) {
  const navigate = useNavigate();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full bg-background border-b border-border font-body">
      <div className="h-[60px] px-3 md:px-4 flex items-center justify-between gap-2">
        {/* Left: Sidebar Toggle + Title + System Healthy Pill */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
            className="w-10 h-10 rounded-full border border-border bg-surface flex items-center justify-center shrink-0 cursor-pointer text-text-primary hover:bg-card transition-colors"
          >
            {collapsed ? (
              <RiMenuUnfoldLine size={18} />
            ) : (
              <RiMenuFoldLine size={18} />
            )}
          </button>

          <h1 className="m-0 text-base sm:text-lg font-semibold font-heading text-text-primary truncate">
            {title}
          </h1>

          <span className="hidden lg:inline-flex items-center px-3 py-1 rounded-full bg-[#DCFCE7] text-[#166534] font-mono text-xs font-medium shrink-0">
            System Healthy
          </span>
        </div>

        {/* Right: Search + Bell + Theme + Divider + Profile */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Desktop / Tablet Search */}
          <div className="hidden md:flex items-center gap-2.5 px-4 h-10 w-64 lg:w-72 rounded-full border border-border bg-surface focus-within:border-primary transition-colors">
            <FiSearch size={16} className="text-text-secondary shrink-0" />
            <input
              type="text"
              placeholder="Search users, reports, TXNs..."
              className="w-full border-none outline-none bg-transparent text-sm text-text-primary placeholder:text-text-secondary/70"
            />
          </div>

          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            aria-label="Search"
            className="md:hidden w-9 h-9 rounded-full border border-border bg-surface flex items-center justify-center cursor-pointer text-text-primary hover:bg-card transition-colors"
          >
            {mobileSearchOpen ? <FiX size={16} /> : <FiSearch size={16} />}
          </button>

          {/* Notifications Bell with unread dot */}
          <button
            type="button"
            aria-label="Notifications"
            className="relative w-9 h-9 rounded-full flex items-center justify-center cursor-pointer text-text-primary hover:bg-card transition-colors bg-transparent border-none"
          >
            <FiBell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-primary border-2 border-background" />
          </button>

          {/* Theme / Contrast Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer text-secondary hover:bg-card transition-colors bg-transparent border-none"
          >
            <MdContrast size={20} />
          </button>

          {/* Vertical Divider */}
          <div className="hidden sm:block h-8 w-px bg-border mx-1" />

          {/* Profile */}
          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="flex items-center gap-2.5 cursor-pointer bg-transparent border-none p-0 text-left"
          >
            <img
              src="https://i.pravatar.cc/80?img=47"
              alt="Olivia Martin"
              className="w-9 h-9 rounded-full object-cover border border-border shrink-0"
            />
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm font-semibold text-text-primary">
                Olivia Martin
              </span>
              <span className="text-xs font-mono text-text-secondary">
                olivia@kanso.social
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Expandable Mobile Search Bar */}
      {mobileSearchOpen && (
        <div className="md:hidden px-4 pb-3">
          <div className="flex items-center gap-2.5 px-4 h-10 rounded-full border border-border bg-surface focus-within:border-primary transition-colors">
            <FiSearch size={16} className="text-text-secondary shrink-0" />
            <input
              type="text"
              placeholder="Search users, reports, TXNs..."
              autoFocus
              className="w-full border-none outline-none bg-transparent text-sm text-text-primary placeholder:text-text-secondary/70"
            />
          </div>
        </div>
      )}
    </header>
  );
}
