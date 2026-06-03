import { PageHeader } from "../../components/common/PageHeader.jsx";
import { DataTable } from "../../components/common/DataTable.jsx";
import { ErrorNotice } from "../../components/common/ErrorNotice.jsx";
import { StatusBadge } from "../../components/common/StatusBadge.jsx";
import { usersApi } from "../../services/api.js";
import { useApiData } from "../../hooks/useApiData.js";

export function AdminUsers() {
  const { data, loading, error, reload } = useApiData(async () => {
    const response = await usersApi.list();
    return response.data.users || [];
  }, []);

  async function updateStatus(user, status) {
    await usersApi.updateStatus(user.id, status);
    reload();
  }

  return (
    <>
      <PageHeader title="Users" eyebrow="Admin" />
      <ErrorNotice message={error} />
      <DataTable
        loading={loading}
        rows={data || []}
        columns={[
          { key: "full_name", label: "Name" },
          { key: "email", label: "Email" },
          { key: "role", label: "Role" },
          { key: "status", label: "Status", render: (row) => <StatusBadge value={row.status} /> },
          {
            key: "actions",
            label: "Actions",
            render: (row) => (
              <button
                onClick={() => updateStatus(row, row.status === "active" ? "suspended" : "active")}
                className="rounded-md border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {row.status === "active" ? "Suspend" : "Activate"}
              </button>
            )
          }
        ]}
      />
    </>
  );
}
