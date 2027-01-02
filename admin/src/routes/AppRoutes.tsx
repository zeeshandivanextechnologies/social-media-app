import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AdminLayout from '../components/layout/AdminLayout';
import Dashboard from '../pages/Dashboard';
import Login from '../pages/Login';
import UserManagement from '../pages/UserManagement';
import UserProfileDetail from '../pages/UserProfileDetail';
import ContentManagement from '../pages/ContentManagement';
import PlatformAnalytics from '../pages/PlatformAnalytics';
import AuditLogs from '../pages/AuditLogs';
import MediaStorage from '../pages/MediaStorage';
import PaymentFinance from '../pages/PaymentFinance';
import AdminProfile from '../pages/AdminProfile';
import AppReleases from '../pages/AppReleases';
import LegalCompliance from '../pages/LegalCompliance';
import ApiIntegrations from '../pages/ApiIntegrations';
import DatabaseBackups from '../pages/DatabaseBackups';
import AdManagement from '../pages/AdManagement';
import AiRecSys from '../pages/AiRecSys';
import CreatorsManagement from '../pages/CreatorsManagement';

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="p-6 bg-surface border border-border rounded-2xl">
      <h2 className="m-0 text-xl font-heading font-semibold text-text-primary">
        {title}
      </h2>
      <p className="text-text-secondary mt-2 text-sm">
        Kanso Super Admin — {title} page
      </p>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<PlatformAnalytics />} />
          <Route path="/users" element={<UserManagement />} />
          <Route path="/users/:id" element={<UserProfileDetail />} />
          <Route path="/creators" element={<CreatorsManagement />} />
          <Route
            path="/verification"
            element={<PlaceholderPage title="Verification" />}
          />
          <Route path="/content" element={<ContentManagement />} />
          <Route path="/media-storage" element={<MediaStorage />} />
          <Route path="/moderation" element={<PlaceholderPage title="Moderation" />} />
          <Route
            path="/communities"
            element={<PlaceholderPage title="Communities" />}
          />
          <Route
            path="/live-streams"
            element={<PlaceholderPage title="Live Streams" />}
          />
          <Route
            path="/explore"
            element={<PlaceholderPage title="Explore Curation" />}
          />


          <Route
            path="/monetization"
            element={<PlaceholderPage title="Monetization" />}
          />
          <Route path="/finance" element={<PaymentFinance />} />
          <Route path="/ads" element={<AdManagement />} />
          <Route path="/campaigns" element={<PlaceholderPage title="Campaigns" />} />
          <Route path="/ai-recsys" element={<AiRecSys />} />
          <Route
            path="/support"
            element={<PlaceholderPage title="Support Tickets" />}
          />
          <Route path="/roles" element={<PlaceholderPage title="Roles & RBAC" />} />
          <Route path="/security" element={<PlaceholderPage title="Security & Access" />} />
          <Route path="/audit-logs" element={<AuditLogs />} />
          <Route path="/database" element={<DatabaseBackups />} />
          <Route path="/integrations" element={<ApiIntegrations />} />
          <Route path="/releases" element={<AppReleases />} />
          <Route path="/legal" element={<LegalCompliance />} />
          <Route path="/profile" element={<AdminProfile />} />
          <Route
            path="/system-health"
            element={<PlaceholderPage title="System Health" />}
          />
          <Route
            path="/settings"
            element={<PlaceholderPage title="Platform Settings" />}
          />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
