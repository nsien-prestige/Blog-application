const Joi = require('joi')

const blogSchema = Joi.object({
    title: Joi.string()
        .min(3)
        .max(150)
        .required()
        .messages({
            'string.empty': 'Title is required',
            'string.min': 'Title must be at least 3 characters long',
            'string.max': 'Title cannot exceed 150 characters'
        }),
    body: Joi.string()
        .min(10)
        .required()
        .messages({
            'string.empty': 'Body is required',
            'string.min': 'Body must be at least 10 characters long'
        }),
    description: Joi.string()
        .min(10)
        .max(500)
        .optional()
        .messages({
            'string.empty': 'Description is required',
            'string.min': 'Description must be at least 10 characters long'
        }),
    tags: Joi.array()
        .items(Joi.string())
        .unique()
        .optional()
        .messages({
            'array.base': 'Tags must be an array of strings'
        }),
    state: Joi.string()
        .valid('draft', 'published')
        .default('draft')
        .optional()
        .messages({
            'any.only': 'State must be either "draft" or "published"'
        })
        
});

const validateBlog = (blogData, options = { partial: false }) => {
    const presence = options.partial ? 'optional' : 'required'; 
    const { value, error } = blogSchema.validate(blogData, { abortEarly: false, presence });

    if (error) {
        const errorMessage = error.details.map(detail => detail.message).join(', ');
        throw new Error(errorMessage);
    }

    return value;
} 

module.exports = {
    validateBlog
}