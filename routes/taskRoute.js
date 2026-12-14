import express from "express";

const router = express.Router();



router.get("/",(req,res)=>{
    res.send("Welcom to Task Management API");
});

const tasks = [
          { id: 1, title: "Learn Node.js", status: "completed" },
          { id: 2, title: "Build HTTP Server", status: "pending" }
];
router.get("/",(req,res)=>{
    res.json(tasks);
});


router.post("/",(req,res)=>{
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

export default router;
