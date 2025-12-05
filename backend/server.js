import express from 'express';
import connectDb from "./config/db.js";
import dotenv from "dotenv"
const app= express();
const port=process.env.PORT 
dotenv.config()
connectDb();

app.get('/',(req,res)=>{
console.log(req);
res.send("hlo world")
})
app.listen(port,()=>console.log("server started"))

