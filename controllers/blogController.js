const blogService = require('../services/blogServices')

const createBlogController = async (req, res) => {
    try{
        const blogData = req.body;
        const userId = req.user.id;
        const blog = await blogService.createBlog(blogData, userId);

        res.status(201).json({
            success: true,
            message: 'Blog created successfully',
            blog
        })
    } catch (error) {
        console.log(error);
        res.status(400).json({
            success: false,
            message: 'Internal Server Error',
            error: error.message
        })
    }
}

const getBlogsController = async (req, res) => {
    try{
        const { state, page, limit, search, sort } = req.query;
        const blogs = await blogService.getBlogs(req.query);

        res.status(200).json({
            success: true,
            message: 'Blogs fetched successfully',
            ...blogs
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false, 
            message: "Couldn't get blogs try again",
            error: error.message
        })
    }
}

const getBlogByIdController = async (req, res) => {
    try{
        const blogId = req.params.id;
        const blog = await blogService.getBlogById(blogId);

        res.status(200).json({
            success: true,
            message: 'Blog fetched successfully',
            blog
        })

    } catch (error) {
        console.log(error);

        if (error.message === 'Blog not found') {
            res.status(404).json({
                success: false,
                message: 'Blog not found',
                error: error.message
            })
        }

        res.status(500).json({
            success: false, 
            message: "Couldn't get blog try again",
            error: error.message
        })
    }
}

const getUserBlogsController = async (req, res) => {
    try {
        const userId = req.user.id;
        console.log('REQ.USER.ID:', userId);

        const { state, page, limit } = req.query;

        const blogs = await blogService.getUserBlogs(userId, { state, page, limit });

        res.status(200).json({
            success: true,
            message: "User blogs fetched successfully",
            ...blogs
        })

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Couldn't fetch user blogs, try again",
            error: error.message
        })
    }
};


const updateBlogController = async (req, res) => {
    try{
        const blogId = req.params.id;
        const blogData = req.body;
        const userId = req.user.id;
        const blog = await blogService.updateBlog(blogId, blogData, userId);

        res.status(200).json({
            success: true,
            message: 'Blog updated successfully', 
            blog
        })

    } catch (error) {
        console.log(error);

        if (error.message === 'Blog not found') {
            return res.status(404).json({
                success: false,
                message: 'Blog not found',
                error: error.message
            })
        }

        if (error.message === 'Not authorized') {
            return res.status(403).json({
                success: false,
                message: 'You are not allowed to update this blog',
                error: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "Couldn't update blog try again",
            error: error.message
        })
    }
}

const deleteBlogController = async (req, res) => {
    try{
        const blogId = req.params.id;
        const userId = req.user.id;
        const blog = await blogService.deleteBlog(blogId, userId);

        res.status(200).json({
            success: true,
            message: 'Blog deleted successfully', 
        })

    } catch (error) {
        console.log(error);

        if (error.message === 'Blog not found') {
            return res.status(404).json({
                success: false,
                message: 'Blog not found',
                error: error.message
            })
        }

        if (error.message === 'Not authorized') {
            return res.status(403).json({
                success: false,
                message: 'You are not allowed to delete this blog',
                error: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}


module.exports = {
    createBlogController,
    getBlogsController,
    getBlogByIdController,
    getUserBlogsController,
    updateBlogController,
    deleteBlogController
}