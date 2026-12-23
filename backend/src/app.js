
import express from "express";
import cors from "cors";
import guestRoutes from "./routes/guest.routes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hotel Guest Management API is running!",
  });
});

// Guest routes
app.use("/api/guests", guestRoutes);

export default app;
