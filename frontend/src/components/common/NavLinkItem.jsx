import { NavLink } from "react-router-dom";

export function NavLinkItem({ to, icon: Icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition",
          isActive ? "bg-navy-700 text-white" : "text-slate-200 hover:bg-navy-800 hover:text-white"
        ].join(" ")
      }
    >
      {Icon ? <Icon className="h-4 w-4" /> : null}
      <span>{label}</span>
    </NavLink>
  );
}
