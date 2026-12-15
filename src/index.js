import dotenv from "dotenv"
import { app } from "./app.js";
import connectDb from "./db/db.js";

dotenv.config()

connectDb()
.then(()=>{
    const server = app.listen(process.env.PORT || 8000, ()=>{
        console.log("Server is running at PORT:",process.env.PORT)
    })
    server.on("errpr",(error)=>{
        console.log("Error:",error)
        throw error
    })
})
.catch((err)=>{
    console.log("MONGO db connection failed!!",err)
})