import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import authRoutes from "./routes/auth.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import userRoutes from "./routes/user.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import { initDb } from "./config/initDB.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/users", userRoutes);
app.use("/api/analytics", analyticsRoutes);

app.use((req, res) =>
  res.status(404).json({
    status: false,
    message: "Route not found",
    error: "Route not found",
  }),
);

// catches errors such as invalid JSON in the request body
app.use((err, req, res, next) => {
  const code = err.status || 500;
  const message = code === 400 ? "Invalid request body" : "Server error";
  res.status(code).json({ status: false, message, error: message });
});

async function startServer() {
  try {
    await initDb();
    console.log("Database connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
}

startServer();
