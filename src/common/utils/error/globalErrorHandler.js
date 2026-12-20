export function globalErrorHandler(error, req, res, next) {
    if (error.name === "MulterError") {
        return res.status(400).json({
            message: error.message,
        });
    }
    const statusCode = error.statusCode || 500;
    const message =
        statusCode === 500 && process.env.NODE_ENV === "production"
            ? "Internal server error"
            : error.message;
    res.status(statusCode).json({
        message,
    });
}
