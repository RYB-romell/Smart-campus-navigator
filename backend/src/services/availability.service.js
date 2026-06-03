import { supabase } from "../config/supabase.js";

export async function getVenueAvailability(venueName, day, time) {
  const { data: schedules, error } = await supabase
    .from("schedules")
    .select("*, cancellations(id, status)")
    .ilike("venue_name", venueName)
    .eq("day", day.toUpperCase())
    .lte("start_time", time)
    .gt("end_time", time);

  if (error) {
    return { venueName, day, time, status: "unknown", error: error.message };
  }

  const activeSchedule = schedules.find((schedule) => !schedule.cancellations?.some((item) => item.status === "approved"));

  return {
    venueName,
    day,
    time,
    status: activeSchedule ? "occupied" : "free",
    schedule: activeSchedule || null
  };
}
