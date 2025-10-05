const app = require('./app')
const db = require('./config/db')

const PORT = process.env.PORT || 3000


// Connect to database
db.connectDB()

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`)
})