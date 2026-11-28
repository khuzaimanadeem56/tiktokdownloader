import app from '../backend/src/app.js'
import connectDB from '../backend/src/config/db.js'

export default async function handler(req, res) {
  try {
    await connectDB()
  } catch (error) {
    const statusCode = error?.statusCode || 503
    const message = error?.isOperational
      ? error.message
      : 'Database is temporarily unavailable. Please try again shortly.'

    res.statusCode = statusCode
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.end(JSON.stringify({ success: false, message }))
    return
  }

  return app(req, res)
}
