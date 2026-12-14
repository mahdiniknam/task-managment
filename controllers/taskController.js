
import {getAllTasks , createTask as createTaskService} from "../services/taskService.js";

export const getTasks = (req,res)=>{
    res.json(getAllTasks());
}


export const createTask = (req,res)=>{
    const title = req.body.title;

    if(typeof title !== "string" || !title.trim()){
        return res.status(400).json({message : "title is required"});
    }

    const newTask = createTaskService(title);

    res.status(201).json(newTask);
}