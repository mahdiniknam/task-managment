function createTask(title){
    return {
        title: title,
        status: "pending",
    }
};

function completeTask(task){
    return {
        ...task,
        status: "completed",
    }
}

export { createTask , completeTask};