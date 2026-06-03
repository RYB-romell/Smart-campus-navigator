import { Link, Outlet } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <nav className="page-shell flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-navy-900">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy-700 text-white">
              <GraduationCap className="h-5 w-5" />
            </span>
            UB Navigator
          </Link>
          <div className="flex items-center gap-3">
            <Link className="text-sm font-medium text-slate-700 hover:text-navy-700" to="/login">Login</Link>
            <Link className="btn-primary" to="/register">
              Register
            </Link>
          </div>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
