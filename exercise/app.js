/*const taskId=1;
const title="Learn JavaScript";
const description = "Learn javascript fundamentals";
const isCompleted = false;
const priority = "high";

console.log(`Task:${title}`);
console.log(`Priority:${priority}`);
console.log(`Completed:${isCompleted}`);*/

/*
let taskStatus="pending";
taskStatus="completed";

console.log(`Status:${taskStatus}`);*/

/*function createTask(title){
    const task={
        title : task,
        status : "pending"
    }

    return task;
}*/

/*const createTask = (title)=>{
    const task={
        title : "title",
        status : "pending"
    }
    return task;
}*/


/*function isTaskCompleted(task){
    if(task.status=="completed"){
        return true
    }else{
        return false;
    }
}*/

/*function isTaskCompleted(task){
    return task.status === "completed";
}*/

/*const getTaskCompleted=(title)=>{
    console.log(`This ${task} is completed`);
}*/

/*const createTask=(title)=>{
    const task={
        title,
        status : "pending"
    }
    return task;
}

function getTaskSummary(task){
    return `Task : ${task.title} | Status: ${task.status}`;
}*/


/*const tasks=[
{
    title : "Learn JavaScript",
    status : "completed"
},
{
    title : "Learn Node.js",
    status : "pending"
},
{
    title : "Learn Express",
    status : "pending"
}
];*/

/*tasks.forEach((task)=>{
    console.log(task.title);
});*/


/*const title = tasks.map((task)=>{

    return task.title;
});

console.log(title);*/


/*const completedTasks=tasks.filter((task)=>{
    return task.status=="completed";
});*/

/*console.log(completedTasks);

tasks.push({
    title: "Learn Fastify",
    status : "pending"
});

console.log(tasks.length);
console.log(tasks);
*/

/*const tasks = [
    {
        id: 1,
        title: "Learn JavaScript",
        status: "completed"
    },
    {
        id: 2,
        title: "Learn Node.js",
        status: "pending"
    },
    {
        id: 3,
        title: "Learn Express",
        status: "pending"
    },
    {
        id: 4,
        title: "Learn PostgreSQL",
        status: "completed"
    }
];

tasks.forEach((task)=>{
    console.log(task);
});

const title = tasks.map((task)=>{
    return task.title;
});
console.log(title);

const pendingTasks = tasks.filter((task)=>{
    return task.status=="pending";
});
console.log(pendingTasks);


const task = tasks.find((task)=>{
    return task.id=3;
});

console.log(task);*/


/*const tasks = [
    { title: "Task 1", status: "pending" },
    { title: "Task 2", status: "completed" },
    { title: "Task 3", status: "pending" }
];
const result = tasks.filter(task => task.status === "pending");

console.log(tasks);
console.log(result);*/

/*
const task = {
    id: 10,
    title: "Build Task App",
    status: "pending",
    priority: "high"
};


const {title,status} = task;

const {priority : taskPriority} =task;

const technologies = ["JavaScript", "Node.js", "Express", "PostgreSQL"];

const [first,second] = technologies;

const updetedTask = {
    ...task,
    status : "completed",
    completedAt: "2026-11-29",
};

console.log(task);
console.log(updetedTask);*/