import { useEffect } from "react";
import { SiteHeader } from "@/components/SiteChrome";
import DashboardCommand from "@/components/DashboardCommand";
import LiveDashboard from "@/components/LiveDashboard";

export default function Dashboard() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="camvory-site db-page">
      <SiteHeader />
      <div className="db-wrap">
        <header className="db-head">
          <h1>CAMVORY AI dashboard</h1>
          <p>All locations · cameras, alerts and store performance</p>
        </header>
        <LiveDashboard />
        <DashboardCommand />
      </div>
    </main>
  );
}
