class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}

const errorHandler = (err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    let status = err.statusCode || 500;
    let message = err.message || "Something went wrong";

    // Invalid MongoDB ObjectId
    if (err.name === "CastError") {
        status = 400;
        message = "Invalid resource ID or field value";
    }

    // Mongoose validation error
    else if (err.name === "ValidationError") {
        status = 400;
        message = Object.values(err.errors)
            .map(error => error.message)
            .join(", ");
    }

    // Duplicate database entry
    else if (err.code === 11000) {
        status = 409;
        message = "A record with this value already exists";
    }

    // Expired JWT
    else if (err.name === "TokenExpiredError") {
        status = 401;
        message = "Session expired. Please log in again";
    }

    // Invalid JWT
    else if (
        err.name === "JsonWebTokenError" ||
        err.name === "NotBeforeError"
    ) {
        status = 401;
        message = "Invalid authentication token";
    }

    // Invalid JSON request body
    else if (err.type === "entity.parse.failed") {
        status = 400;
        message = "Invalid JSON request body";
    }

    // Unexpected server errors
    if (status >= 500) {
        console.error("[Server Error]", err);
        message = "Internal server error";
    } else {
        console.error(`[Error ${status}] ${message}`);
    }

    res.status(status).json({
        success: false,
        message
    });
};

module.exports = { AppError, errorHandler };