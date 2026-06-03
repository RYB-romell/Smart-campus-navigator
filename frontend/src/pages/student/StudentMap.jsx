import { PageHeader } from "../../components/common/PageHeader.jsx";
import { DataTable } from "../../components/common/DataTable.jsx";
import { ErrorNotice } from "../../components/common/ErrorNotice.jsx";
import { GoogleMapCard } from "../../components/common/GoogleMapCard.jsx";
import { StatusBadge } from "../../components/common/StatusBadge.jsx";
import { useApiData } from "../../hooks/useApiData.js";
import { venuesApi } from "../../services/api.js";

export function StudentMap() {
  const { data, loading, error } = useApiData(async () => {
    const response = await venuesApi.list();
    return response.data.venues || [];
  }, []);

  const groups = groupVenues(data || []);

  return (
    <>
      <PageHeader title="Campus Map" eyebrow="Student" />
      <ErrorNotice message={error} />
      <div className="mb-6">
        <GoogleMapCard />
      </div>
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="dashboard-card">
          <h2 className="text-lg font-bold text-slate-950">Campus Area Groups</h2>
          <div className="mt-4 grid gap-3 text-sm text-slate-600">
            {groups.map((group) => (
              <div key={group.name} className="flex items-center justify-between rounded-md bg-slate-50 p-3">
                <span>{group.name}</span>
                <StatusBadge value="upcoming" />
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-bold text-slate-950">Venue Coordinates</h2>
          <DataTable
            loading={loading}
            rows={(data || []).slice(0, 12)}
            columns={[
              { key: "venue_name", label: "Venue" },
              { key: "building_guess", label: "Area" },
              { key: "room_type_guess", label: "Type" },
              { key: "map_x", label: "Map X" },
              { key: "map_y", label: "Map Y" }
            ]}
          />
        </div>
      </div>
    </>
  );
}

function groupVenues(venues) {
  const counts = new Map();
  for (const venue of venues) {
    const name = venue.building_guess || venue.room_type_guess || "Other campus areas";
    counts.set(name, (counts.get(name) || 0) + 1);
  }
  return Array.from(counts.entries()).map(([name, count]) => ({ name: `${name} (${count})` })).slice(0, 8);
}
