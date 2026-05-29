// import express from "express";
// import {createServer} from "node:http";
// import { connectToSocket } from "./controllers/socketManager.js";

// import {Server} from "socket.io";

// import mongoose from "mongoose";
 
// import cors from "cors";

// import userRoutes from "./routes/users.routes.js";

// const app=express();
// const server=createServer(app);
// const io=connectToSocket(server);

// app.set("port",(process.env.PORT||8000));
// app.use(cors());

// app.use(express.json({limit:"40kb"}));
// app.use(express.urlencoded({limit:"40kb",extended:true}));

// app.use("/api/v1/users",userRoutes);


// const start=async()=>{
//     const connectionDb=await mongoose.connect("mongodb+srv://mbastembaste_db_user:P4e2RznPkZmZLF8O@cluster0.nweeuwz.mongodb.net/?appName=Cluster0");
//     console.log(`MONGO Connected DB Host:${connectionDb.connection.host}`);
//     server.listen(app.get("port"),()=>{
//         console.log("LISTEN ON PORT 8000");
//     })
// }

// start();

import dotenv from "dotenv";

dotenv.config();

const start = async () => {
  const connectionDb = await mongoose.connect(
    process.env.MONGO_URL
  );

  console.log(
    `MONGO Connected DB Host:${connectionDb.connection.host}`
  );

  server.listen(app.get("port"), () => {
    console.log("LISTEN ON PORT 8000");
  });
};