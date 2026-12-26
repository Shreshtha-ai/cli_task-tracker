import { loadTasks, saveTasks } from "./storage.js";
const VALID_FILTERS = ["done", "todo", "in-progress", "not-done"];

function parseTaskId(rawId) {
  const id = Number(rawId);
  if (!rawId || !Number.isInteger(id) || id <= 0) {
    console.error("Error: Please provide a valid positive numeric task ID.");
    process.exit(1);
  }
  return id;
}

function findTaskorExit(tasks,id){
    const task = tasks.find((t)=>t.id ===id); 
    if(!task){
        console.error(`Error: task with ID ${id} not found`);
        process.exit(1);
    }
    return task;

}

function addTask(description){
    if(!description || !description.trim()){
        console.error("Error: task description cannot be empty");
        process.exit(1);
    }
    const tasks = loadTasks();
    const nextId = tasks.length >0? Math.max(...tasks.map((t)=>t.id))+1:1;
    const now = new Date().toISOString();

    const newTask  ={
        id:nextId,
        description:description.trim(),
        status:"todo",
        createdAt:now,
        updatedAt: now,

    };

    tasks.push(newTask);
    saveTasks(tasks);
    console.log(`Task added successfully (ID: ${newTask.id})`);

}

function updateTask(task_id,description){
    const id = parseTaskId(task_id);
    if(!description || !description.trim()){
        console.error("Error: new description cannot be empty");
        process.exit(1);
    }

    const tasks = loadTasks();
    const task = findTaskorExit(tasks,id);

    task.description = description.trim();
    task.updatedAt = new Date().toISOString();

    saveTasks(tasks);
    console.log(`Task ${id} updated sucessfully`);

}

function deleteTask(task_id){
    const id = parseTaskId(task_id);
    const tasks = loadTasks();
    const index = tasks.findIndex((t) => t.id === id);

    if (index === -1) {
    console.error(`Error: Task with ID ${id} not found.`);
    process.exit(1);
  }

  tasks.splice(index,1); // it remove the task at index and move the elements after that to 1 index above occupying the index 
  saveTasks(tasks);
  console.log(`Task ${id} deleted successfully.`);
}

function markTask(task_id,status){
    const id = parseTaskId(task_id);
    const tasks = loadTasks();

    const task = findTaskorExit(tasks,id);
    task.status = status
    task.updatedAt  = new Date().toISOString();

    saveTasks(tasks);
  console.log(`Task ${id} marked as ${status}.`);
}

function listTasks(filter){
    if (filter && !VALID_FILTERS.includes(filter)) {
    console.error(
      `Error: Invalid filter "${filter}". Allowed: ${VALID_FILTERS.join(", ")}`
    );
    process.exit(1);
  }
  const tasks = loadTasks();
  let filtered = tasks;
  if (filter === "not-done") {
    filtered = tasks.filter((t) => t.status !== "done");
  } else if (filter) {
    filtered = tasks.filter((t) => t.status === filter);
  }

  if (filtered.length === 0) {
    console.log(
      filter ? `No tasks found matching "${filter}".` : "No tasks found."
    );
    return;
  }

  for (const task of filtered) {
    console.log(`[${task.id}] (${task.status}) ${task.description}`);
  }
}

export {listTasks,addTask,markTask,deleteTask,updateTask};






