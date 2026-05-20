import { DashboardPage } from "../pages/DashboardPage";
import { PatientsPage } from "../pages/PatientsPage";
import { AppointmentsPage } from "../pages/AppointmentsPage";
import { PrescriptionsPage } from "../pages/PrescriptionsPage";
import { LabReportsPage } from "../pages/LabReportsPage";
import { AnalyticsPage } from "../pages/AnalyticsPage";
import { ReportsPage } from "../pages/ReportsPage";
import { PerformancePage } from "../pages/PerformancePage";
import { EarningsPage } from "../pages/EarningsPage";

/**
 * Route configuration for the dashboard application.
 * Each route maps to a page component.
 */
export const routes = [
  { path: "/", element: <DashboardPage />, index: true },
  { path: "patients", element: <PatientsPage /> },
  { path: "appointments", element: <AppointmentsPage /> },
  { path: "prescriptions", element: <PrescriptionsPage /> },
  { path: "lab-reports", element: <LabReportsPage /> },
  { path: "analytics", element: <AnalyticsPage /> },
  { path: "reports", element: <ReportsPage /> },
  { path: "performance", element: <PerformancePage /> },
  { path: "earnings", element: <EarningsPage /> },
];
