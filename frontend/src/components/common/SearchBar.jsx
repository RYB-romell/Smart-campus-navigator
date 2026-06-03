import { Search } from "lucide-react";

export function SearchBar({ value, onChange, placeholder = "Search", list, name = "search" }) {
  return (
    <div className="flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm transition focus-within:border-navy-600 focus-within:ring-2 focus-within:ring-navy-100">
      <Search className="h-4 w-4 text-slate-400" />
      <input
        className="w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        list={list}
      />
    </div>
  );
}
