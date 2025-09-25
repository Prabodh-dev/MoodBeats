import mongoose from "mongoose";
import Track from "../models/Track.js";

export async function createTrack(req, res) {
  try {
    const { moodText, durationSec = 30 } = req.body || {};
    if (!moodText || typeof moodText !== "string" || !moodText.trim()) {
      return res.status(400).json({ error: "moodText is required" });
    }

    const dur = Number(durationSec);
    if (Number.isNaN(dur) || dur < 5 || dur > 300) {
      return res
        .status(400)
        .json({ error: "durationSec must be 5–300 seconds" });
    }

    const doc = await Track.create({
      moodText: moodText.trim(),
      durationSec: dur,
      status: "queued",
      // params/filePaths will come later
    });

    return res.status(201).json({
      id: doc._id,
      status: doc.status,
      moodText: doc.moodText,
      durationSec: doc.durationSec,
      createdAt: doc.createdAt,
    });
  } catch (err) {
    console.error("createTrack error:", err);
    return res.status(500).json({ error: "Failed to create track" });
  }
}

export async function getTrack(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid id" });
    }
    const doc = await Track.findById(id);
    if (!doc) return res.status(404).json({ error: "Not found" });

    return res.json({
      id: doc._id,
      status: doc.status,
      moodText: doc.moodText,
      durationSec: doc.durationSec,
      params: doc.params || null,
      filePaths: doc.filePaths || null,
      error: doc.error || null,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  } catch (err) {
    console.error("getTrack error:", err);
    return res.status(500).json({ error: "Failed to fetch track" });
  }
}
