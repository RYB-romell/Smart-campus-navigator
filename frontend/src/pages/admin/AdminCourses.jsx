import { PageHeader } from "../../components/common/PageHeader.jsx";
import { DataTable } from "../../components/common/DataTable.jsx";
import { ErrorNotice } from "../../components/common/ErrorNotice.jsx";
import { coursesApi } from "../../services/api.js";
import { useApiData } from "../../hooks/useApiData.js";

export function AdminCourses() {
  const { data, loading, error } = useApiData(async () => {
    const response = await coursesApi.list();
    return response.data.courses || [];
  }, []);

  return (
    <>
      <PageHeader title="Courses" eyebrow="Admin" />
      <ErrorNotice message={error} />
      <DataTable
        loading={loading}
        rows={data || []}
        columns={[
          { key: "course_id", label: "Course ID" },
          { key: "course_code", label: "Code" },
          { key: "course_name", label: "Name" },
          { key: "course_level", label: "Level" },
          { key: "faculty_school", label: "Faculty" },
          { key: "department", label: "Department" },
          { key: "program", label: "Program" }
        ]}
      />
    </>
  );
}
