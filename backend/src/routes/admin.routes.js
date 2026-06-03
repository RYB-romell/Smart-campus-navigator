import { Router } from "express";
import { getActivity, getStats } from "../controllers/admin.controller.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const adminRoutes = Router();

adminRoutes.get("/stats", requireAuth, requireAdmin, asyncHandler(getStats));
adminRoutes.get("/activity", requireAuth, requireAdmin, asyncHandler(getActivity));
