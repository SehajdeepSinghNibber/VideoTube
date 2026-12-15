import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"})) // extended meaning hum objects ke ander bhi objects de sakte hai i.e. nested objects
app.use(express.static("public"))
app.use(cookieParser())

// routes import 

import userRouter from './routes/user.routes.js'

// routes declaration

app.use("/api/v1/users",userRouter)

export { app }