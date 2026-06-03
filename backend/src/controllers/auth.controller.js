import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { supabase } from "../config/supabase.js";

const roleRedirects = {
  student: "/student/dashboard",
  lecturer: "/lecturer/dashboard",
  admin: "/admin/dashboard"
};

function signToken(user) {
  return jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
}

function publicUser(user) {
  return {
    id: user.id,
    fullName: user.full_name,
    email: user.email,
    role: user.role,
    status: user.status
  };
}

export async function register(req, res) {
  const { fullName, email, password, role = "student", accessCode } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({ message: "Full name, email, and password are required" });
  }

  if (role === "admin") {
    return res.status(403).json({ message: "Admin accounts cannot be registered publicly" });
  }

  if (!["student", "lecturer"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  if (role === "lecturer" && accessCode !== process.env.LECTURER_ACCESS_CODE) {
    return res.status(403).json({ message: "Invalid lecturer access code" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const { data, error } = await supabase
    .from("users")
    .insert({ full_name: fullName, email, password_hash: passwordHash, role })
    .select("id, full_name, email, role, status")
    .single();

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  const token = signToken(data);
  return res.status(201).json({ token, user: publicUser(data), redirectTo: roleRedirects[data.role] });
}

export async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const { data: user, error } = await supabase.from("users").select("*").eq("email", email).single();

  if (error || !user || user.status !== "active") {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const validPassword = await bcrypt.compare(password, user.password_hash);
  if (!validPassword) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = signToken(user);
  return res.json({
    token,
    redirectTo: roleRedirects[user.role],
    user: publicUser(user)
  });
}

export async function me(req, res) {
  const { data, error } = await supabase
    .from("users")
    .select("id, full_name, email, role, status, created_at")
    .eq("id", req.user.id)
    .single();

  if (error) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.json({ user: data, redirectTo: roleRedirects[data.role] });
}
