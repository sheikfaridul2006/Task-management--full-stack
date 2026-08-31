import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

connectDB();

const app = express();


// Middleware
app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

app.use(express.json());


// Test route
app.get("/", (req, res) => {

  res.json({
    message: "Task Management API is running"
  });

});


// Routes
app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/tasks",
  taskRoutes
);


// Server
const PORT =
  process.env.PORT || 5000;

app.listen(
  PORT,
  () => {
    console.log(
      `Server running on port ${PORT}`
    );
  }
);