import mongoose from 'mongoose'

const CACHE_KEY = '__clipsaverMongooseCache'

if (!globalThis[CACHE_KEY]) {
  globalThis[CACHE_KEY] = { conn: null, promise: null }
}

function getMongoUri() {
  return (process.env.MONGODB_URI || process.env.MONGO_URI || '').trim()
}

export function getDbStatus() {
  switch (mongoose.connection.readyState) {
    case 1:
      return 'connected'
    case 2:
      return 'connecting'
    case 3:
      return 'disconnecting'
    default:
      return 'disconnected'
  }
}

export default async function connectDB() {
  const cache = globalThis[CACHE_KEY]

  if (cache.conn && mongoose.connection.readyState === 1) {
    return cache.conn
  }

  const mongoUri = getMongoUri()
  if (!mongoUri) {
    const err = new Error('Database configuration is missing (MONGODB_URI).')
    err.statusCode = 503
    err.isOperational = true
    throw err
  }

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(mongoUri, {
        dbName: process.env.MONGO_DB_NAME || 'tiktok-downloader',
        autoIndex: process.env.NODE_ENV !== 'production',
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 45000,
      })
      .then((mongooseInstance) => {
        console.log('MongoDB connected successfully')
        return mongooseInstance
      })
      .catch((error) => {
        cache.promise = null
        cache.conn = null
        console.error('MongoDB connection failed:', error.message)
        const dbError = new Error('Database is temporarily unavailable. Please try again shortly.')
        dbError.statusCode = 503
        dbError.isOperational = true
        throw dbError
      })
  }

  cache.conn = await cache.promise
  return cache.conn
}
