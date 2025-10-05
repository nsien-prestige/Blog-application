const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()

const MONGO_URI = process.env.MONGO_URI

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI)
        console.log('MongoDB connected successfully')
    } catch (err) {
        console.error('MongoDB connection error:', err.message)
    }
}

module.exports = { connectDB } 

