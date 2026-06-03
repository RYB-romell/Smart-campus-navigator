import { EmptyState } from "./EmptyState.jsx";
import { LoadingState } from "./LoadingState.jsx";

export function DataTable({ columns, rows, loading, emptyText = "No records found" }) {
  if (loading) {
    return <LoadingState label="Loading records..." />;
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="whitespace-nowrap px-4 py-3 text-left font-semibold text-slate-600">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows?.length ? (
              rows.map((row, index) => (
                <tr key={row.id || row.schedule_id || row.course_code || row.venue_name || index} className="hover:bg-slate-50">
                  {columns.map((column) => (
                    <td key={column.key} className="whitespace-nowrap px-4 py-3 text-slate-700">
                      {column.render ? column.render(row) : row[column.key] ?? "-"}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-4 py-8" colSpan={columns.length}>
                  <EmptyState title={emptyText} />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
