import { Inbox } from "lucide-react";

export function EmptyState({ title = "No records found", text = "Try adjusting the search or filters." }) {
  return (
    <div className="grid place-items-center rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center">
      <div className="rounded-lg bg-white p-3 text-slate-400 shadow-sm">
        <Inbox className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-sm font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 max-w-sm text-xs text-slate-500">{text}</p>
    </div>
  );
}
