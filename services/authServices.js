const UserModel = require('../models/user');
const { validateSignup, validateLogin } = require('../utils/authValidator');
const JWT = require('../utils/jwt');

const Signup = async (userData) => {
    const validatedData = validateSignup(userData);

    const existingUser = await UserModel.findOne({ email: validatedData.email });

    if (existingUser) {
        throw new Error('User already exists');
    }

    const newUser = new UserModel(validatedData);
    await newUser.save();

    const token = JWT.encode({
        id: newUser._id,
        email: newUser.email
    });
    
    return {
        id: newUser._id,
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        email: newUser.email,
        token
    };

}

const Login = async (userData) => {
    const validatedData = validateLogin(userData);

    const existingUser = await UserModel.findOne({ email: validatedData.email });

    if (!existingUser) {
        throw new Error('User does not exist');
    }

    const isPasswordValid = await existingUser.isValidPassword(validatedData.password);

    if (!isPasswordValid) {
        throw new Error('Invalid email or password');
    }

    const token = JWT.encode({
        id: existingUser._id,
        email: existingUser.email
    })

    return {
        id: existingUser._id,
        first_name: existingUser.first_name,
        last_name: existingUser.last_name,
        email: existingUser.email,
        token
    }
}

module.exports = {
    Signup,
    Login,
}