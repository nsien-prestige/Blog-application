const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const AuthRouter = require('./routes/authRoutes');
const BlogRouter = require('./routes/blogRoutes');
const ViewRouter = require('./routes/viewsRoutes');

const app = express();
dotenv.config()

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', './views')

app.use(express.static('public'));

app.use('/', ViewRouter)
app.use('/api/auth', AuthRouter);   
app.use('/api/blogs', BlogRouter);


module.exports = app;
