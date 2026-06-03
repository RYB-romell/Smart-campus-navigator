import { supabase } from "../config/supabase.js";

export async function listUsers(_req, res) {
  const { data, error } = await supabase.from("users").select("id, full_name, email, role, status, created_at").order("created_at", { ascending: false });
  return error ? res.status(400).json({ message: error.message }) : res.json({ users: data });
}

export async function getUserById(req, res) {
  const { data, error } = await supabase.from("users").select("id, full_name, email, role, status, created_at").eq("id", req.params.id).single();
  return error ? res.status(404).json({ message: "User not found" }) : res.json({ user: data });
}

export async function updateUserStatus(req, res) {
  const { status } = req.body;
  if (!["active", "suspended"].includes(status)) {
    return res.status(400).json({ message: "Invalid user status" });
  }

  const { data, error } = await supabase.from("users").update({ status }).eq("id", req.params.id).select("id, full_name, email, role, status").single();
  return error ? res.status(400).json({ message: error.message }) : res.json({ user: data });
}
