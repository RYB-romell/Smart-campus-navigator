import { Outlet, useNavigate } from "react-router-dom";
import { BookOpen, BriefcaseBusiness, CalendarX, LayoutDashboard, LogOut, School, UserCircle } from "lucide-react";
import { NavLinkItem } from "../components/common/NavLinkItem.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export function LecturerLayout() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-[280px_1fr]">
      <aside className="bg-navy-900 px-4 py-5 text-white lg:min-h-screen">
        <div className="mb-6 flex items-center gap-3 px-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-white text-navy-900">
            <BriefcaseBusiness className="h-5 w-5" />
          </span>
          <div>
            <div className="text-lg font-bold">Lecturer Workspace</div>
            <p className="text-xs text-navy-100">Operational tools</p>
          </div>
        </div>
        <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          <NavLinkItem to="/lecturer/dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavLinkItem to="/lecturer/venues" icon={School} label="Check venues" />
          <NavLinkItem to="/lecturer/courses" icon={BookOpen} label="Course schedules" />
          <NavLinkItem to="/lecturer/cancellations" icon={CalendarX} label="Cancel class" />
          <NavLinkItem to="/lecturer/profile" icon={UserCircle} label="Profile" />
        </nav>
        <div className="mt-6 hidden border-t border-white/10 px-3 pt-5 lg:block">
          <p className="text-sm font-semibold">{user?.fullName || "Lecturer"}</p>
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
