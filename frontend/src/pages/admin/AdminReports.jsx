import { PageHeader } from "../../components/common/PageHeader.jsx";
import { DataTable } from "../../components/common/DataTable.jsx";
import { ErrorNotice } from "../../components/common/ErrorNotice.jsx";
import { StatCard } from "../../components/common/StatCard.jsx";
import { adminApi } from "../../services/api.js";
import { useApiData } from "../../hooks/useApiData.js";
import { BarChart3, CalendarX, School, Users } from "lucide-react";

export function AdminReports() {
  const { data, loading, error } = useApiData(async () => {
    const [stats, activity] = await Promise.all([adminApi.stats(), adminApi.activity()]);
    return { stats: stats.data, activity: activity.data.activity || [] };
  }, []);

  return (
    <>
      <PageHeader title="Reports" eyebrow="Admin" />
      <ErrorNotice message={error} />
      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <StatCard label="Total users" value={data?.stats?.users} icon={Users} />
        <StatCard label="Total venues" value={data?.stats?.venues} icon={School} tone="green" />
        <StatCard label="Schedules" value={data?.stats?.schedules} icon={BarChart3} tone="amber" />
        <StatCard label="Cancellations" value={data?.stats?.cancellations} icon={CalendarX} tone="slate" />
      </div>
      <div className="dashboard-card mb-6">
        <h2 className="text-lg font-bold text-slate-950">System Summary</h2>
        <p className="mt-2 text-sm text-slate-600">
          Reports aggregate imported timetable data, registered users, venue records, and cancellation activity.
        </p>
      </div>
      <DataTable
        loading={loading}
        rows={data?.activity || []}
        columns={[
          { key: "action", label: "Activity" },
          { key: "created_at", label: "Date", render: (row) => row.created_at ? new Date(row.created_at).toLocaleString() : "-" },
          { key: "metadata", label: "Metadata", render: (row) => JSON.stringify(row.metadata || {}) }
        ]}
      />
    </>
  );
}
