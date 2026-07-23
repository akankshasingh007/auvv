import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import users from "./routes/users.js";
import collections from "./routes/collections.js";
import members from "./routes/members.js";
import sessions from "./routes/sessions.js";
import info from "./routes/info.js";
import audit from "./routes/audit.js";
import snapshot from "./routes/snapshot.js";

const app = express();

const origins = (process.env.CORS_ORIGIN || "*")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
app.use(
  cors({
    origin: origins.includes("*") ? true : origins,
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => res.json({ ok: true, ts: new Date().toISOString() }));

app.use("/auth", authRoutes);
app.use("/users", users);
app.use("/collections", collections);
app.use("/members", members);
app.use("/sessions", sessions);
app.use("/info", info);
app.use("/audit", audit);
app.use("/db", snapshot);

app.use((err, _req, res, _next) => {
  console.error("[server] error", err);
  res.status(500).json({ error: err.message || "Internal error" });
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`[server] listening on http://localhost:${port}`);
});
