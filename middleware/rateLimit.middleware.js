import { rateLimit } from "express-rate-limit";

// Global limiter
export const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true, //use new format When you set this to true, the server sends modern (standardized) rate limit headers.
    legacyHeaders: false,  // don’t use old format
    message: "Too many requests, try again later"
});

// Login limiter
export const loginLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 5,
    message: "Too many login attempts. Try again after 1 minute"
});

// Register limiter
export const registerLimiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    max: 10,
    message: "Too many accounts created. Try again later"
}); 