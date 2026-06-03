import { Router } from "express";
import { getVenueById, getVenueByName, getVenueStatus, listVenues } from "../controllers/venue.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const venueRoutes = Router();

venueRoutes.get("/", requireAuth, asyncHandler(listVenues));
venueRoutes.get("/name/:venueName", requireAuth, asyncHandler(getVenueByName));
venueRoutes.get("/:venueName/status", requireAuth, asyncHandler(getVenueStatus));
venueRoutes.get("/:id", requireAuth, asyncHandler(getVenueById));
