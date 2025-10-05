const UserModel = require('../models/user');
const BlogModel = require('../models/blog');
const { connect, clear, close } = require('./mockDB');
const supertest = require('supertest');
const JWT = require('../utils/jwt')
const app = require('../app');

let userId;
let token;

beforeAll(async () => await connect());
afterEach(async () => await clear());
afterAll(async () => await close());


describe("Blog Service Tests", () => {

  beforeEach(async () => {
    const user = await UserModel.create({
        first_name: 'Test',
        last_name: 'User',
        email: 'testuser@example.com',
        password: 'password123'
    });

    userId = user._id;
    token = JWT.encode({ id: userId, email: user.email });
  });


  it('POST /api/blogs - should create a new blog', async () => {
    const res = await supertest(app)
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send({
          title: 'My First Blog',
          body: 'This is the body of the blog.',
          description: 'This is a description.',
          tags: ['test', 'blog']
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.blog).toHaveProperty('title', 'My First Blog');
    expect(res.body.blog).toHaveProperty('author');
    expect(res.body.blog.author).toHaveProperty('email', 'testuser@example.com');
  });

  it('GET /api/blogs - should fetch all blogs', async () => {
      await BlogModel.create({
        title: 'My First Blog',
        body: 'This is the body of the blog.',
        description: 'This is a description.',
        tags: ['test', 'blog'],
        author: userId,
        state: 'published'
      });

    const res = await supertest(app).get('/api/blogs');

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.blogs.length).toBe(1);
    expect(res.body.blogs[0]).toHaveProperty('title', 'My First Blog');
  });

  it('GET /api/blogs/:id - should fetch a single blog by ID', async () => {
    const blog = await BlogModel.create({
      title: 'My Second Blog',
      body: 'This is the second blog body.',
      description: 'This is the second blog description.',
      tags: ['second', 'blog'],
      author: userId,
      state: 'published'
    });

    const res = await supertest(app).get(`/api/blogs/${blog._id}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.blog).toHaveProperty('title', 'My Second Blog');
    expect(res.body.blog.author).toHaveProperty('email', 'testuser@example.com');
  });

  it('GET /api/blogs/my-blogs - should fetch all blogs of the logged-in user', async () => {
    await BlogModel.create({
      title: 'User Blog 1',
      body: 'Body of user blog 1',
      description: 'Description',
      tags: ['user', 'blog'],
      author: userId,
      state: 'published'
    });

    await BlogModel.create({
      title: 'User Blog 2',
      body: 'Body of user blog 2',
      description: 'Description',
      tags: ['user', 'blog'],
      author: userId,
      state: 'draft'
    });

    const res = await supertest(app)
      .get('/api/blogs/my-blogs')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.blogs.length).toBe(2); 
    expect(res.body.blogs[0]).toHaveProperty('author');
    expect(res.body.blogs[0].author).toHaveProperty('email', 'testuser@example.com');
  });

  it('PATCH /api/blogs/:id - should update a blog', async () => {
    const blog = await BlogModel.create({
      title: 'Blog to Update',
      body: 'Original body',
      description: 'Original description',
      tags: ['update'],
      author: userId,
      state: 'draft'
    });

    const res = await supertest(app)
      .patch(`/api/blogs/${blog._id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Updated Blog Title',
        body: 'Updated body'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.blog).toHaveProperty('title', 'Updated Blog Title');
    expect(res.body.blog).toHaveProperty('body', 'Updated body');
  });


  it('DELETE /api/blogs/:id - should delete a blog', async () => {
    const blog = await BlogModel.create({
      title: 'Blog to Delete',
      body: 'This blog will be deleted.',
      description: 'Description',
      tags: ['delete', 'test'],
      author: userId,
      state: 'published'
    });

    const res = await supertest(app)
      .delete(`/api/blogs/${blog._id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('Blog deleted successfully');

    const deletedBlog = await BlogModel.findById(blog._id);
    expect(deletedBlog).toBeNull();
  });


});
