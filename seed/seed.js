require("dotenv").config();
const mongoose = require("mongoose");

const Project = require("../models/Project");
const SkillGroup = require("../models/Skill");
const Experience = require("../models/Experience");

const projects = [
  {
    displayId: "01",
    title: "Orbit — Realtime Analytics Dashboard",
    description:
      "A realtime analytics platform that streams event data into live, filterable dashboards for product teams.",
    tags: ["Next.js", "MongoDB", "Express", "WebSockets"],
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
    order: 1,
  },
  {
    displayId: "02",
    title: "Ledger — Invoicing for Freelancers",
    description:
      "End-to-end invoicing tool with recurring billing, PDF generation, and client payment tracking.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
    order: 2,
  },
  {
    displayId: "03",
    title: "Trailhead — Hiking Route Planner",
    description:
      "Map-based route planner with elevation profiles, offline caching, and community trail reviews.",
    tags: ["Next.js", "Tailwind", "MapLibre"],
    liveUrl: "#",
    repoUrl: "#",
    featured: false,
    order: 3,
  },
  {
    displayId: "04",
    title: "Formwork — Headless Form Builder",
    description:
      "Drag-and-drop form builder that outputs a lightweight embeddable widget and a JSON schema API.",
    tags: ["React", "Express", "MongoDB"],
    liveUrl: "#",
    repoUrl: "#",
    featured: false,
    order: 4,
  },
];

const skillGroups = [
  { label: "Frontend", skills: ["JavaScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"], order: 1 },
  { label: "Backend", skills: ["Node.js", "Express", "REST APIs", "WebSockets"], order: 2 },
  { label: "Data", skills: ["MongoDB", "Mongoose", "PostgreSQL", "Redis"], order: 3 },
  { label: "Tooling", skills: ["Git", "Docker", "CI/CD", "Vercel", "Figma"], order: 4 },
];

const experience = [
  {
    period: "2024 — Present",
    role: "Senior Software Engineer",
    org: "Company Name",
    description:
      "Leading development of core platform features, mentoring two engineers, and driving migration to a modular API architecture.",
    order: 1,
  },
  {
    period: "2022 — 2024",
    role: "Software Engineer",
    org: "Company Name",
    description:
      "Built and shipped customer-facing features across the full stack, from database schema to production UI.",
    order: 2,
  },
  {
    period: "2020 — 2022",
    role: "Frontend Developer",
    org: "Company Name",
    description: "Owned the component library and design system used across four internal product teams.",
    order: 3,
  },
  {
    period: "2019 — 2020",
    role: "B.Sc. Computer Science",
    org: "University Name",
    description: "Graduated with focus on distributed systems and human-computer interaction.",
    order: 4,
  },
];

async function seed() {
  if (!process.env.MONGODB_URI) {
    console.error("Missing MONGODB_URI in .env — see .env.example");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB — seeding...");

  await Promise.all([Project.deleteMany({}), SkillGroup.deleteMany({}), Experience.deleteMany({})]);

  await Project.insertMany(projects);
  await SkillGroup.insertMany(skillGroups);
  await Experience.insertMany(experience);

  console.log("Seed complete:");
  console.log(`  ${projects.length} projects`);
  console.log(`  ${skillGroups.length} skill groups`);
  console.log(`  ${experience.length} experience entries`);

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
