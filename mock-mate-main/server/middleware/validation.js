const { z } = require('zod');

// User registration validation schema
const registerSchema = z.object({
    name: z.string()
        .min(2, 'Name must be at least 2 characters')
        .max(50, 'Name must be less than 50 characters'),
    
    email: z.string()
        .email('Please provide a valid email address'),
    
    password: z.string()
        .min(6, 'Password must be at least 6 characters')
});

// User login validation schema
const loginSchema = z.object({
    email: z.string().email('Please provide a valid email address'),
    password: z.string().min(1, 'Password is required')
});

// Validation middleware
const validate = (schema) => (req, res, next) => {
    try {
        schema.parse(req.body);
        next();
    } catch (error) {
        const errorMessages = error.errors.map(err => err.message);
        return res.status(400).json({
            success: false,
            message: errorMessages.join(', ')
        });
    }
};

module.exports = {
    validate,
    registerSchema,
    loginSchema
};