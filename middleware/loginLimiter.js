import { rateLimit } from 'express-rate-limit';

const loginLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit: 3, // Maximum 3 requests
    standardHeaders: 'draft-8',
    legacyHeaders: false,

    message: {
        success: false,
        message: 'Too many login attempts. Please try again after 1 minute.'
    },

    handler: (req, res) => {
        return res.status(429).json({
            success: false,
            message: 'Too many login attempts. Please try again after 1 minute.'
        });
    }
});

export default loginLimiter;