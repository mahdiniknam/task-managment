const tasks = [
          { id: 1, title: "Learn Node.js", status: "completed" },
          { id: 2, title: "Build HTTP Server", status: "pending" }
];



function getAllTasks(){
    return tasks;
}

function createTask(title){
    const newTask={
        id : tasks.length+1,
        title : title,
        status : "pending"
    }

    tasks.push(newTask);

    return newTask;
}


export { getAllTasks , createTask};