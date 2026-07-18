const express = require("express");
const Message = require("../models/Message");
const requireApiKey = require("../middleware/requireApiKey");

const router = express.Router();

// All routes here are admin-only — this is where contact form
// submissions land, so it needs the x-api-key header.
router.use(requireApiKey);

// GET /api/messages
router.get("/", async (req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/messages/:id/read — mark as read
router.patch("/:id/read", async (req, res, next) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    if (!message) return res.status(404).json({ error: "Message not found" });
    res.json(message);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/messages/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);
    if (!message) return res.status(404).json({ error: "Message not found" });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
