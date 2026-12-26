// Automatically disable colors if output is redirected to a file or NO_COLOR is set
const useColor = process.stdout.isTTY && !process.env.NO_COLOR;

const ANSI = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  gray: "\x1b[90m",
};

export function style(text, ...codes) {
  if (!useColor) return String(text);
  const prefix = codes.map((code) => ANSI[code]).join("");
  return `${prefix}${text}${ANSI.reset}`;
}

export function logSuccess(message) {
  console.log(style(message, "green"));
}

export function logError(message) {
  console.error(style(message, "red", "bold"));
}

function formatDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function colorizeStatus(paddedStatus, rawStatus) {
  switch (rawStatus) {
    case "done":
      return style(paddedStatus, "green", "bold");
    case "in-progress":
      return style(paddedStatus, "yellow", "bold");
    default:
      return style(paddedStatus, "gray");
  }
}

export function printTaskTable(tasks) {
  // Calculate column widths dynamically from the actual data
  const idWidth = Math.max(2, ...tasks.map((t) => String(t.id).length));
  const statusWidth = 11; // fits "in-progress"
  const descWidth = Math.min(
    45,
    Math.max(11, ...tasks.map((t) => t.description.length))
  );
  const dateWidth = 14; // fits "26 Dec, 16:17"

  const header = [
    "ID".padEnd(idWidth),
    "Status".padEnd(statusWidth),
    "Description".padEnd(descWidth),
    "Updated".padEnd(dateWidth),
  ].join("  ");

  const divider = "-".repeat(header.length);

  console.log("");
  console.log(style(header, "bold", "cyan"));
  console.log(style(divider, "gray"));

  for (const task of tasks) {
    const idCol = style(String(task.id).padEnd(idWidth), "cyan");
    const statusCol = colorizeStatus(
      task.status.padEnd(statusWidth),
      task.status
    );

    // Truncate very long descriptions so rows don't wrap awkwardly
    const rawDesc =
      task.description.length > descWidth
        ? task.description.slice(0, descWidth - 3) + "..."
        : task.description;

    const descCol =
      task.status === "done"
        ? style(rawDesc.padEnd(descWidth), "dim")
        : rawDesc.padEnd(descWidth);

    const dateCol = style(formatDate(task.updatedAt).padEnd(dateWidth), "gray");

    console.log(`${idCol}  ${statusCol}  ${descCol}  ${dateCol}`);
  }

  console.log(style(divider, "gray"));
  console.log(style(`Total: ${tasks.length} task(s)`, "dim"));
  console.log("");
}