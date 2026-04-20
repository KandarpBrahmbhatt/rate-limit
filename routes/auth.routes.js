import express from 'express'
import { login, sigup } from '../controller/auth.controller.js'
import { loginLimiter, registerLimiter } from '../middleware/rateLimit.middleware.js'
const authRouter = express.Router()

authRouter.post("/signup",registerLimiter,sigup)
authRouter.post("/login",loginLimiter,login)


export default authRouter