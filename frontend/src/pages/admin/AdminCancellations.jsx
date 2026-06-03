import { useState } from "react";
import { CalendarX } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader.jsx";
import { DataTable } from "../../components/common/DataTable.jsx";
import { ErrorNotice } from "../../components/common/ErrorNotice.jsx";
import { StatusBadge } from "../../components/common/StatusBadge.jsx";
import { cancellationsApi } from "../../services/api.js";
import { useApiData } from "../../hooks/useApiData.js";

export function AdminCancellations() {
  const { data, loading, error, reload } = useApiData(async () => {
    const response = await cancellationsApi.list();
    return response.data.cancellations || [];
  }, []);
  const [form, setForm] = useState({ scheduleId: "", cancellationDate: "", reason: "" });
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState("");

  async function setStatus(row, status) {
    await cancellationsApi.updateStatus(row.id, status);
    reload();
  }

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function createCancellation(event) {
    event.preventDefault();
    setSubmitError("");
    setSuccess("");

    try {
      await cancellationsApi.create(form);
      setForm({ scheduleId: "", cancellationDate: "", reason: "" });
      setSuccess("Cancellation notice created.");
      reload();
    } catch (requestError) {
      setSubmitError(requestError.response?.data?.message || "Unable to create cancellation");
    }
  }

  return (
    <>
      <PageHeader title="Cancellations" eyebrow="Admin" />
      <ErrorNotice message={error || submitError} />
      {success ? <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">{success}</div> : null}
      <form onSubmit={createCancellation} className="mb-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-lg bg-amber-50 p-3 text-amber-700"><CalendarX className="h-5 w-5" /></div>
          <div>
            <h2 className="text-lg font-bold text-slate-950">Create cancellation notice</h2>
            <p className="text-sm text-slate-500">Admins can create notices and then approve or reject requests below.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <input className="field" name="scheduleId" value={form.scheduleId} onChange={updateField} placeholder="Schedule ID, e.g. SCH-00001" required />
          <input className="field" type="date" name="cancellationDate" value={form.cancellationDate} onChange={updateField} />
          <input className="field" name="reason" value={form.reason} onChange={updateField} placeholder="Reason" />
        </div>
        <button className="btn-primary mt-4" type="submit">Create cancellation</button>
      </form>
      <DataTable
        loading={loading}
        rows={data || []}
        columns={[
          { key: "schedule_id", label: "Schedule" },
          { key: "reason", label: "Reason" },
          { key: "cancellation_date", label: "Date" },
          { key: "status", label: "Status", render: (row) => <StatusBadge value={row.status} /> },
          {
            key: "actions",
            label: "Actions",
            render: (row) => (
              <div className="flex gap-2">
                <button onClick={() => setStatus(row, "approved")} className="rounded-md bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">Approve</button>
                <button onClick={() => setStatus(row, "rejected")} className="rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white">Reject</button>
              </div>
            )
          }
        ]}
      />
    </>
  );
}
