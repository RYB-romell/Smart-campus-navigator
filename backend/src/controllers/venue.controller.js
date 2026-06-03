import { supabase } from "../config/supabase.js";
import { getVenueAvailability } from "../services/availability.service.js";

export async function listVenues(_req, res) {
  const { data, error } = await supabase.from("venues").select("*").order("venue_name", { ascending: true });
  return error ? res.status(400).json({ message: error.message }) : res.json({ venues: data });
}

export async function getVenueById(req, res) {
  const { data, error } = await supabase.from("venues").select("*").eq("id", req.params.id).single();
  return error ? res.status(404).json({ message: "Venue not found" }) : res.json({ venue: data });
}

export async function getVenueByName(req, res) {
  const { data, error } = await supabase.from("venues").select("*").ilike("venue_name", req.params.venueName).maybeSingle();
  return error || !data ? res.status(404).json({ message: "Venue not found" }) : res.json({ venue: data });
}

export async function getVenueStatus(req, res) {
  const { day, time } = req.query;
  if (!day || !time) {
    return res.status(400).json({ message: "day and time query parameters are required" });
  }

  const status = await getVenueAvailability(req.params.venueName, day, time);
  return res.json(status);
}
