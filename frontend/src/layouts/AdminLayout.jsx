import { Outlet, useNavigate } from "react-router-dom";
import { BarChart3, BookOpen, CalendarDays, CalendarX, LayoutDashboard, LogOut, ShieldCheck, School, Users } from "lucide-react";
import { NavLinkItem } from "../components/common/NavLinkItem.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export function AdminLayout() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-[280px_1fr]">
      <aside className="bg-slate-950 px-4 py-5 text-white lg:min-h-screen">
        <div className="mb-6 flex items-center gap-3 px-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-violet-100 text-violet-700">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <div className="text-lg font-bold">Admin Console</div>
            <p className="text-xs font-medium uppercase text-slate-400">UB Navigator Control</p>
          </div>
        </div>
        <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          <NavLinkItem to="/admin/dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavLinkItem to="/admin/users" icon={Users} label="Users" />
          <NavLinkItem to="/admin/venues" icon={School} label="Venues" />
          <NavLinkItem to="/admin/courses" icon={BookOpen} label="Courses" />
          <NavLinkItem to="/admin/schedules" icon={CalendarDays} label="Schedules" />
          <NavLinkItem to="/admin/cancellations" icon={CalendarX} label="Cancellations" />
          <NavLinkItem to="/admin/reports" icon={BarChart3} label="Reports" />
        </nav>
        <div className="mt-6 hidden border-t border-white/10 px-3 pt-5 lg:block">
          <p className="text-sm font-semibold">{user?.fullName || "Admin"}</p>
          <p className="text-xs text-slate-400">{user?.email}</p>
          <button onClick={handleLogout} className="mt-4 flex items-center gap-2 rounded-md px-0 py-2 text-sm font-semibold text-slate-300 hover:text-white">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </aside>
      <main className="page-shell">
        <Outlet />
      </main>
    </div>
  );
}
