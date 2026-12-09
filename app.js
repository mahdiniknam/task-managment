/*import { createTask , completeTask } from "./task.js";

const task = createTask("Learn Node.js");

const completedTask = completeTask(task);

console.log(completedTask);*/


/*function getTask(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id === 1) {
                resolve({
                    id: 1,
                    title: "Learn Node.js",
                    status: "pending"
                });
            } else {
                reject("Task not found");
            }
        }, 2000);
    });
}



async function showTask(id){

    try{

        const task = await getTask(id);

        console.log(task.title);
    }catch (error){
        console.log(error);
    }

}

showTask(1);*/


/*import fs from "node:fs";
import path from "node:path";


fs.writeFileSync("tasks.txt","Learn Node.js");

const data = fs.readFileSync("tasks.txt","utf-8");

const filePath = path.join("data","tasks.txt");

console.log(filePath);

console.log(data);
*/
/*
import { writeFile, readFile } from "node:fs/promises";
import path from "node:path";

const tasks = [
    {
        id: 1,
        title: "Learn JavaScript",
        status: "completed"
    },
    {
        id: 2,
        title: "Learn Node.js",
        status: "pending"
    }
];

const pathTasks = path.join("data","tasks.json");

const data = JSON.stringify(tasks);

await writeFile(pathTasks,data);


const results = await readFile(pathTasks,"utf-8");

const parsedTasks = JSON.parse(results);

parsedTasks.forEach((result)=>{
    console.log(result);
});

const pendingTasks = parsedTasks.filter((task)=>{

    return task.status === "pending";
});

pendingTasks.forEach((task)=>{
    console.log(task);
});*/



import {createServer} from "node:http";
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
});











































