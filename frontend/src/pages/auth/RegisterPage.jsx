import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    role: "student",
    accessCode: "",
    password: ""
  });
  const [error, setError] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const redirectTo = await register(form);
      navigate(redirectTo, { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Registration failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/70">
      <h1 className="text-3xl font-bold text-slate-950">Register</h1>
      <p className="mt-2 text-sm text-slate-600">Students register freely. Lecturers must provide the access code.</p>
      <label className="mt-6 block text-sm font-medium text-slate-700">Full name</label>
      <input className="field mt-2" name="fullName" type="text" value={form.fullName} onChange={updateField} placeholder="Full name" required />
      <label className="mt-4 block text-sm font-medium text-slate-700">Email</label>
      <input className="field mt-2" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" required />
      <label className="mt-4 block text-sm font-medium text-slate-700">Role</label>
      <select className="field mt-2" name="role" value={form.role} onChange={updateField}>
        <option value="student">Student</option>
        <option value="lecturer">Lecturer</option>
      </select>
      <label className="mt-4 block text-sm font-medium text-slate-700">Lecturer access code</label>
      <input className="field mt-2" name="accessCode" type="text" value={form.accessCode} onChange={updateField} placeholder="Required for lecturers" />
      <label className="mt-4 block text-sm font-medium text-slate-700">Password</label>
      <input className="field mt-2" name="password" type="password" value={form.password} onChange={updateField} placeholder="Password" required />
      {error ? <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p> : null}
      <button className="btn-primary mt-6 w-full" type="submit">Create account</button>
    </form>
  );
}
