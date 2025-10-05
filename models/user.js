const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: true
    },
    last_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});


UserSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }

    try{
        const hashedPassword = await bcrypt.hash(this.password, 10);
        this.password = hashedPassword;

        next();

    } catch (err) {
        next(err);
    }
})

UserSchema.methods.isValidPassword = async function (password) {
    try {
        return await bcrypt.compare(password, this.password);
    } catch (err) {
        throw err;
    }
}


module.exports = mongoose.model('User', UserSchema);