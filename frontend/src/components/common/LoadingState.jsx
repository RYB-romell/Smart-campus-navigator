export function LoadingState({ label = "Loading..." }) {
  return (
    <div className="dashboard-card flex items-center gap-3 text-sm font-medium text-slate-600">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-200 border-t-navy-700" />
      {label}
    </div>
  );
}
