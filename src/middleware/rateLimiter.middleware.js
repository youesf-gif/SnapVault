import { rateLimit } from "express-rate-limit";

// normal rate limiter for normal routes
export const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100, // 100 requests per 15 minutes
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        status: "fail",
        message: "Too many requests from this IP, please try again later.",
    },
});

// very strict rate limiter for auth routes
export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5, // 5 requests per 15 minutes
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        status: "fail",
        message:
            "Too many authentication attempts, please try again in 15 minutes.",
    },
});
