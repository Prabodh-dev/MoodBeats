import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1) Load .env from project root (../../.env)
dotenv.config({ path: path.resolve(__dirname, "../../.env") });
// 2) Fallback: if you keep .env inside /server later, this will still work
if (!process.env.MONGO_URI) {
  dotenv.config({ path: path.resolve(__dirname, "../.env") });
}

import express from "express";
import cors from "cors";
import morgan from "morgan";
import routes from "./routes/index.js";
import { connectDB } from "./config/db.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));
if (process.env.NODE_ENV !== "production") app.use(morgan("dev"));

// serve generated files from ./storage at project root
const storageDir = path.resolve(__dirname, "../../storage");
app.use("/files", express.static(storageDir));

// routes
app.use("/", routes);

// 404
app.use((_, res) => res.status(404).json({ error: "Not Found" }));

// boot
const PORT = process.env.PORT || 8080;
(async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, () => console.log(`🚀 API on http://localhost:${PORT}`));
  } catch (e) {
    console.error("Failed to start:", e.message);
    process.exit(1);
  }
})();
