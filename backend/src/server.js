import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { authRoutes } from "./routes/auth.routes.js";
import { userRoutes } from "./routes/user.routes.js";
import { venueRoutes } from "./routes/venue.routes.js";
import { courseRoutes } from "./routes/course.routes.js";
import { scheduleRoutes } from "./routes/schedule.routes.js";
import { cancellationRoutes } from "./routes/cancellation.routes.js";
import { adminRoutes } from "./routes/admin.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "UB Smart Campus Navigator API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/venues", venueRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/cancellations", cancellationRoutes);
app.use("/api/admin", adminRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use(errorHandler);

app.listen(port, () => {
  console.log(`UB Navigator API running on http://localhost:${port}`);
});
