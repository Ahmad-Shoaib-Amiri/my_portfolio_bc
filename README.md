# Portfolio — Backend

Express + MongoDB (Mongoose) API for the portfolio frontend. Plain
JavaScript, no TypeScript.

## Setup

1. Create a MongoDB database — easiest is a free cluster on
   [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Copy the env file and fill in your values:

   ```bash
   cp .env.example .env
   ```

3. Install and run:

   ```bash
   npm install
   npm run seed   # populates sample projects/skills/experience
   npm run dev    # starts the server with nodemon on http://localhost:5000
   ```

4. Check it's alive: open http://localhost:5000/api/health.

## Endpoints

| Method | Route                  | Auth        | Purpose                          |
|--------|------------------------|-------------|-----------------------------------|
| GET    | `/api/projects`        | public      | list projects (`?tag=React` to filter) |
| GET    | `/api/projects/:id`    | public      | single project                    |
| POST   | `/api/projects`        | admin key   | create project                    |
| PUT    | `/api/projects/:id`    | admin key   | update project                    |
| DELETE | `/api/projects/:id`    | admin key   | delete project                    |
| GET    | `/api/skills`          | public      | list skill groups                 |
| POST/PUT/DELETE | `/api/skills(/:id)` | admin key | manage skill groups           |
| GET    | `/api/experience`      | public      | list timeline entries             |
| POST/PUT/DELETE | `/api/experience(/:id)` | admin key | manage timeline entries   |
| POST   | `/api/contact`         | public (rate-limited) | submit contact form    |
| GET    | `/api/messages`        | admin key   | list contact submissions          |
| PATCH  | `/api/messages/:id/read` | admin key | mark a message as read          |
| DELETE | `/api/messages/:id`    | admin key   | delete a message                  |

**Admin key**: protected routes require a header:
```
x-api-key: <ADMIN_API_KEY from your .env>
```
Send this from Postman/curl (or your own small admin script) when managing
content — the public site never needs it.

## Wiring up the frontend

In your Next.js project, set:

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Then:

- **Projects** — in `data/projects.js`, replace the static array export with
  a fetch to `${NEXT_PUBLIC_API_URL}/api/projects` (a commented example is
  already in that file). Do the same for `data/skills.js` →
  `/api/skills` and `data/experience.js` → `/api/experience` if you want
  those dynamic too.
- **Contact form** — in `components/Contact.js`, change the fetch URL from
  `/api/contact` to `${process.env.NEXT_PUBLIC_API_URL}/api/contact`.

## Example requests

```bash
# Public — list projects
curl http://localhost:5000/api/projects

# Admin — create a project
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -H "x-api-key: your-admin-key" \
  -d '{"displayId":"05","title":"New Project","description":"...","tags":["React"]}'

# Public — submit contact form
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com","message":"Hi there"}'
```

## Deployment notes

- Deploy the API to something like Render, Railway, or Fly.io (a plain
  Node service, not a serverless function, since this uses a persistent
  Mongoose connection).
- Set the same environment variables from `.env.example` in your host's
  dashboard — never commit `.env`.
- Update `CLIENT_ORIGIN` to your real frontend domain (comma-separate if
  you need both a Vercel preview and production URL).
- Update `NEXT_PUBLIC_API_URL` on the frontend to your deployed API URL.
