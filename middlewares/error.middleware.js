export const notFoundHandler = (req, res, next) => {
  const error = new Error(`Không tìm thấy: ${req.method} - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  console.error(
    `[ERROR] ${statusCode} - ${req.method} ${req.url} - ${err.message}`,
  );
  if (statusCode === 500) {
    console.error(err.stack);
  }

  const message =
    statusCode === 500 ? "Lỗi hệ thống, vui lòng thử lại sau" : err.message;

  const body = {
    success: false,
    status: statusCode,
    message: message,
    timestamp: new Date().toISOString(),
  };

  if (err.details) {
    body.errors = err.details;
  }

  return res.status(statusCode).json(body);
};
