import { Router } from "express";
import { getCourseSchedules, getTodaySchedules, getVenueSchedules, listSchedules } from "../controllers/schedule.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const scheduleRoutes = Router();

scheduleRoutes.get("/", requireAuth, asyncHandler(listSchedules));
scheduleRoutes.get("/today", requireAuth, asyncHandler(getTodaySchedules));
scheduleRoutes.get("/venue/:venueName", requireAuth, asyncHandler(getVenueSchedules));
scheduleRoutes.get("/course/:courseCode", requireAuth, asyncHandler(getCourseSchedules));
