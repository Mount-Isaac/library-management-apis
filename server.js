import express from 'express'
import { sequelize } from './configs/db_config.js'
import bookRoutes from './routes/books.js'
import userRoutes from './routes/auth.js'
import { errorHandler } from './middlewares/error.js'
import { notFound } from './middlewares/notFound.js'

const port = process.env.NODE_PORT || 13000
const app = express()

app.use(express.json())
app.use(express.urlencoded())

app.get("/", (req, res) =>{
    res.status(200).json({
        message: "Library management APIs are running",
        status: "Healthy",
        version: "1.0.0",
    })
})
app.post("/", (req, res) =>{
    res.status(200).json({
        message: "Library management APIs are running",
        status: "Healthy",
        version: "1.0.0",
    })
})

app.use("/api/books", bookRoutes)
app.use("/api/auth", userRoutes)
app.use(errorHandler)
app.use(notFound)


sequelize.authenticate()
    .then(()=>{
        console.log("Database connection has been established.");
        return sequelize.sync();
    })
    .then(()=>{
        app.listen(port, ()=>{console.log(`Express Library management APIs running on port ${port}`)})
    })
    .catch(err =>{console.log(`Error starting app: ${err}`)})

