export function StatCard({ label, value, icon: Icon, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    slate: "bg-slate-100 text-slate-700",
    purple: "bg-violet-50 text-violet-700"
  };

  return (
    <div className="dashboard-card flex items-center justify-between gap-4 transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <p className="mt-2 text-3xl font-bold text-slate-950">{value ?? 0}</p>
      </div>
      {Icon ? (
        <div className={`rounded-lg p-3 ${tones[tone] || tones.blue}`}>
          <Icon className="h-6 w-6" />
        </div>
      ) : null}
    </div>
  );
}
