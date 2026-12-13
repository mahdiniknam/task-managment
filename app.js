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

const app =  express();

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Welcom to Task Management API");
});


const tasks = [
          { id: 1, title: "Learn Node.js", status: "completed" },
          { id: 2, title: "Build HTTP Server", status: "pending" }
];
app.get("/tasks",(req,res)=>{
    res.json(tasks);
});

app.post("/tasks",(req,res)=>{
    const title = req.body.title;
    if(typeof title !== "string" || !title.trim()){
        res.status(400).json({message:"title is required"});
    }else{

        const newTask={
            id : tasks.length+1,
            title : title.trim(),
            status : "pending"
        }
        tasks.push(newTask);
        res.status(201).json(newTask);
    }
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});







































