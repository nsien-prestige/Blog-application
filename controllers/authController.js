const { Signup, Login} = require('../services/authServices')

const SignupController = async (req, res) => {
    try {
        const userData = req.body;
        const newUser = await Signup(userData);

        res.status(201).json({
            message: 'User created successfully',
            user: newUser
        });

    } catch (err) {
        if (err.message === 'User already exists') {
            return res.status(400).json({
                message: 'User already exists. Please log in instead.',
                error: err.message
            })
        }

        return res.status(400).json({
            message: 'Error creating user',
            error: err.message
        })
    }
}

const LoginController = async (req, res) => {
    try {
        const userData = req.body;
        const loggedInUser = await Login(userData);

        res.status(200).json({
            message: 'Login successfully',
            user: loggedInUser
        });

    } catch (err) {
        if (err.message === 'Invalid email or password') {
            return res.status(401).json({
                message: 'Invalid email or password. Please try again.',
                error: err.message
            })

        } else if (err.message === 'User does not exist') {
            return res.status(404).json({
                message: 'No account found with that email. Please sign up first.',
                error: err.message
            })

        } else {
            return res.status(400).json({
                message: 'Error logging in',
                error: err.message
            })
        }
    }
}

module.exports = {
    SignupController,
    LoginController,
}

