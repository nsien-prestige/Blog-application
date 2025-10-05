const Joi = require('joi');

const signupSchema = Joi.object({
    first_name: Joi.string()
        .required()
        .messages({
            'string.empty': 'First name is required'
        }),
    last_name: Joi.string()
        .required()
        .messages({
            'string.empty': 'Last name is required'
        }),
    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.empty': 'Email is required',
            'string.email': 'Email is invalid'
        }),
    password: Joi.string()
        .pattern(new RegExp('^[a-zA-Z0-9]{6,30}$'))
        .min(6)
        .required()
        .messages({
            'string.empty': 'Password is required',
            'string.min': 'Password must be at least 6 characters long'
        })
})

const loginSchema = Joi.object({
    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.empty': 'Email is required',
            'string.email': 'Email is invalid'
        }),
    password: Joi.string()
        .pattern(new RegExp('^[a-zA-Z0-9]{6,30}$'))
        .min(6)
        .required()
        .messages({
            'string.empty': 'Password is required',
            'string.min': 'Password must be at least 6 characters long'
        })
        
})

const validateSignup = (userData) => {
    const { value, error } = signupSchema.validate(userData, { abortEarly: false });

    if (error) {
        const errorMesaage = error.details.map((err) => err.message).join(', ');
        throw new Error(errorMesaage);
    }

    return value;
}

const validateLogin = (userData) => {
    const { value, error } = loginSchema.validate(userData, { abortEarly: false });

    if (error) {
        const errorMessage = error.details.map((err) => err.message).join(', ');
        throw new Error(errorMessage);
    }

    return value;
}

module.exports = {
    validateSignup,
    validateLogin,
}