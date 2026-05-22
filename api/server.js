process.env.GOOGLE_APPLICATION_CREDENTIALS = "./google-credentials.json";

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

console.log("🚀 Server starting...");

/* Route Imports */
const anemiaRoutes = require("./routes/anemiaRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const cycleRoutes = require("./routes/cycleRoutes");
const journalRoutes = require("./routes/journalRoutes");
const chatRoutes = require("./routes/chatRoutes");
const healthRoutes = require("./routes/healthRoutes");

const app = express();

/* Middleware */
app.use(cors());

app.use(
  express.json({
    limit: "10mb",
  })
);

/* Static uploads */
app.use("/uploads", express.static("uploads"));

/* MongoDB Connection */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Atlas Connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB Error:", err);
  });

/* API Routes */

app.use("/api/anemia", anemiaRoutes);

app.use("/api/doctors", doctorRoutes);

app.use("/api/cycles", cycleRoutes);

app.use("/api/journal", journalRoutes);

app.use("/api/chat", chatRoutes);

app.use("/api/health", healthRoutes);

/* Root */

app.get("/", (req, res) => {
  res.status(200).json({
    app: "Divine Feminine API",
    status: "Running",
    database: "MongoDB Atlas Connected",
  });
});

/* Health */

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "Healthy",
    uptime: process.uptime(),
  });
});

/* Global Error Handler */

app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

/* Start Server */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `🌸 Divine Feminine API running on http://localhost:${PORT}`
  );
});