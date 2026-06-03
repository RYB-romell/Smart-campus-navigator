import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const redirectTo = await login(form);
      navigate(location.state?.from?.pathname || redirectTo, { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Login failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/70">
      <h1 className="text-3xl font-bold text-slate-950">Login</h1>
      <p className="mt-2 text-sm text-slate-600">Access your UB Navigator account.</p>
      <label className="mt-6 block text-sm font-medium text-slate-700">Email</label>
      <input className="field mt-2" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" required />
      <label className="mt-4 block text-sm font-medium text-slate-700">Password</label>
      <input className="field mt-2" name="password" type="password" value={form.password} onChange={updateField} placeholder="Password" required />
      {error ? <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p> : null}
      <button className="btn-primary mt-6 w-full" type="submit">Login</button>
      <p className="mt-4 text-center text-sm text-slate-600">
        New here? <Link className="font-semibold text-navy-700" to="/register">Register</Link>
      </p>
    </form>
  );
}
