import { Router } from "express";
import { health } from "../controllers/health.ctrl.js";
import tracksRouter from "./tracks.route.js";

const router = Router();
router.get("/health", health);
router.use("/api/tracks", tracksRouter);

export default router;
