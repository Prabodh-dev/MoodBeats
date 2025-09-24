import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import routes from "./src/routes/index.js";
import { connectDB } from "./src/config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// middlewares
app.use(cors());
app.use(express.json({ limit: "1mb" }));
if (process.env.NODE_ENV !== "production") app.use(morgan("dev"));

// static files (future audio/MIDI)
const storageDir = path.resolve(
  __dirname,
  process.env.STORAGE_DIR || "../storage"
);
app.use("/files", express.static(storageDir));

// routes
app.use("/", routes);

// 404
app.use((req, res) => res.status(404).json({ error: "Not Found" }));

// boot
const PORT = process.env.PORT || 8080;
(async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, () =>
      console.log(`🚀 API running on http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
})();
