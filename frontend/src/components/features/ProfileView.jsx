import { Mail, Shield, UserCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { PageHeader } from "../common/PageHeader.jsx";
import { StatusBadge } from "../common/StatusBadge.jsx";

export function ProfileView() {
  const { user } = useAuth();

  return (
    <>
      <PageHeader title="Profile" eyebrow="Account" />
      <div className="dashboard-card max-w-2xl">
        <div className="mb-6 flex items-center gap-4">
          <div className="rounded-lg bg-navy-50 p-3 text-navy-700">
            <UserCircle className="h-8 w-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-950">{user?.fullName || "UB Navigator User"}</h2>
            <p className="text-sm text-slate-500">Personal account details</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <ProfileItem icon={Mail} label="Email" value={user?.email} />
          <ProfileItem icon={Shield} label="Role" value={user?.role} />
          <div>
            <p className="mb-2 text-sm font-semibold text-slate-500">Status</p>
            <StatusBadge value={user?.status} />
          </div>
        </div>
      </div>
    </>
  );
}

function ProfileItem({ icon: Icon, label, value }) {
  return (
    <div className="rounded-lg border border-slate-200 p-4">
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-500">
        <Icon className="h-4 w-4" /> {label}
      </div>
      <p className="font-semibold text-slate-900">{value || "-"}</p>
    </div>
  );
}
