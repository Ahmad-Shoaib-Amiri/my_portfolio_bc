const express = require("express");
const SkillGroup = require("../models/Skill");
const requireApiKey = require("../middleware/requireApiKey");

const router = express.Router();

// GET /api/skills
router.get("/", async (req, res, next) => {
  try {
    const groups = await SkillGroup.find().sort({ order: 1 });
    res.json(groups);
  } catch (err) {
    next(err);
  }
});

// POST /api/skills — create a group (admin only)
router.post("/", requireApiKey, async (req, res, next) => {
  try {
    const group = await SkillGroup.create(req.body);
    res.status(201).json(group);
  } catch (err) {
    next(err);
  }
});

// PUT /api/skills/:id — update a group (admin only)
router.put("/:id", requireApiKey, async (req, res, next) => {
  try {
    const group = await SkillGroup.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!group) return res.status(404).json({ error: "Skill group not found" });
    res.json(group);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/skills/:id (admin only)
router.delete("/:id", requireApiKey, async (req, res, next) => {
  try {
    const group = await SkillGroup.findByIdAndDelete(req.params.id);
    if (!group) return res.status(404).json({ error: "Skill group not found" });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
