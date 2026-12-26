import fs from "node:fs"
import path from "node:path"

const TASKS_FILE = path.join(process.cwd(), "tasks.json");

export function loadTasks(){
    if(!fs.existsSync(TASKS_FILE)){
        fs.writeFileSync(TASKS_FILE,JSON.stringify([],null,2),"utf-8");

        return [];
    }
    try{
        const raw = fs.readFileSync(TASKS_FILE,"utf-8").trim();

        if(!raw){
            return [];

        }
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
        throw new Error("tasks.json must contain a JSON array.");
    }
    return parsed;
    }catch(err){
        console.error(`Error reading tasks.json: ${err.message}`);
        process.exit(1);
    }

}

export function saveTasks(tasks){
    try{
        fs.writeFileSync(TASKS_FILE,JSON.stringify(tasks,null,2),"utf-8");
    }catch(err){
        console.error(`error writing tasks.json: ${error.message}`);
        process.exit(1);
    }
}




