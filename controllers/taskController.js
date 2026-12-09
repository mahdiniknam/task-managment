import { getAllTasks,createTask } from "../services/taskService.js";

async function addTask(req, res) {

    let body = "";

    for await (const chunk of req) {
        body += chunk;
    }

    try {
        const data = JSON.parse(body);

        if (typeof data.title !== "string" || !data.title.trim()) {
            res.statusCode = 400;
            res.end(JSON.stringify({
                message: "Title is required"
            }));
            return;
        }

        const newTask = createTask(data.title);

        res.statusCode = 201;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(newTask));

    } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({
            message: "Invalid JSON"
        }));
    }
}


 function getTasks(req,res) {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(getAllTasks()));
}


export {addTask,getTasks};