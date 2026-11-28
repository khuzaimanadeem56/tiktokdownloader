import connectDB from '../config/db.js'

export default async function requireDatabase(req, res, next) {
  try {
    await connectDB()
    return next()
  } catch (error) {
    return next(error)
  }
}
