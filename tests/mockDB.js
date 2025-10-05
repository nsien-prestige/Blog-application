const mongoose = require('mongoose')
const { MongoMemoryServer } = require('mongodb-memory-server')

let mongoServer;

async function connect() {
    mongoServer = await MongoMemoryServer.create()
    const uri =  mongoServer.getUri()
    await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })

    console.log('Connected to in-memory database')
}

async function close() {
    await mongoose.connection.dropDatabase()
    await mongoose.connection.close()
    await mongoServer.stop()

    console.log('Disconnected from in-memory database')
}

async function clear() {
    const collections = mongoose.connection.collections
    for (const key in collections) {
        const collection = collections[key]
        await collection.deleteMany({})
    }

    console.log('Cleared in-memory database')
}

module.exports = {
    connect,
    close,
    clear
}