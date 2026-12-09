import {addTask,getTasks} from "../controllers/taskController.js";

function handleTaskRoutes(req,res){
    if(req.method === "GET" && req.url === "/"){
        res.end("Welcome to Task Management API");
    }else if(req.method === "GET" && req.url === "/tasks"){
        getTasks(req,res);
    }else if(req.method === "POST" && req.url === "/tasks"){
        addTask(req,res);
    }else{
        res.statusCode=404;
        res.end("Route Not Found");
    }
}


export {handleTaskRoutes};