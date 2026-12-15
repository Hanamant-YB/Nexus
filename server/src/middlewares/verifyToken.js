const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const { AppError } = require("./errorHandler");

const jwtAuthenticationVerify = (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        // Check authorization header
        if (!authorization) {
            throw new AppError(
                "Authentication token is required",
                401
            );
        }

        // Validate Bearer header format
        const parts = authorization.trim().split(/\s+/);

        if (
            parts.length !== 2 ||
            parts[0].toLowerCase() !== "bearer" ||
            !parts[1]
        ) {
            throw new AppError(
                "Invalid authorization header format",
                401
            );
        }

        const token = parts[1];

        // Ensure JWT secret is configured
        if (!process.env.JWT_SECRET) {
            throw new AppError(
                "Authentication configuration error",
                500
            );
        }

        // Verify token signature and expiration
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"]
            }
        );

        // Validate expected token payload
        if (
            !decoded ||
            typeof decoded !== "object" ||
            typeof decoded.id !== "string" ||
            !mongoose.isValidObjectId(decoded.id) ||
            !["Admin", "Member"].includes(decoded.role) ||
            !Number.isFinite(decoded.exp)
        ) {
            throw new AppError(
                "Invalid authentication token payload",
                401
            );
        }

        req.user = decoded;

        next();

    } catch (err) {
        next(err);
    }
};

module.exports = {
    verifyToken: jwtAuthenticationVerify
};