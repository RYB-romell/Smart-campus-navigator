import { useMemo, useState } from "react";
import { CalendarClock, MapPinned } from "lucide-react";
import { schedulesApi, venuesApi } from "../../services/api.js";
import { DataTable } from "../common/DataTable.jsx";
import { EmptyState } from "../common/EmptyState.jsx";
import { ErrorNotice } from "../common/ErrorNotice.jsx";
import { PageHeader } from "../common/PageHeader.jsx";
import { SearchPanel } from "../common/SearchPanel.jsx";
import { SearchBar } from "../common/SearchBar.jsx";
import { StatusBadge } from "../common/StatusBadge.jsx";
import { useApiData } from "../../hooks/useApiData.js";

const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT"];

export function VenueSearchView({ roleLabel }) {
  const { data, loading, error } = useApiData(async () => {
    const response = await venuesApi.list();
    return response.data.venues || [];
  }, []);
  const [query, setQuery] = useState("");
  const [statusForm, setStatusForm] = useState({ venueName: "", day: "MON", time: "09:00" });
  const [statusResult, setStatusResult] = useState(null);
  const [venueSchedules, setVenueSchedules] = useState([]);
  const [statusError, setStatusError] = useState("");

  const venues = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return data || [];
    return (data || []).filter((venue) =>
      [venue.venue_name, venue.building_guess, venue.room_type_guess].some((value) => String(value || "").toLowerCase().includes(term))
    );
  }, [data, query]);

  async function checkStatus(event) {
    event.preventDefault();
    setStatusError("");
    setStatusResult(null);

    if (!statusForm.venueName.trim()) {
      setStatusError("Enter a venue name before checking availability.");
      return;
    }

    try {
      const [response, scheduleResponse] = await Promise.all([
        venuesApi.status(statusForm.venueName, statusForm.day, statusForm.time),
        schedulesApi.byVenue(statusForm.venueName)
      ]);
      setStatusResult(response.data);
      setVenueSchedules(scheduleResponse.data.schedules || []);
    } catch (requestError) {
      setStatusError(requestError.response?.data?.message || "Unable to check venue status");
    }
  }

  const weeklyRows = venueSchedules.filter((schedule) => schedule.day === statusForm.day);
  const nextClass = weeklyRows
    .filter((schedule) => schedule.start_time > statusForm.time)
    .sort((a, b) => String(a.start_time).localeCompare(String(b.start_time)))[0];

  return (
    <>
      <PageHeader title="Venue Availability" eyebrow={roleLabel} />
      <ErrorNotice message={error || statusError} />

      <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <div className="dashboard-card">
          <label className="text-sm font-semibold text-slate-700">Search venues</label>
          <div className="mt-2">
            <SearchBar
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by venue, building, or room type"
              list="venue-options"
            />
            <datalist id="venue-options">
              {(data || []).map((venue) => <option key={venue.id || venue.venue_name} value={venue.venue_name} />)}
            </datalist>
          </div>
          <p className="mt-3 text-xs text-slate-500">Tip: use the exact venue name in the availability form for the most precise result.</p>
        </div>

        <SearchPanel onSubmit={checkStatus}>
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              className="field"
              value={statusForm.venueName}
              onChange={(event) => setStatusForm((current) => ({ ...current, venueName: event.target.value }))}
              placeholder="AMPHI 150 E"
              list="venue-status-options"
            />
            <datalist id="venue-status-options">
              {(data || []).map((venue) => <option key={venue.id || venue.venue_name} value={venue.venue_name} />)}
            </datalist>
            <select
              className="field"
              value={statusForm.day}
              onChange={(event) => setStatusForm((current) => ({ ...current, day: event.target.value }))}
            >
              {days.map((day) => <option key={day}>{day}</option>)}
            </select>
            <input
              className="field"
              type="time"
              value={statusForm.time}
              onChange={(event) => setStatusForm((current) => ({ ...current, time: event.target.value }))}
            />
          </div>
          <button className="btn-primary" type="submit">
            Check status
          </button>
        </SearchPanel>
      </div>

      {statusResult ? (
        <div className="mb-6 grid gap-4 lg:grid-cols-3">
          <ResultCard title="Current status" icon={MapPinned}>
            <p className="text-sm font-semibold text-slate-900">{statusResult.venueName}</p>
            <p className="mt-1 text-sm text-slate-500">{statusResult.day} at {statusResult.time}</p>
            <div className="mt-4"><StatusBadge value={statusResult.status} /></div>
          </ResultCard>
          <ResultCard title="Current class" icon={CalendarClock}>
            {statusResult.schedule ? (
              <ScheduleSummary schedule={statusResult.schedule} />
            ) : (
              <EmptyState title="No class running" text="The selected venue appears free at this time." />
            )}
          </ResultCard>
          <ResultCard title="Next class" icon={CalendarClock}>
            {nextClass ? <ScheduleSummary schedule={nextClass} /> : <EmptyState title="No later class found" text="No later class appears in the selected day's venue schedule." />}
          </ResultCard>
        </div>
      ) : null}

      {venueSchedules.length ? (
        <div className="mb-6">
          <h2 className="mb-3 text-lg font-bold text-slate-950">Weekly schedule for selected venue</h2>
          <DataTable
            rows={venueSchedules}
            columns={[
              { key: "course_code", label: "Course" },
              { key: "day", label: "Day" },
              { key: "time_range", label: "Time" },
              { key: "lecturer_name", label: "Lecturer" },
              { key: "department", label: "Department" },
              { key: "program", label: "Program" }
            ]}
          />
        </div>
      ) : null}

      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-950">Venue directory</h2>
          <p className="text-sm text-slate-500">Browse imported venues and campus areas.</p>
        </div>
        <span className="text-sm font-semibold text-slate-500">{venues.length} results</span>
      </div>

      <DataTable
        loading={loading}
        rows={venues}
        columns={[
          { key: "venue_name", label: "Venue" },
          { key: "building_guess", label: "Building" },
          { key: "room_type_guess", label: "Type" },
          { key: "capacity", label: "Capacity" },
          { key: "description", label: "Description" }
        ]}
      />
    </>
  );
}

function ResultCard({ title, icon: Icon, children }) {
  return (
    <div className="dashboard-card">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-navy-700">
        {Icon ? <Icon className="h-4 w-4" /> : null}
        {title}
      </div>
      {children}
    </div>
  );
}

function ScheduleSummary({ schedule }) {
  return (
    <div>
      <p className="text-sm font-bold text-slate-950">{schedule.course_code}</p>
      <p className="mt-1 text-sm text-slate-600">{schedule.time_range || `${schedule.start_time}-${schedule.end_time}`}</p>
      <p className="mt-1 text-sm text-slate-500">{schedule.lecturer_name || "Lecturer not listed"}</p>
      <p className="mt-1 text-xs text-slate-500">{schedule.department || schedule.program || "-"}</p>
    </div>
  );
}
