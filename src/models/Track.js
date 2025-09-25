import mongoose from "mongoose";
const { Schema, model } = mongoose;

const FilePathsSchema = new Schema(
  { midi: String, wav: String, mp3: String },
  { _id: false }
);

const ParamsSchema = new Schema(
  {
    tempo: Number,
    key: String,
    scale: String,
    energy: Number,
    valence: Number,
    seed: Number,
  },
  { _id: false }
);

const TrackSchema = new Schema(
  {
    moodText: { type: String, required: true, trim: true },
    durationSec: { type: Number, default: 30, min: 5, max: 300 },
    status: {
      type: String,
      enum: ["queued", "processing", "done", "failed"],
      default: "queued",
    },
    params: ParamsSchema, // will be filled on Day 3–4
    filePaths: FilePathsSchema, // will be filled on Day 4–5
    error: String,
  },
  { timestamps: true }
);

TrackSchema.index({ createdAt: -1 });

export default model("Track", TrackSchema);
