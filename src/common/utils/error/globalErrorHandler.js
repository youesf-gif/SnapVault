export function globalErrorHandler(error, req, res, next) {
    if (error.name === "MulterError") {
        return res.status(400).json({
            message: error.message,
        });
    }
    const statusCode = error.statusCode || 500;
    res.status(statusCode).json({
        message: error.message,
    });
}
