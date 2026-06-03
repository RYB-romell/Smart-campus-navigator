import { BookOpen, CalendarDays, CalendarX, ClipboardList, MapPinned, Search, School, Users } from "lucide-react";
import { adminApi, cancellationsApi, coursesApi, schedulesApi, usersApi, venuesApi } from "../../services/api.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { ActionCard } from "../common/ActionCard.jsx";
import { DataTable } from "../common/DataTable.jsx";
import { ErrorNotice } from "../common/ErrorNotice.jsx";
import { GoogleMapCard } from "../common/GoogleMapCard.jsx";
import { PageHeader } from "../common/PageHeader.jsx";
import { StatCard } from "../common/StatCard.jsx";
import { StatusBadge } from "../common/StatusBadge.jsx";
import { useApiData } from "../../hooks/useApiData.js";

export function StudentDashboardView() {
  const { user } = useAuth();
  const { data, loading, error } = useApiData(async () => {
    const [today, cancellations, venues, courses] = await Promise.all([schedulesApi.today(), cancellationsApi.list(), venuesApi.list(), coursesApi.list()]);
    return {
      today: today.data.schedules || [],
      cancellations: cancellations.data.cancellations || [],
      venues: venues.data.venues || [],
      courses: courses.data.courses || []
    };
  }, []);

  return (
    <>
      <PageHeader title="Student Dashboard" eyebrow="Student" />
      <ErrorNotice message={error} />
      <WelcomeCard
        title={`Welcome${user?.fullName ? `, ${user.fullName.split(" ")[0]}` : ""}`}
        text="Search venues, check course schedules, and keep track of class cancellations from one student workspace."
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ActionCard to="/student/venues" icon={Search} title="Search Venue" text="Check lecture halls, labs, and current availability." />
        <ActionCard to="/student/courses" icon={BookOpen} title="Search Course" text="Find course schedules by code and department." tone="green" />
        <ActionCard to="/student/cancellations" icon={CalendarX} title="View Cancellations" text="See class notices and approved cancellations." tone="amber" />
        <ActionCard to="/student/map" icon={MapPinned} title="Open Campus Map" text="Locate University of Buea and campus areas." tone="purple" />
      </div>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total venues" value={data?.venues?.length} icon={School} tone="green" />
        <StatCard label="Total courses" value={data?.courses?.length} icon={BookOpen} />
        <StatCard label="Today's classes" value={data?.today?.length} icon={CalendarDays} />
        <StatCard label="Cancelled classes" value={data?.cancellations?.filter((item) => item.status === "approved").length} icon={CalendarX} tone="amber" />
      </div>
      <div className="mb-6">
        <GoogleMapCard />
      </div>
      <SectionTitle title="Today's Class Preview" text="A quick look at scheduled classes for today." />
      <DataTable loading={loading} rows={(data?.today || []).slice(0, 8)} columns={scheduleColumns} emptyText="No classes scheduled for today" />
    </>
  );
}

export function LecturerDashboardView() {
  const { user } = useAuth();
  const { data, loading, error } = useApiData(async () => {
    const [today, cancellations, courses] = await Promise.all([schedulesApi.today(), cancellationsApi.list(), coursesApi.list()]);
    return {
      today: today.data.schedules || [],
      cancellations: cancellations.data.cancellations || [],
      courses: courses.data.courses || []
    };
  }, []);

  return (
    <>
      <PageHeader title="Lecturer Dashboard" eyebrow="Lecturer" />
      <ErrorNotice message={error} />
      <WelcomeCard
        title={`Welcome${user?.fullName ? `, ${user.fullName.split(" ")[0]}` : ""}`}
        text="Manage venue checks, course schedule lookups, and cancellation requests from your lecturer workspace."
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ActionCard to="/lecturer/venues" icon={School} title="Check venue availability" text="Confirm whether a venue is free for a selected day and time." />
        <ActionCard to="/lecturer/courses" icon={BookOpen} title="Search course schedule" text="Find course timetable entries by course code." tone="green" />
        <ActionCard to="/lecturer/cancellations" icon={CalendarX} title="Cancel class" text="Submit a cancellation request for a schedule." tone="amber" />
        <ActionCard to="/lecturer/cancellations" icon={ClipboardList} title="Cancellation history" text="Review pending, approved, and rejected requests." tone="purple" />
      </div>
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <StatCard label="Today's schedule" value={data?.today?.length} icon={CalendarDays} />
        <StatCard label="Course records" value={data?.courses?.length} icon={BookOpen} tone="green" />
        <StatCard label="Cancellation requests" value={data?.cancellations?.length} icon={CalendarX} tone="amber" />
      </div>
      <SectionTitle title="Recent Cancellations" text="Latest cancellation notices visible to your role." />
      <DataTable loading={loading} rows={(data?.cancellations || []).slice(0, 6)} columns={cancellationColumns} />
      <div className="mt-6">
        <SectionTitle title="Today's Schedule" text="Operational preview of today's timetable records." />
      </div>
      <DataTable loading={loading} rows={data?.today || []} columns={scheduleColumns} />
    </>
  );
}

export function AdminDashboardView() {
  const { data, loading, error } = useApiData(async () => {
    const [stats, activity, users] = await Promise.all([adminApi.stats(), adminApi.activity(), usersApi.list()]);
    const userRows = users.data.users || [];
    return {
      stats: stats.data,
      activity: activity.data.activity || [],
      users: userRows,
      students: userRows.filter((item) => item.role === "student").length,
      lecturers: userRows.filter((item) => item.role === "lecturer").length
    };
  }, []);

  return (
    <>
      <PageHeader title="Admin Dashboard" eyebrow="Admin" />
      <ErrorNotice message={error} />
      <WelcomeCard title="Admin Control Center" text="Monitor users, timetable data, venues, cancellations, and system activity from one management view." />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ActionCard to="/admin/users" icon={Users} title="Manage users" text="Review accounts and update user status." tone="purple" />
        <ActionCard to="/admin/schedules" icon={CalendarDays} title="Review schedules" text="Browse imported timetable records." />
        <ActionCard to="/admin/cancellations" icon={CalendarX} title="Approve cancellations" text="Process lecturer cancellation requests." tone="amber" />
        <ActionCard to="/admin/reports" icon={ClipboardList} title="Open reports" text="View activity and summary reports." tone="green" />
      </div>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-7">
        <StatCard label="Total users" value={data?.stats?.users} icon={Users} tone="purple" />
        <StatCard label="Students" value={data?.students} icon={Users} />
        <StatCard label="Lecturers" value={data?.lecturers} icon={Users} tone="slate" />
        <StatCard label="Venues" value={data?.stats?.venues} icon={School} tone="green" />
        <StatCard label="Courses" value={data?.stats?.courses} icon={BookOpen} tone="amber" />
        <StatCard label="Schedules" value={data?.stats?.schedules} icon={CalendarDays} />
        <StatCard label="Cancellations" value={data?.stats?.cancellations} icon={CalendarX} tone="slate" />
      </div>
      <SectionTitle title="Recent Activity" text="Latest administrative and import activity." />
      <DataTable
        loading={loading}
        rows={data?.activity || []}
        columns={[
          { key: "action", label: "Activity" },
          { key: "created_at", label: "Date", render: (row) => formatDate(row.created_at) },
          { key: "metadata", label: "Metadata", render: (row) => JSON.stringify(row.metadata || {}) }
        ]}
        emptyText="No activity recorded yet"
      />
    </>
  );
}

export const scheduleColumns = [
  { key: "course_code", label: "Course" },
  { key: "day", label: "Day" },
  { key: "time_range", label: "Time" },
  { key: "venue_name", label: "Venue" },
  { key: "lecturer_name", label: "Lecturer" },
  { key: "department", label: "Department" }
];

export const cancellationColumns = [
  { key: "schedule_id", label: "Schedule" },
  { key: "reason", label: "Reason" },
  { key: "cancellation_date", label: "Date" },
  { key: "status", label: "Status", render: (row) => <StatusBadge value={row.status} /> },
  { key: "created_at", label: "Requested", render: (row) => formatDate(row.created_at) }
];

export function formatDate(value) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString();
}

function WelcomeCard({ title, text }) {
  return (
    <section className="mb-6 overflow-hidden rounded-lg border border-navy-100 bg-white shadow-sm">
      <div className="bg-[linear-gradient(135deg,#0b1f4d,#155eef)] p-6 text-white">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-blue-50">{text}</p>
      </div>
    </section>
  );
}

function SectionTitle({ title, text }) {
  return (
    <div className="mb-3">
      <h2 className="text-lg font-bold text-slate-950">{title}</h2>
      {text ? <p className="mt-1 text-sm text-slate-500">{text}</p> : null}
    </div>
  );
}
