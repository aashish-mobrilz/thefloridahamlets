import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layout/MainLayout';
import { HomePage } from '../pages/public/HomePage';
import { AboutPage } from '../pages/public/AboutPage';
import { NewsPage } from '../pages/public/NewsPage';
import { ResourcesPage } from '../pages/public/ResourcesPage';
import { DuesPage } from '../pages/public/DuesPage';
import { ContactPage } from '../pages/public/ContactPage';
import { BuzzPage } from '../pages/public/BuzzPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { InviteSetupPage } from '../pages/auth/InviteSetupPage';
import { UnauthorizedPage } from '../pages/auth/UnauthorizedPage';
import { FinancesPage } from '../pages/finances/FinancesPage';
import { ResidentPortalLayout } from '../pages/resident/ResidentPortalLayout';
import { ResidentDashboardPage } from '../pages/resident/ResidentDashboardPage';
import { ResidentLedgerPage } from '../pages/resident/ResidentLedgerPage';
import { ResidentArcPage } from '../pages/resident/ResidentArcPage';
import { ResidentEstoppelPage } from '../pages/resident/ResidentEstoppelPage';
import { ResidentPayPage } from '../pages/resident/ResidentPayPage';
import { ResidentFinancesPage } from '../pages/resident/ResidentFinancesPage';
import { AdminDemoLayout } from '../pages/admin-demo/AdminDemoLayout';
import { AdminOverviewPage } from '../pages/admin-demo/AdminOverviewPage';
import { AdminHomesPage } from '../pages/admin-demo/AdminHomesPage';
import { AdminResidentsPage } from '../pages/admin-demo/AdminResidentsPage';
import { AdminLedgerPage } from '../pages/admin-demo/AdminLedgerPage';
import { AdminArcPage } from '../pages/admin-demo/AdminArcPage';
import { AdminEstoppelPage } from '../pages/admin-demo/AdminEstoppelPage';
import { AdminFinancesPage } from '../pages/admin-demo/AdminFinancesPage';
import { AdminContentPage } from '../pages/admin-demo/AdminContentPage';
import { AdminPaymentsPage } from '../pages/admin-demo/AdminPaymentsPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news/:id" element={<NewsPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/dues" element={<DuesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/buzz" element={<BuzzPage />} />

        {/* Auth & Access Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/sign-in" element={<Navigate to="/login" replace />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/invite" element={<InviteSetupPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        {/* Protected Financial Postings */}
        <Route path="/finances" element={<FinancesPage />} />

        {/* Resident Portal */}
        <Route path="/portal" element={<ResidentPortalLayout />}>
          <Route index element={<ResidentDashboardPage />} />
          <Route path="ledger" element={<ResidentLedgerPage />} />
          <Route path="arc" element={<ResidentArcPage />} />
          <Route path="estoppel" element={<ResidentEstoppelPage />} />
          <Route path="pay" element={<ResidentPayPage />} />
          <Route path="finances" element={<ResidentFinancesPage />} />
        </Route>

        {/* Board / Admin Demo */}
        <Route path="/admin-demo" element={<AdminDemoLayout />}>
          <Route index element={<AdminOverviewPage />} />
          <Route path="homes" element={<AdminHomesPage />} />
          <Route path="residents" element={<AdminResidentsPage />} />
          <Route path="ledger" element={<AdminLedgerPage />} />
          <Route path="arc" element={<AdminArcPage />} />
          <Route path="estoppel" element={<AdminEstoppelPage />} />
          <Route path="finances" element={<AdminFinancesPage />} />
          <Route path="content" element={<AdminContentPage />} />
          <Route path="payments" element={<AdminPaymentsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
