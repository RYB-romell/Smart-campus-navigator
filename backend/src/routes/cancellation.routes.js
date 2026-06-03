import { Router } from "express";
import { createCancellation, listCancellations, updateCancellationStatus } from "../controllers/cancellation.controller.js";
import { requireAdmin, requireAuth, requireLecturer } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const cancellationRoutes = Router();

cancellationRoutes.get("/", requireAuth, asyncHandler(listCancellations));
cancellationRoutes.post("/", requireAuth, requireLecturer, asyncHandler(createCancellation));
cancellationRoutes.patch("/:id/status", requireAuth, requireAdmin, asyncHandler(updateCancellationStatus));
