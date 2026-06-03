import { Link } from "react-router-dom";

export function ActionCard({ to, icon: Icon, title, text, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    purple: "bg-violet-50 text-violet-700"
  };

  return (
    <Link to={to} className="dashboard-card group block transition hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-md">
      <div className={`mb-4 inline-flex rounded-lg p-3 ${tones[tone] || tones.blue}`}>
        {Icon ? <Icon className="h-5 w-5" /> : null}
      </div>
      <h3 className="text-base font-bold text-slate-950 group-hover:text-navy-700">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
    </Link>
  );
}
