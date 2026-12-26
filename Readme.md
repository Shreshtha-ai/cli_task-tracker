# Task Tracker CLI (`task-cli`)

A lightweight, zero-dependency command-line application built with Node.js to track tasks and manage to-do lists directly from the terminal. Tasks are persisted in a local `tasks.json` file inside whichever directory you run the command from.

## The Idea

Most modern CLI tools rely heavily on external packages like `commander`, `yargs`, or `chalk`. This project deliberately strips all of that away to build a complete, resilient CLI from first principles using **only Node.js built-in modules**:

- Parse positional command-line arguments manually.
- Manage persistent storage with native file-system I/O and JSON serialization.
- Format readable, colorized terminal tables using raw ANSI escape codes.
- Handle invalid inputs, missing files, and corrupted JSON gracefully without crashing.

## Features

- **Full Task CRUD:** Add, update, and delete tasks via positional CLI arguments.
- **Status Tracking:** Move tasks across `todo`, `in-progress`, and `done`.
- **Filtered Views:** List all tasks or filter by `done`, `todo`, `in-progress`, or `not-done`.
- **Per-Directory Storage:** Automatically creates and manages `tasks.json` in the current working directory.
- **Polished Terminal Output:** Dynamic column alignment, truncated long descriptions, readable timestamps, and TTY-aware ANSI colors.
- **Graceful Error Handling:** Strict ID validation, empty-input checks, unknown-command help output, and corrupted-JSON recovery messages.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Runtime** | Node.js (v18+ recommended, ES Modules) |
| **File System & Paths** | Native `node:fs` and `node:path` |
| **CLI Argument Parsing** | Native `process.argv` |
| **Storage Format** | Local JSON (`tasks.json`) |
| **Terminal Styling** | Native ANSI escape codes + `process.stdout.isTTY` |
| **External Dependencies** | None (`0` npm packages) |

## Installation & Usage

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (bundled with Node.js)

### Setup

1. Clone the repository:
   ```bash
   git clone [https://github.com/Shreshtha-ai/cli_task-tracker.git](https://github.com/Shreshtha-ai/cli_task-tracker.git)
   cd cli_task-tracker
   ```

2. Link the CLI globally on your machine:
   ```bash
   npm link
   ```
   This registers `task-cli` in your global npm `PATH` so you can run it from any directory. *(To uninstall the global command later, run `npm unlink -g cli_task-tracker`.)*

### Command Reference

| Command | Description |
| :--- | :--- |
| `task-cli add "<description>"` | Add a new task (defaults to `todo`) |
| `task-cli update <id> "<description>"` | Update an existing task's description |
| `task-cli delete <id>` | Delete a task by its ID |
| `task-cli mark-in-progress <id>` | Mark a task as `in-progress` |
| `task-cli mark-done <id>` | Mark a task as `done` |
| `task-cli list` | List all tasks in the current directory |
| `task-cli list done` | List all completed tasks |
| `task-cli list todo` | List all untouched (`todo`) tasks |
| `task-cli list in-progress` | List all tasks currently `in-progress` |
| `task-cli list not-done` | List all tasks not marked `done` (`todo` + `in-progress`) |
| `task-cli help` | Show usage instructions |

### Example Workflow

```bash
# Add tasks
task-cli add "Work on portfolio"
task-cli add "Buy groceries"
task-cli add "Read Node.js docs"

# Update status and descriptions
task-cli mark-in-progress 1
task-cli mark-done 2
task-cli update 3 "Read Node.js fs and path docs"

# Inspect filtered lists
task-cli list
task-cli list done
task-cli list not-done

# Delete a task
task-cli delete 2
```

### Data Schema (`tasks.json`)

Running any command automatically creates `tasks.json` in your current working directory if it does not exist:

```json
[
  {
    "id": 1,
    "description": "Work on portfolio",
    "status": "in-progress",
    "createdAt": "2026-12-26T10:30:00.000Z",
    "updatedAt": "2026-12-26T10:45:00.000Z"
  }
]
```

## Project Architecture

The codebase is split into four single-responsibility modules so CLI routing, business logic, persistence, and presentation stay decoupled:

```text
cli_task-tracker/
├── package.json        # Enables ES Modules ("type": "module") and maps "bin" -> task-cli
├── README.md
├── .gitignore
└── src/
    ├── index.js        # Entry point: shebang, process.argv parsing, command switch
    ├── tasks.js        # Core CRUD operations, status updates, filtering, input validation
    ├── storage.js      # Reads/writes tasks.json in process.cwd() with error guards
    └── format.js       # Native ANSI styling, date formatting, aligned table renderer
```

