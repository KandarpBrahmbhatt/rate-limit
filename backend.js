import express from 'express';
import dotenv from "dotenv"
import { rateLimit } from 'express-rate-limit'
import authRouter from './routes/auth.routes.js';
import { globalLimiter } from './middleware/rateLimit.middleware.js';
import coonectDB from './config/db.js';
dotenv.config()
const app = express()
app.use(express.json())

app.use(globalLimiter) // rate limit nu middleware add kariyu 6e globle badha mate 
app.use("/api/auth",authRouter)
const port = 5000
app.listen(port, () => {
    console.log(`server is started ${port}`)
    coonectDB()
})

export default app