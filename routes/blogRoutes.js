const authenticateJWT = require('../middleware/authMiddleware');
const { 
    createBlogController, 
    getBlogsController, 
    getBlogByIdController, 
    getUserBlogsController,
    updateBlogController, 
    deleteBlogController 
} = require('../controllers/blogController')

const BlogRouter = require('express').Router();

// Protected routes
BlogRouter.post('/',authenticateJWT, createBlogController);
BlogRouter.get('/my-blogs', authenticateJWT, getUserBlogsController);
BlogRouter.patch('/:id', authenticateJWT, updateBlogController);
BlogRouter.delete('/:id', authenticateJWT, deleteBlogController);

// Public routes
BlogRouter.get('/', getBlogsController);
BlogRouter.get('/:id', getBlogByIdController);


module.exports = BlogRouter;