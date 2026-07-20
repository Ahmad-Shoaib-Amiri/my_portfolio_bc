require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const projectsRouter = require("./routes/projects");
const contactRouter = require("./routes/contact");
const messagesRouter = require("./routes/messages");
const skillsRouter = require("./routes/skills");
const experienceRouter = require("./routes/experience");

const app = express();

// Allow one or several origins (comma-separated in .env) — e.g. your
// local dev server plus your deployed Vercel domain.
const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim());

app.use(helmet());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json());
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin, e.g. curl/Postman/server-to-server
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      callback(new Error("Not allowed by CORS"));
    },
  }) 
);

// Contact form gets its own stricter rate limit to deter spam/abuse.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  message: { error: "Too many messages sent — please try again later." },
});

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Portfolio API is running" });
});
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/projects", projectsRouter);
app.use("/api/contact", contactLimiter, contactRouter);
app.use("/api/messages", messagesRouter);
app.use("/api/skills", skillsRouter);
app.use("/api/experience", experienceRouter);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
