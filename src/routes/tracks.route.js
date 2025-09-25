import { Router } from "express";
import { createTrack, getTrack } from "../controllers/tracks.ctrl.js";

const router = Router();
router.post("/", createTrack);
router.get("/:id", getTrack);

export default router;
