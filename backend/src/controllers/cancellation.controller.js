import { supabase } from "../config/supabase.js";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function listCancellations(_req, res) {
  const { data, error } = await supabase.from("cancellations").select("*").order("created_at", { ascending: false });
  return error ? res.status(400).json({ message: error.message }) : res.json({ cancellations: data });
}

export async function createCancellation(req, res) {
  const { scheduleId, reason, cancellationDate } = req.body;
  if (!scheduleId) {
    return res.status(400).json({ message: "scheduleId is required" });
  }

  const scheduleQuery = supabase.from("schedules").select("id");
  const { data: schedule, error: scheduleError } = uuidPattern.test(scheduleId)
    ? await scheduleQuery.eq("id", scheduleId).maybeSingle()
    : await scheduleQuery.eq("schedule_id", scheduleId).maybeSingle();

  if (scheduleError || !schedule) {
    return res.status(404).json({ message: "Schedule not found" });
  }

  const { data, error } = await supabase
    .from("cancellations")
    .insert({ schedule_id: schedule.id, reason, cancellation_date: cancellationDate, requested_by: req.user.id })
    .select("*")
    .single();
  return error ? res.status(400).json({ message: error.message }) : res.status(201).json({ cancellation: data });
}

export async function updateCancellationStatus(req, res) {
  const { status } = req.body;
  if (!["pending", "approved", "rejected"].includes(status)) {
    return res.status(400).json({ message: "Invalid cancellation status" });
  }

  const { data, error } = await supabase.from("cancellations").update({ status }).eq("id", req.params.id).select("*").single();
  return error ? res.status(400).json({ message: error.message }) : res.json({ cancellation: data });
}
