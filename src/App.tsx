import { useState, type ReactElement } from "react";
import { Layout } from "./components/Layout";
import { DashboardPage } from "./pages/DashboardPage";
import { HistoryPage } from "./pages/HistoryPage";
import { LiveDrawPage } from "./pages/LiveDrawPage";
import { SettingsPage } from "./pages/SettingsPage";

export type AppPage = "dashboard" | "live" | "history" | "settings";

const pages: Record<AppPage, ReactElement> = {
  dashboard: <DashboardPage />,
  live: <LiveDrawPage />,
  history: <HistoryPage />,
  settings: <SettingsPage />,
};

export const App = () => {
  const [activePage, setActivePage] = useState<AppPage>("dashboard");

  return (
    <Layout activePage={activePage} onPageChange={setActivePage}>
      {pages[activePage]}
    </Layout>
  );
};

export default App;
