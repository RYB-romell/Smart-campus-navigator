import { Router } from "express";
import { listCourses, searchCourses } from "../controllers/course.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const courseRoutes = Router();

courseRoutes.get("/", requireAuth, asyncHandler(listCourses));
courseRoutes.get("/search", requireAuth, asyncHandler(searchCourses));
