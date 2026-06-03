import { supabase } from "../config/supabase.js";

export async function getStats(_req, res) {
  const [users, venues, courses, schedules, cancellations] = await Promise.all([
    supabase.from("users").select("id", { count: "exact", head: true }),
    supabase.from("venues").select("id", { count: "exact", head: true }),
    supabase.from("courses").select("id", { count: "exact", head: true }),
    supabase.from("schedules").select("id", { count: "exact", head: true }),
    supabase.from("cancellations").select("id", { count: "exact", head: true })
  ]);

  const failed = [users, venues, courses, schedules, cancellations].find((result) => result.error);
  if (failed) {
    return res.status(400).json({ message: failed.error.message });
  }

  return res.json({
    users: users.count || 0,
    venues: venues.count || 0,
    courses: courses.count || 0,
    schedules: schedules.count || 0,
    cancellations: cancellations.count || 0
  });
}

export async function getActivity(_req, res) {
  const { data, error } = await supabase.from("activity_log").select("*").order("created_at", { ascending: false }).limit(25);
  return error ? res.status(400).json({ message: error.message }) : res.json({ activity: data });
}
