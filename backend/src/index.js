// const express=require("express");
import express from "express";//express framework used to make API development fast using build in features
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/message.routes.js";
import { connectDB } from "./lib/db.js";
import cookieParser from "cookie-parser";
import cors from "cors"


dotenv.config();
const app=express();

// access .env file using the Proceess
const PORT=process.env.PORT;

// allow to extract json data out of req body
// app.use(express.json());
app.use(express.json({ limit: '50mb' })); // Parse JSON payloads with a size limit of 50MB
app.use(express.urlencoded({ limit: '50mb', extended: true }));
// used to parse the cookies
app.use(cookieParser());

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

// route for authentication
app.use("/api/auth",authRoutes);

app.use("/api/message",messageRoutes);

app.listen(PORT ,()=>{
    console.log("server is running on PORT: ",PORT);
    connectDB();
});