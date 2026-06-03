import { PageHeader } from "../../components/common/PageHeader.jsx";
import { DataTable } from "../../components/common/DataTable.jsx";
import { ErrorNotice } from "../../components/common/ErrorNotice.jsx";
import { venuesApi } from "../../services/api.js";
import { useApiData } from "../../hooks/useApiData.js";

export function AdminVenues() {
  const { data, loading, error } = useApiData(async () => {
    const response = await venuesApi.list();
    return response.data.venues || [];
  }, []);

  return (
    <>
      <PageHeader title="Venues" eyebrow="Admin" />
      <ErrorNotice message={error} />
      <DataTable
        loading={loading}
        rows={data || []}
        columns={[
          { key: "venue_id", label: "Venue ID" },
          { key: "venue_name", label: "Venue" },
          { key: "building_guess", label: "Building" },
          { key: "room_type_guess", label: "Type" },
          { key: "capacity", label: "Capacity" },
          { key: "map_x", label: "Map X" },
          { key: "map_y", label: "Map Y" }
        ]}
      />
    </>
  );
}
