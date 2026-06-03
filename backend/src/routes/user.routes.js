import { Router } from "express";
import { getUserById, listUsers, updateUserStatus } from "../controllers/user.controller.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const userRoutes = Router();

userRoutes.get("/", requireAuth, requireAdmin, asyncHandler(listUsers));
userRoutes.get("/:id", requireAuth, requireAdmin, asyncHandler(getUserById));
userRoutes.patch("/:id/status", requireAuth, requireAdmin, asyncHandler(updateUserStatus));
