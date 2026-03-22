require('dotenv').config()
const express = require('express')
const connectDB = require("./config/db")
const app = express()
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

app.use(notFound);
app.use(errorHandler);
app.use(express.json())
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

const PORT = process.env.PORT || 5000

const startServer = async()=>{
    try {
        await connectDB()
        app.listen(PORT , ()=>{
            console.log(`Server is connected successfully ${PORT}`)
        })
    } catch (error) {
        console.log("Error starting server:", error.message)
    
    }
}
startServer()