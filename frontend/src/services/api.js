import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "http://localhost:4000/api"
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("ub_nav_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("ub_nav_token");
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (payload) => api.post("/auth/login", payload),
  register: (payload) => api.post("/auth/register", payload),
  me: () => api.get("/auth/me")
};

export const usersApi = {
  list: () => api.get("/users"),
  updateStatus: (id, status) => api.patch(`/users/${id}/status`, { status })
};

export const venuesApi = {
  list: () => api.get("/venues"),
  byName: (venueName) => api.get(`/venues/name/${encodeURIComponent(venueName)}`),
  status: (venueName, day, time) => api.get(`/venues/${encodeURIComponent(venueName)}/status`, { params: { day, time } })
};

export const coursesApi = {
  list: () => api.get("/courses"),
  search: (code) => api.get("/courses/search", { params: { code } })
};

export const schedulesApi = {
  list: () => api.get("/schedules"),
  today: () => api.get("/schedules/today"),
  byVenue: (venueName) => api.get(`/schedules/venue/${encodeURIComponent(venueName)}`),
  byCourse: (courseCode) => api.get(`/schedules/course/${encodeURIComponent(courseCode)}`)
};

export const cancellationsApi = {
  list: () => api.get("/cancellations"),
  create: (payload) => api.post("/cancellations", payload),
  updateStatus: (id, status) => api.patch(`/cancellations/${id}/status`, { status })
};

export const adminApi = {
  stats: () => api.get("/admin/stats"),
  activity: () => api.get("/admin/activity")
};
