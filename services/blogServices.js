const BlogModel = require('../models/blog');
const UserModel = require('../models/user');
const { validateBlog } = require('../utils/blogValidator');
const calculateReadingTime = require('../utils/calculateReadingTime');
const mongoose = require('mongoose');

const createBlog = async (blogData, userId) => {
    const validatedBlog = validateBlog(blogData);

    validatedBlog.author = userId || validatedBlog.author;
    if (!validatedBlog.author) {
        throw new Error('Author ID is required to create a blog');
    }

    validatedBlog.reading_time = calculateReadingTime(validatedBlog.body);

    const blog = new BlogModel(validatedBlog);
    const savedBlog = await blog.save();

    const populatedBlog = await BlogModel.findById(savedBlog._id)
        .populate('author', 'first_name last_name email');

    return populatedBlog;
}

const getBlogs = async ({ state, page = 1, limit = 20, search, sort }) => {

    const filter = {};

    if (state) {
        filter.state = state;
    } else{
        filter.state = 'published';
    }

    if (search) {
        const matchingUsers = await UserModel.find({
            $or: [
                { first_name: { $regex: search, $options: 'i' } },
                { last_name: { $regex: search, $options: 'i' } },
            ]
        }).select('_id')

        const authorIds = matchingUsers.map(user => user._id);

        filter.$or = [
            { author: { $in: authorIds } },
            { title: { $regex: search, $options: 'i' } },
            { tags: { $regex: search, $options: 'i' } },
        ]
    }

    let sortOption = {};

    if (sort) {
        const [field, order] = sort.split(':');
        sortOption[field] = order === 'desc' ? -1 : 1;

    } else {
        sortOption = { createdAt: -1 }
    }

    const skip = (page - 1) * limit

    const blogs = await BlogModel.find(filter)
        .populate('author', 'first_name last_name email')
        .sort(sortOption)
        .skip(skip)
        .limit(parseInt(limit))

    const totalBlogs = await BlogModel.countDocuments(filter);

    return {
        blogs,
        total: totalBlogs,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(totalBlogs / limit)
    };
}

const getBlogById = async (blogId) => {
    const blog = await BlogModel.findById(blogId)
        .populate('author', 'first_name last_name email');

        if (!blog) {
            throw new Error('Blog not found');
        }
    
    blog.read_count += 1;

    await blog.save();
    return blog;
}

const getUserBlogs = async (userId, { state, page = 1, limit = 20, search, sort }) => {
    console.log('REQ.USER.ID:', userId);
    if (!userId) throw new Error('User ID is required')

    const filter = { author: new mongoose.Types.ObjectId(userId) };

    if (state) {
        filter.state = state;
    }

    if (search) {
        filter.$or = [
            { title: { $regex: search, $options: 'i' } },
            { tags: { $regex: search, $options: 'i' } }
        ]
    }

    let sortOption = {};

    if (sort) {
        const [field, order] = sort.split(':');
        sortOption[field] = order === 'desc' ? -1 : 1
    } else {
        sortOption = { createdAt: -1 };
    }

    const skip = (page - 1) * limit;

    const blogs = await BlogModel.find(filter)
        .populate('author', 'first_name last_name email')
        .sort(sortOption)
        .skip(skip)
        .limit(parseInt(limit))

    const totalBlogs = await BlogModel.countDocuments(filter);

    return {
        blogs,
        total: totalBlogs,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(totalBlogs / limit)
    }
};

const updateBlog = async (blogId, blogData, userId) => {
    const blog = await BlogModel.findById(blogId);

    if (!blog) {
        throw new Error('Blog not found');
    }

    if (blog.author.toString() !== userId.toString()) {
        throw new Error('Not authorized');
    }

    const updateData = await validateBlog(blogData, { partial: true });
    Object.assign(blog, updateData);

    if (updateData.body) {
        blog.reading_time = calculateReadingTime(updateData.body);
    }

    console.log('blogId:', blogId);
    console.log('blog.author:', blog.author);
    console.log('userId:', userId);

    await blog.save();
    return blog;
}

const deleteBlog = async (blogId, userId) => {
    const blog = await BlogModel.findById(blogId);

    if (!blog) {
        throw new Error('Blog not found');
    }

    if (blog.author.toString() !== userId) {
        throw new Error('Not authorized');
    }

    await blog.deleteOne();
    return blog;
}


module.exports = {
    createBlog,
    getBlogs,
    getBlogById,
    getUserBlogs,
    updateBlog,
    deleteBlog
}   