import { createBrowserRouter, Navigate } from "react-router-dom";
import { PublicLayout } from "../layouts/PublicLayout.jsx";
import { AuthLayout } from "../layouts/AuthLayout.jsx";
import { StudentLayout } from "../layouts/StudentLayout.jsx";
import { LecturerLayout } from "../layouts/LecturerLayout.jsx";
import { AdminLayout } from "../layouts/AdminLayout.jsx";
import { LandingPage } from "../pages/public/LandingPage.jsx";
import { LoginPage } from "../pages/auth/LoginPage.jsx";
import { RegisterPage } from "../pages/auth/RegisterPage.jsx";
import { StudentDashboard } from "../pages/student/StudentDashboard.jsx";
import { StudentVenues } from "../pages/student/StudentVenues.jsx";
import { StudentCourses } from "../pages/student/StudentCourses.jsx";
import { StudentCancellations } from "../pages/student/StudentCancellations.jsx";
import { StudentMap } from "../pages/student/StudentMap.jsx";
import { LecturerDashboard } from "../pages/lecturer/LecturerDashboard.jsx";
import { LecturerVenues } from "../pages/lecturer/LecturerVenues.jsx";
import { LecturerCourses } from "../pages/lecturer/LecturerCourses.jsx";
import { LecturerCancellations } from "../pages/lecturer/LecturerCancellations.jsx";
import { LecturerProfile } from "../pages/lecturer/LecturerProfile.jsx";
import { AdminDashboard } from "../pages/admin/AdminDashboard.jsx";
import { AdminUsers } from "../pages/admin/AdminUsers.jsx";
import { AdminVenues } from "../pages/admin/AdminVenues.jsx";
import { AdminCourses } from "../pages/admin/AdminCourses.jsx";
import { AdminSchedules } from "../pages/admin/AdminSchedules.jsx";
import { AdminCancellations } from "../pages/admin/AdminCancellations.jsx";
import { AdminReports } from "../pages/admin/AdminReports.jsx";
import { ProtectedRoute } from "./ProtectedRoute.jsx";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [{ path: "/", element: <LandingPage /> }]
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> }
    ]
  },
  {
    element: <ProtectedRoute roles={["student"]} />,
    children: [
      {
        path: "/student",
        element: <StudentLayout />,
        children: [
          { index: true, element: <Navigate to="/student/dashboard" replace /> },
          { path: "dashboard", element: <StudentDashboard /> },
          { path: "venues", element: <StudentVenues /> },
          { path: "courses", element: <StudentCourses /> },
          { path: "cancellations", element: <StudentCancellations /> },
          { path: "map", element: <StudentMap /> }
        ]
      }
    ]
  },
  {
    element: <ProtectedRoute roles={["lecturer"]} />,
    children: [
      {
        path: "/lecturer",
        element: <LecturerLayout />,
        children: [
          { index: true, element: <Navigate to="/lecturer/dashboard" replace /> },
          { path: "dashboard", element: <LecturerDashboard /> },
          { path: "venues", element: <LecturerVenues /> },
          { path: "courses", element: <LecturerCourses /> },
          { path: "cancellations", element: <LecturerCancellations /> },
          { path: "profile", element: <LecturerProfile /> }
        ]
      }
    ]
  },
  {
    element: <ProtectedRoute roles={["admin"]} />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          { index: true, element: <Navigate to="/admin/dashboard" replace /> },
          { path: "dashboard", element: <AdminDashboard /> },
          { path: "users", element: <AdminUsers /> },
          { path: "venues", element: <AdminVenues /> },
          { path: "courses", element: <AdminCourses /> },
          { path: "schedules", element: <AdminSchedules /> },
          { path: "cancellations", element: <AdminCancellations /> },
          { path: "reports", element: <AdminReports /> }
        ]
      }
    ]
  },
  { path: "*", element: <Navigate to="/" replace /> }
]);
