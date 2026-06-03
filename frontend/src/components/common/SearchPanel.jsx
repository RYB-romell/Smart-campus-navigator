export function SearchPanel({ children, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="mb-6 grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto]">
      {children}
    </form>
  );
}
