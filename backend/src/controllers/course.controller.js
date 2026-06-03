import { supabase } from "../config/supabase.js";

export async function listCourses(_req, res) {
  const { data, error } = await supabase.from("courses").select("*").order("course_code");
  return error ? res.status(400).json({ message: error.message }) : res.json({ courses: data });
}

export async function searchCourses(req, res) {
  const code = req.query.code || "";
  if (!code) {
    return res.status(400).json({ message: "code query parameter is required" });
  }

  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .or(`course_code.ilike.%${code}%,course_name.ilike.%${code}%`)
    .order("course_code");
  return error ? res.status(400).json({ message: error.message }) : res.json({ courses: data });
}
