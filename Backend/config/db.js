const mongoose = require("mongoose")
const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Database connected successfully")
    } catch (error) {
        console.error(`DB not connected ,${error}`)
        console.error(error.message)
        process.exit(1)
        
    }
}
module.exports = connectDB