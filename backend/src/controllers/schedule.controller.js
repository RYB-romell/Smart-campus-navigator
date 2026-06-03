import { supabase } from "../config/supabase.js";

export async function listSchedules(_req, res) {
  const { data, error } = await supabase
    .from("schedules")
    .select("*")
    .order("day_order", { ascending: true })
    .order("start_time", { ascending: true });
  return error ? res.status(400).json({ message: error.message }) : res.json({ schedules: data });
}

export async function getTodaySchedules(_req, res) {
  const day = new Date().toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
  const { data, error } = await supabase.from("schedules").select("*").eq("day", day).order("start_time");
  return error ? res.status(400).json({ message: error.message }) : res.json({ day, schedules: data });
}

export async function getVenueSchedules(req, res) {
  const { data, error } = await supabase
    .from("schedules")
    .select("*")
    .ilike("venue_name", req.params.venueName)
    .order("day_order", { ascending: true })
    .order("start_time", { ascending: true });
  return error ? res.status(400).json({ message: error.message }) : res.json({ schedules: data });
}

export async function getCourseSchedules(req, res) {
  const { data, error } = await supabase
    .from("schedules")
    .select("*")
    .ilike("course_code", req.params.courseCode)
    .order("day_order", { ascending: true })
    .order("start_time", { ascending: true });
  return error ? res.status(400).json({ message: error.message }) : res.json({ schedules: data });
}
