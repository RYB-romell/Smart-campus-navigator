export function StatusBadge({ value }) {
  const normalized = String(value || "unknown").toLowerCase();
  const styles = {
    active: "bg-emerald-50 text-emerald-700",
    free: "bg-emerald-50 text-emerald-700",
    approved: "bg-emerald-50 text-emerald-700",
    occupied: "bg-red-50 text-red-700",
    suspended: "bg-red-50 text-red-700",
    rejected: "bg-red-50 text-red-700",
    cancelled: "bg-amber-50 text-amber-700",
    canceled: "bg-amber-50 text-amber-700",
    pending: "bg-amber-50 text-amber-700",
    upcoming: "bg-blue-50 text-blue-700",
    admin: "bg-violet-50 text-violet-700",
    lecturer: "bg-navy-50 text-navy-700",
    student: "bg-slate-100 text-slate-700",
    unknown: "bg-slate-100 text-slate-700"
  };

  return <span className={`badge ${styles[normalized] || styles.unknown}`}>{normalized}</span>;
}
