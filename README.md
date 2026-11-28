# ClipSaver — TikTok Video, Photo Slideshow & MP3 Downloader

A full-stack MERN web application for saving public TikTok videos in **480p, 720p, and 1080p H.264 MP4** (without watermark), downloading full-resolution **photo slideshows**, and extracting **MP3 audio** — built for **single-project Vercel deployment** (frontend + Express API under one domain).

## Project Structure

```text
.
├── api/
│   └── index.js                 # Vercel Serverless Function entry point (wraps Express app + cached MongoDB)
├── backend/
│   ├── server.js                # Local Node entry point
│   ├── package.json
│   └── src/
│       ├── app.js               # Express app (CORS, routes, JSON 404, error middleware)
│       ├── server.js            # Local HTTP server startup (`app.listen`)
│       ├── config/db.js         # Serverless-safe cached MongoDB Atlas connector
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── utils/videoProcessor.js
├── frontend/
│   ├── public/                  # favicon.svg, robots.txt, sitemap.xml, preview-mockup.svg
│   ├── scripts/prerender.mjs    # Vite SSR prerenderer for all 14 SEO routes
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── package.json                 # Root workspace scripts (Node 22.x)
├── vercel.json                  # Single-project Vercel static + API serverless config
├── .env.example                 # Safe environment variable template
└── .gitignore
```

## Local Development

1. Install dependencies for both backend and frontend from the root folder:

```bash
npm run install:all
```

2. Create `backend/.env` based on `backend/.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/?retryWrites=true&w=majority
MONGO_DB_NAME=tiktok-downloader
CLIENT_ORIGIN=http://localhost:5173
```

3. Start the backend (`http://localhost:5000`) and frontend (`http://localhost:5173`) in separate terminals:

```bash
npm run dev:backend
npm run dev:frontend
```

## Single-Project Vercel Deployment

- **Framework Preset**: `Other` (configured via `vercel.json`)
- **Root Directory**: `./` (repository root)
- **Install Command**: `npm run install:all`
- **Build Command**: `npm run build`
- **Output Directory**: `frontend/dist`
- **Node.js Version**: `22.x`

### Required Vercel Environment Variables

| Variable | Required | Description |
|---|---|---|
| `MONGODB_URI` | Yes | MongoDB Atlas connection string (`mongodb+srv://...`) |
| `MONGO_DB_NAME` | Optional | Database name (defaults to `tiktok-downloader`) |
| `NODE_ENV` | Recommended | `production` |
| `CLIENT_ORIGIN` | Optional | Comma-separated custom frontend origins (same-origin Vercel domains are accepted automatically) |
| `VITE_SITE_URL` | Optional | Production canonical URL for SEO tags (e.g., `https://your-domain.vercel.app`) |

## API Endpoints

- `GET /api/health` — API and MongoDB readiness health check
- `POST /api/download` — Resolves public TikTok video (480p/720p/1080p H.264 options), photo slideshow images, and MP3 audio metadata
- `GET /api/proxy-media` — Streams MP4 video (with optional FFmpeg quality scaling), MP3 audio, or slideshow images
