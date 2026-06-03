import { useState } from "react";
import { CalendarX, Filter } from "lucide-react";
import { cancellationsApi } from "../../services/api.js";
import { DataTable } from "../common/DataTable.jsx";
import { ErrorNotice } from "../common/ErrorNotice.jsx";
import { PageHeader } from "../common/PageHeader.jsx";
import { SearchBar } from "../common/SearchBar.jsx";
import { cancellationColumns } from "./DashboardView.jsx";
import { useApiData } from "../../hooks/useApiData.js";

export function CancellationListView({ roleLabel }) {
  const { data, loading, error } = useApiData(async () => {
    const response = await cancellationsApi.list();
    return response.data.cancellations || [];
  }, []);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const rows = (data || []).filter((item) => {
    const text = `${item.reason || ""} ${item.status || ""} ${item.schedule_id || ""}`.toLowerCase();
    const matchesQuery = !query || text.includes(query.toLowerCase());
    const matchesStatus = status === "all" || item.status === status;
    return matchesQuery && matchesStatus;
  });

  return (
    <>
      <PageHeader title="Cancellations" eyebrow={roleLabel} />
      <ErrorNotice message={error} />
      <CancellationFilters query={query} setQuery={setQuery} status={status} setStatus={setStatus} />
      <DataTable loading={loading} rows={rows} columns={cancellationColumns} />
    </>
  );
}

export function LecturerCancellationView({ roleLabel = "Lecturer" }) {
  const { data, loading, error, reload } = useApiData(async () => {
    const response = await cancellationsApi.list();
    return response.data.cancellations || [];
  }, []);
  const [form, setForm] = useState({ scheduleId: "", cancellationDate: "", reason: "" });
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setSubmitError("");
    setSuccess("");

    try {
      await cancellationsApi.create(form);
      setForm({ scheduleId: "", cancellationDate: "", reason: "" });
      setSuccess("Cancellation request submitted.");
      reload();
    } catch (requestError) {
      setSubmitError(requestError.response?.data?.message || "Unable to create cancellation");
    }
  }

  const rows = (data || []).filter((item) => {
    const text = `${item.reason || ""} ${item.status || ""} ${item.schedule_id || ""}`.toLowerCase();
    const matchesQuery = !query || text.includes(query.toLowerCase());
    const matchesStatus = status === "all" || item.status === status;
    return matchesQuery && matchesStatus;
  });

  return (
    <>
      <PageHeader title="Manage Cancellations" eyebrow={roleLabel} />
      <ErrorNotice message={error || submitError} />
      {success ? <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">{success}</div> : null}
      <form onSubmit={submit} className="mb-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-lg bg-amber-50 p-3 text-amber-700"><CalendarX className="h-5 w-5" /></div>
          <div>
            <h2 className="text-lg font-bold text-slate-950">Create cancellation notice</h2>
            <p className="text-sm text-slate-500">Submit a request by schedule ID. Admin approval controls the final status.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="text-sm font-semibold text-slate-700">Schedule ID</label>
            <input className="field mt-2" name="scheduleId" value={form.scheduleId} onChange={updateField} placeholder="SCH-00001" required />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Date</label>
            <input className="field mt-2" type="date" name="cancellationDate" value={form.cancellationDate} onChange={updateField} />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Reason</label>
            <input className="field mt-2" name="reason" value={form.reason} onChange={updateField} placeholder="Reason for cancellation" />
          </div>
        </div>
        <button className="btn-primary mt-4" type="submit">Submit cancellation</button>
      </form>
      <CancellationFilters query={query} setQuery={setQuery} status={status} setStatus={setStatus} />
      <DataTable loading={loading} rows={rows} columns={cancellationColumns} />
    </>
  );
}

function CancellationFilters({ query, setQuery, status, setStatus }) {
  return (
    <div className="mb-4 grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_220px]">
      <SearchBar value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search cancellations" />
      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-slate-400" />
        <select className="field" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>
    </div>
  );
}
