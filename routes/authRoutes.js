const { SignupController, LoginController } = require('../controllers/authController');

const AuthRouter = require('express').Router();

AuthRouter.post('/signup', SignupController);
AuthRouter.post('/login', LoginController);

module.exports = AuthRouter;