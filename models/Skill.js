const mongoose = require("mongoose");

const skillGroupSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    skills: { type: [String], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SkillGroup", skillGroupSchema);
