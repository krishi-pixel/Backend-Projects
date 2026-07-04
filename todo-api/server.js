const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import Routes
const taskRoutes = require("./routes/taskRoutes");

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the To-Do List REST API 🚀",
  });
});

// Task Routes
app.use("/api/tasks", taskRoutes);

// Server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});