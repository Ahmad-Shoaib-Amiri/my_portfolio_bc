// Lightweight auth for a solo-dev backend: protected routes require an
// `x-api-key` header matching ADMIN_API_KEY from .env. Good enough for
// managing your own content; swap for real auth (JWT/sessions) if this
// API ever needs multiple users or a login screen.
function requireApiKey(req, res, next) {
  const key = req.header("x-api-key");

  if (!key || key !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  next();
}

module.exports = requireApiKey;
