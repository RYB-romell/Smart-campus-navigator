import { Link, Outlet } from "react-router-dom";
import { BookOpen, CalendarCheck, GraduationCap, MapPinned } from "lucide-react";

export function AuthLayout() {
  const features = [
    { icon: MapPinned, text: "Find campus venues faster" },
    { icon: BookOpen, text: "Search course schedules" },
    { icon: CalendarCheck, text: "Track cancellations and updates" }
  ];

  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-[0.9fr_1.1fr]">
      <aside className="hidden overflow-hidden bg-navy-900 px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="flex items-center gap-3 text-xl font-bold">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-white text-navy-900">
            <GraduationCap className="h-6 w-6" />
          </span>
          UB Smart Campus Navigator
        </Link>
        <div>
          <p className="mb-4 text-sm font-semibold uppercase text-navy-100">University of Buea</p>
          <h1 className="max-w-md text-4xl font-bold leading-tight">Find venues, courses, schedules, and cancellations faster.</h1>
          <div className="mt-8 grid gap-3">
            {features.map((feature) => (
              <div key={feature.text} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/10 p-3 text-sm font-medium text-navy-50">
                <feature.icon className="h-5 w-5" />
                {feature.text}
              </div>
            ))}
          </div>
        </div>
        <p className="text-sm text-navy-100">Built for students, lecturers, and administrators.</p>
      </aside>
      <main className="flex min-h-screen items-center justify-center px-4 py-10">
        <Outlet />
      </main>
    </div>
  );
}
