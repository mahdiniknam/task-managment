/*import {createServer} from "node:http";
import {addTask,getTasks} from "./controllers/taskController.js";
import { handleTaskRoutes } from "./routes/taskRoute.js";        
const server = createServer(async (req,res)=>{

    if(req.method === "GET" && req.url === "/"){
        res.end("Welcome to Task Management API");
    }else if (req.method === "GET" && req.url === "/tasks"){
        getTasks(req,res);
    }else if (req.method === "POST" && req.url === "/tasks"){
      addTask(req,res);
    }else{
        res.statusCode=404;
        res.end("Route Not Found");
    }
});


server.listen(3000,()=>{
    console.log("Server is running on port 3000");
});*/



import express from "express";
import taskRoute from "./routes/taskRoute.js";
import logger from "./middlewares/logger.js";
import auth from "./middlewares/auth.js";
const app =  express();

app.use(express.json());
app.use(logger);
app.use("/tasks",auth,taskRoute);

app.get("/",(req,res)=>{
    res.send("Welcom to Task Management API");
});





app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});







































