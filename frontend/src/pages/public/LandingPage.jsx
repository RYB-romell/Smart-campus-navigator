import { Link } from "react-router-dom";
import { BookOpen, CalendarCheck, MapPinned, Search, ShieldCheck } from "lucide-react";

export function LandingPage() {
  const features = [
    { icon: Search, title: "Search venues", text: "Find lecture halls and labs by name or availability." },
    { icon: BookOpen, title: "Search courses", text: "Look up course codes, lecturers, and schedule records." },
    { icon: CalendarCheck, title: "Check availability", text: "See whether a venue is free at a selected day and time." },
    { icon: MapPinned, title: "Campus view", text: "Navigate campus locations from one student-friendly interface." }
  ];

  return (
    <main>
      <section className="bg-navy-900 text-white">
        <div className="page-shell grid min-h-[560px] items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-3 inline-flex rounded-md bg-white/10 px-3 py-1 text-sm font-semibold uppercase text-navy-100">University of Buea</p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">UB Smart Campus Navigator</h1>
            <p className="mt-5 max-w-2xl text-lg text-navy-100">
              A professional portal for students, lecturers, and admins to manage schedules, venues, courses, and cancellations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-navy-900 shadow-sm transition hover:bg-blue-50" to="/register">Create account</Link>
              <Link className="rounded-md border border-navy-100 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10" to="/login">Login</Link>
            </div>
            <div className="mt-8 grid max-w-2xl gap-3 text-sm text-navy-100 sm:grid-cols-3">
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Role-secured</span>
              <span className="flex items-center gap-2"><CalendarCheck className="h-4 w-4" /> Timetable-aware</span>
              <span className="flex items-center gap-2"><MapPinned className="h-4 w-4" /> Campus-focused</span>
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/10 p-5">
            <div className="grid gap-3">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-lg bg-white p-4 text-slate-900">
                  <feature.icon className="mb-3 h-5 w-5 text-navy-700" />
                  <h2 className="font-semibold">{feature.title}</h2>
                  <p className="mt-1 text-sm text-slate-600">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
