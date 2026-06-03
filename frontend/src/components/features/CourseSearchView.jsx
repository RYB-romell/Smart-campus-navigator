import { useState } from "react";
import { BookOpen, CalendarDays, Search } from "lucide-react";
import { coursesApi, schedulesApi } from "../../services/api.js";
import { DataTable } from "../common/DataTable.jsx";
import { EmptyState } from "../common/EmptyState.jsx";
import { ErrorNotice } from "../common/ErrorNotice.jsx";
import { PageHeader } from "../common/PageHeader.jsx";
import { SearchBar } from "../common/SearchBar.jsx";

export function CourseSearchView({ roleLabel }) {
  const [query, setQuery] = useState("");
  const [courses, setCourses] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function search(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    setSchedules([]);

    try {
      const courseResponse = await coursesApi.search(query);
      setCourses(courseResponse.data.courses || []);
      if (query.trim()) {
        const scheduleResponse = await schedulesApi.byCourse(query.trim());
        setSchedules(scheduleResponse.data.schedules || []);
      }
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to search courses");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHeader title="Course Search" eyebrow={roleLabel} />
      <ErrorNotice message={error} />
      <form onSubmit={search} className="mb-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <SearchBar
            value={query}
            onChange={(event) => setQuery(event.target.value.toUpperCase())}
            placeholder="Search course code, e.g. BCH401"
            name="courseCode"
          />
          <button className="btn-primary" type="submit">
            <Search className="h-4 w-4" />
            Search
          </button>
        </div>
        <p className="mt-3 text-xs text-slate-500">Search by course code to see matching course records and timetable entries.</p>
      </form>

      {courses.length ? (
        <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courses.slice(0, 6).map((course) => (
            <div key={course.id || course.course_code} className="dashboard-card">
              <div className="mb-3 inline-flex rounded-lg bg-blue-50 p-3 text-blue-700">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-950">{course.course_code}</h2>
              <p className="mt-1 text-sm text-slate-600">{course.course_name || "Course title not listed"}</p>
              <div className="mt-4 grid gap-2 text-xs text-slate-500">
                <p><span className="font-semibold text-slate-700">Faculty:</span> {course.faculty_school || "-"}</p>
                <p><span className="font-semibold text-slate-700">Department:</span> {course.department || "-"}</p>
                <p><span className="font-semibold text-slate-700">Program:</span> {course.program || "-"}</p>
              </div>
            </div>
          ))}
        </div>
      ) : !loading && query ? (
        <div className="mb-6">
          <EmptyState title="No course found" text="Try another course code or check the spelling." />
        </div>
      ) : null}

      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <div className="dashboard-card">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-700"><BookOpen className="h-5 w-5" /></div>
            <div>
              <p className="text-sm font-medium text-slate-500">Course matches</p>
              <p className="text-2xl font-bold text-slate-950">{courses.length}</p>
            </div>
          </div>
        </div>
        <div className="dashboard-card">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-emerald-50 p-3 text-emerald-700"><CalendarDays className="h-5 w-5" /></div>
            <div>
              <p className="text-sm font-medium text-slate-500">Schedule entries</p>
              <p className="text-2xl font-bold text-slate-950">{schedules.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        <section>
          <h2 className="mb-3 text-lg font-bold text-slate-950">Courses</h2>
          <DataTable
            loading={loading}
            rows={courses}
            columns={[
              { key: "course_code", label: "Code" },
              { key: "course_name", label: "Course" },
              { key: "course_level", label: "Level" },
              { key: "faculty_school", label: "Faculty" },
              { key: "department", label: "Department" },
              { key: "program", label: "Program" }
            ]}
          />
        </section>
        <section>
          <h2 className="mb-3 text-lg font-bold text-slate-950">Schedule Matches</h2>
          <DataTable
            loading={loading}
            rows={schedules}
            columns={[
              { key: "course_code", label: "Code" },
              { key: "day", label: "Day" },
              { key: "time_range", label: "Time" },
              { key: "venue_name", label: "Venue" },
              { key: "lecturer_name", label: "Lecturer" },
              { key: "semester", label: "Semester" }
            ]}
          />
        </section>
      </div>
    </>
  );
}
