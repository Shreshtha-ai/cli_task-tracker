#!/usr/bin/env node 
//the above line is a shebang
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
    const description = args.join(" ");
    console.log("Action: ADD | Description:", description);
    break;
  }
  case "update": {
    const id = args[0];
    const newDescription = args.slice(1).join(" ");
    console.log("Action: UPDATE | ID:", id, "| New Description:", newDescription);
    break;
    
  }
  case "delete":{
    const id = args[0];
    console.log("Action:delete | ID:",id);
    break;
  }
  case "mark-in-progress": {
    const id = args[0];
    console.log("Action: MARK IN-PROGRESS | ID:", id);
    break;
  }

  case "mark-done": {
    const id = args[0];
    console.log("Action: MARK DONE | ID:", id);
    break;
  }

  case "list": {
    const filter = args[0] || "all";
    console.log("Action: LIST | Filter:", filter);
    break;
  }

  case "help":
  case "--help":
  case "-h":
  case undefined:
    printhelp();
    break;

  default:
    console.error(`Unknown command: "${command}"`);
    printHelp();
    process.exit(1);
}