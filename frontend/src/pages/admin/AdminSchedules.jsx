import { PageHeader } from "../../components/common/PageHeader.jsx";
import { DataTable } from "../../components/common/DataTable.jsx";
import { ErrorNotice } from "../../components/common/ErrorNotice.jsx";
import { schedulesApi } from "../../services/api.js";
import { useApiData } from "../../hooks/useApiData.js";

export function AdminSchedules() {
  const { data, loading, error } = useApiData(async () => {
    const response = await schedulesApi.list();
    return response.data.schedules || [];
  }, []);

  return (
    <>
      <PageHeader title="Schedules" eyebrow="Admin" />
      <ErrorNotice message={error} />
      <DataTable
        loading={loading}
        rows={data || []}
        columns={[
          { key: "schedule_id", label: "Schedule ID" },
          { key: "course_code", label: "Course" },
          { key: "day", label: "Day" },
          { key: "time_range", label: "Time" },
          { key: "venue_name", label: "Venue" },
          { key: "lecturer_name", label: "Lecturer" },
          { key: "faculty_school", label: "Faculty" },
          { key: "semester", label: "Semester" }
        ]}
      />
    </>
  );
}
