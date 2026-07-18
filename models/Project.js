const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    // Human-friendly display id, e.g. "01" — kept separate from Mongo's _id
    // so ordering/display stays simple on the frontend.
    displayId: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    tags: { type: [String], default: [] },
    image: { type: String, default: "" },
    liveUrl: { type: String, default: "#" },
    repoUrl: { type: String, default: "#" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 }, // lower = shown first
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
