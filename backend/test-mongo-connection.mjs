import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()
const uri = process.env.MONGO_URI
console.log('uri loaded:', !!uri)
console.log('uri protocol:', uri?.split('://')[0])

try {
  await mongoose.connect(uri, {
    dbName: process.env.MONGO_DB_NAME || 'tiktok-downloader',
    autoIndex: false,
  })
  console.log('connected')
  await mongoose.disconnect()
} catch (err) {
  console.error('connect error', err.message)
  console.error(err)
  process.exit(1)
}
