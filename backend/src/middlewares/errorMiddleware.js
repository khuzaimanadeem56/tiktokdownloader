export default function errorMiddleware(err, req, res, next) {
  console.error(err && err.stack ? err.stack : err)

  const statusCode =
    err?.statusCode || (res.statusCode && res.statusCode !== 200 ? res.statusCode : 500)

  const message =
    err?.isOperational || statusCode < 500
      ? err.message || 'Request could not be completed.'
      : 'Something went wrong while processing your request. Please try again.'

  res.status(statusCode).json({
    success: false,
    message,
  })
}
