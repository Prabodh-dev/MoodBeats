import { Router } from "express";
import { health } from "../controllers/health.ctrl.js";

const router = Router();
router.get("/health", health);

export default router;
