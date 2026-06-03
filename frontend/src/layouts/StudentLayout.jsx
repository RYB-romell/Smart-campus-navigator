import { Outlet, useNavigate } from "react-router-dom";
import { BookOpen, CalendarX, GraduationCap, LayoutDashboard, LogOut, Map, School } from "lucide-react";
import { NavLinkItem } from "../components/common/NavLinkItem.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export function StudentLayout() {
  return (
    <RoleLayout title="Student Portal">
      <NavLinkItem to="/student/dashboard" icon={LayoutDashboard} label="Dashboard" />
      <NavLinkItem to="/student/venues" icon={School} label="Venues" />
      <NavLinkItem to="/student/courses" icon={BookOpen} label="Courses" />
      <NavLinkItem to="/student/cancellations" icon={CalendarX} label="Cancellations" />
      <NavLinkItem to="/student/map" icon={Map} label="Campus Map" />
    </RoleLayout>
  );
}

function RoleLayout({ title, children }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="bg-navy-900 px-4 py-5 text-white lg:min-h-screen">
        <div className="mb-6 flex items-center gap-3 px-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-white text-navy-900">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div>
            <div className="text-lg font-bold">{title}</div>
            <p className="text-xs text-navy-100">Search and navigate campus</p>
          </div>
        </div>
        <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">{children}</nav>
        <div className="mt-6 hidden border-t border-white/10 px-3 pt-5 lg:block">
          <p className="text-sm font-semibold">{user?.fullName || "Student"}</p>
          <p className="text-xs text-navy-100">{user?.email}</p>
          <button onClick={handleLogout} className="mt-4 flex items-center gap-2 rounded-md px-0 py-2 text-sm font-semibold text-navy-100 hover:text-white">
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
