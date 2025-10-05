const express = require('express');
const ViewRouter = express.Router();

ViewRouter.get('/', (req, res) => res.render('index'));

ViewRouter.get('/signup', (req, res) => res.render('signup'));

ViewRouter.get('/login', (req, res) => res.render('login'));

ViewRouter.get('/blogs', (req, res) => res.render('blog'));

ViewRouter.get('/create-blog', (req, res) => res.render('create-blog'));


module.exports = ViewRouter;
