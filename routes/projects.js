const express = require("express");
const Project = require("../models/Project");
const requireApiKey = require("../middleware/requireApiKey");

const router = express.Router();

// GET /api/projects?tag=React  — list all, optionally filtered by tag
router.get("/", async (req, res, next) => {
  try {
    const { tag } = req.query;
    const filter = tag && tag !== "All" ? { tags: tag } : {};

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    res.json(projects);
  } catch (err) {
    next(err);
  }
});

// GET /api/projects/:id — single project
router.get("/:id", async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (err) {
    next(err);
  }
});

// POST /api/projects — create (admin only)
router.post("/", requireApiKey, async (req, res, next) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
});

// PUT /api/projects/:id — update (admin only)
router.put("/:id", requireApiKey, async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/projects/:id — remove (admin only)
router.delete("/:id", requireApiKey, async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
