function errorHandler(err, req, res, next) {
  console.error('--- ERROR CENTRALIZADO ---');
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Error interno en el servidor';

  res.status(statusCode).json({
    success: false,
    message,
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
}

module.exports = errorHandler;
