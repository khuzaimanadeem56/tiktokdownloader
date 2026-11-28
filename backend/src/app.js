import express from 'express'
import cors from 'cors'
import downloaderRoutes from './routes/downloaderRoutes.js'
import errorMiddleware from './middlewares/errorMiddleware.js'
import connectDB, { getDbStatus } from './config/db.js'

const app = express()

// Trust Vercel / reverse proxy headers (X-Forwarded-Host, X-Forwarded-Proto, X-Forwarded-For)
app.set('trust proxy', 1)

function normalizeOrigin(origin) {
  if (!origin || typeof origin !== 'string') return ''
  return origin.trim().replace(/\/+$/, '').toLowerCase()
}

function buildAllowedOrigins() {
  const allowed = new Set()

  const envSources = [
    process.env.CLIENT_ORIGIN,
    process.env.CLIENT_URL,
  ]

  for (const raw of envSources) {
    if (!raw) continue
    for (const part of raw.split(',')) {
      const normalized = normalizeOrigin(part)
      if (normalized) allowed.add(normalized)
    }
  }

  // Automatically trust Vercel's deployment & production domains when running on Vercel
  if (process.env.VERCEL_URL) {
    allowed.add(normalizeOrigin(`https://${process.env.VERCEL_URL}`))
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    allowed.add(normalizeOrigin(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`))
  }

  // Local Vite development & preview origins
  if (process.env.NODE_ENV !== 'production') {
    allowed.add('http://localhost:5173')
    allowed.add('http://127.0.0.1:5173')
    allowed.add('http://localhost:4173')
    allowed.add('http://127.0.0.1:4173')
  }

  return allowed
}

function isSameOriginRequest(req, normalizedOrigin) {
  const rawHost = req.headers['x-forwarded-host'] || req.headers.host
  if (!rawHost) return false

  const host = String(rawHost).split(',')[0].trim().toLowerCase()
  const rawProto = req.headers['x-forwarded-proto'] || req.protocol || 'https'
  const proto = String(rawProto).split(',')[0].trim().toLowerCase()

  return (
    normalizedOrigin === `${proto}://${host}` ||
    normalizedOrigin === `https://${host}` ||
    (process.env.NODE_ENV !== 'production' && normalizedOrigin === `http://${host}`)
  )
}

app.use(
  cors((req, callback) => {
    const requestOrigin = req.headers.origin

    // Non-browser requests, same-origin GETs, and health probes omit Origin
    if (!requestOrigin) {
      return callback(null, { origin: true })
    }

    const normalizedOrigin = normalizeOrigin(requestOrigin)
    const allowedOrigins = buildAllowedOrigins()

    if (
      isSameOriginRequest(req, normalizedOrigin) ||
      allowedOrigins.has(normalizedOrigin)
    ) {
      return callback(null, {
        origin: requestOrigin,
        credentials: true,
        methods: ['GET', 'POST', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
      })
    }

    const corsError = new Error('Cross-origin request not permitted.')
    corsError.statusCode = 403
    corsError.isOperational = true
    return callback(corsError, { origin: false })
  }),
)

app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true, limit: '1mb' }))

app.get('/api/health', async (req, res) => {
  let database = getDbStatus()
  let databaseNote

  if (database !== 'connected' && (process.env.MONGODB_URI || process.env.MONGO_URI)) {
    try {
      await connectDB()
      database = getDbStatus()
    } catch {
      database = 'disconnected'
      databaseNote =
        'MongoDB Atlas could not be reached. Verify MONGODB_URI and Atlas Network Access (0.0.0.0/0).'
    }
  }

  return res.status(200).json({
    success: true,
    message: 'ClipSaver API is healthy',
    database,
    ...(databaseNote ? { databaseNote } : {}),
  })
})

app.use('/api', downloaderRoutes)

// Return structured JSON 404 for unknown API endpoints
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`,
  })
})

app.use(errorMiddleware)

export default app
