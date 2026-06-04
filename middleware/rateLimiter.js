const rateLimit = require("express-rate-limit");

const apiLimiter = rateLimit({
    windowMs: 60 * 1000,

    limit: 5,

    standardHeaders: true,

    legacyHeaders: false,

    message: {
        error: "Too many requests",
    },
});

module.exports = apiLimiter;