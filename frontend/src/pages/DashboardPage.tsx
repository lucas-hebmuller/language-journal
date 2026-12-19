import Navbar from "@/components/Navbar";
import { useDashboard } from "@/hooks/useDashboard";

function DashboardPage() {
  const { summary, isLoading } = useDashboard();

  let content;
  if (isLoading) content = <p>Loading dashboard...</p>;
  else if (summary.isError) content = <p className="field-error">Error loading dashboard.</p>;
  else if (!summary.data) content = <p>No dashboard data available.</p>;
  else
    content = (
      <div>
        <div className="stat-card">
          <span>Current streak</span>
          <strong>{summary.data.currentStreak} days</strong>
        </div>

        <div className="stat-card">
          <span>Total minutes this week</span>
          <strong>{summary.data.totalMinutesThisWeek} minutes</strong>
        </div>

        <div className="stat-card">
          <span>Total minutes this month</span>
          <strong>{summary.data.totalMinutesThisMonth} minutes</strong>
        </div>

        <div className="stat-card">
          <span>Total sessions</span>
          <strong>{summary.data.totalSessions} sessions</strong>
        </div>
      </div>
    );

  return (
    <div>
      <Navbar />
      <main className="main-content">{content}</main>
    </div>
  );
}

export default DashboardPage;
