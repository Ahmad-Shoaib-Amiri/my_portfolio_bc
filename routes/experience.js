const express = require("express");
const Experience = require("../models/Experience");
const requireApiKey = require("../middleware/requireApiKey");

const router = express.Router();

// GET /api/experience
router.get("/", async (req, res, next) => {
  try {
    const entries = await Experience.find().sort({ order: 1 });
    res.json(entries);
  } catch (err) {
    next(err);
  }
});

// POST /api/experience (admin only)
router.post("/", requireApiKey, async (req, res, next) => {
  try {
    const entry = await Experience.create(req.body);
    res.status(201).json(entry);
  } catch (err) {
    next(err);
  }
});

// PUT /api/experience/:id (admin only)
router.put("/:id", requireApiKey, async (req, res, next) => {
  try {
    const entry = await Experience.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!entry) return res.status(404).json({ error: "Experience entry not found" });
    res.json(entry);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/experience/:id (admin only)
router.delete("/:id", requireApiKey, async (req, res, next) => {
  try {
    const entry = await Experience.findByIdAndDelete(req.params.id);
    if (!entry) return res.status(404).json({ error: "Experience entry not found" });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
