const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
  {
    period: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    org: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 }, // lower = shown first (most recent)
  },
  { timestamps: true }
);

module.exports = mongoose.model("Experience", experienceSchema);
