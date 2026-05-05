const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // ✅ IMPORTANT

const app = express();

/* 🔥 DEBUG */
console.log("SERVER RUNNING CORRECT FILE");

/* 🔧 MIDDLEWARE */
app.use(cors());
app.use(express.json());

/* 📦 MODEL */
const Project = require("./models/Project");

/* 🧪 ROOT TEST */
app.get("/", (req, res) => {
  res.send("Server is working ✅");
});

/* 🔥 ADD SAMPLE PROJECTS */
app.get("/add", async (req, res) => {
  try {
    const p1 = await Project.create({
      title: "Smart Alcohol Detection System",
      desc: "IoT system to detect alcohol in drivers and prevent accidents",
      tech: "IoT, Embedded",
    });

    const p2 = await Project.create({
      title: "Attendance System Backend",
      desc: "Backend API for attendance with authentication",
      tech: "Node.js, Express, MongoDB",
    });

    res.json({
      message: "Projects Added ✅",
      data: [p1, p2],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* 📥 GET PROJECTS */
app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* 📤 ADD PROJECT */
app.post("/api/projects", async (req, res) => {
  try {
    const newProject = new Project(req.body);
    await newProject.save();
    res.json(newProject);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* 🔗 CONNECT DB + START SERVER (CLEAN VERSION) */
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    console.log("MongoDB Connected");

    const PORT = process.env.PORT || 5001;

    app.listen(PORT, () => {
      console.log("Server running on port", PORT);
    });
  } catch (err) {
    console.log("DB Connection Error:", err);
  }
}

startServer();