import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleToggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setCollapsed((prev) => !prev);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onLogout={() => navigate('/login')}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          title="Super Admin Workspace"
          collapsed={collapsed}
          onToggleSidebar={handleToggleSidebar}
        />

        <main className="flex-1 p-4 bg-background">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
