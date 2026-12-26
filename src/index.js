#!/usr/bin/env node 
//the above line is a shebang
import {
  addTask,
  updateTask,
  deleteTask,
  markTask,
  listTasks,
} from "./tasks.js";
const [command, ...args] = process.argv.slice(2);

function printHelp(){
    console.log(`Usage:
  task-cli add "<description>"
  task-cli update <id> "<new description>"
  task-cli delete <id>
  task-cli mark-in-progress <id>
  task-cli mark-done <id>
  task-cli list [done | todo | in-progress | not-done]`.trim());
}

switch (command) {
  case "add": {
  addTask(args.join(" "));    
  break;
  }
case "update":
    updateTask(args[0], args.slice(1).join(" "));
    break;

  case "delete":
    deleteTask(args[0]);
    break;

  case "mark-in-progress":
    markTask(args[0], "in-progress");
    break;

  case "mark-done":
    markTask(args[0], "done");
    break;

  case "list":
    listTasks(args[0]);
    break;

  case "help":
  case "--help":
  case "-h":
  case undefined:
    printHelp();
    break;

  default:
    console.error(`Unknown command: "${command}"`);
    printHelp();
    process.exit(1);
}