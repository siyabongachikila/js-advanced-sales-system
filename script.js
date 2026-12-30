const STORAGE_KEY = "tasks";
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskStatus = document.getElementById("taskStatus");
const taskSummary = document.getElementById("taskSummary");

let tasks = loadTasks();

function loadTasks() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((task) => task && typeof task.text === "string")
      .map((task) => ({ text: task.text, done: Boolean(task.done) }));
  } catch {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}

function render() {
  taskList.replaceChildren();
  const completed = tasks.filter((task) => task.done).length;
  taskSummary.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"} · ${completed} completed`;

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No tasks yet. Add one above to get started.";
    taskList.append(empty);
    return;
  }

  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    item.className = "task-item";
    if (task.done) item.classList.add("is-done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `${task.done ? "Mark incomplete" : "Mark complete"}: ${task.text}`);
    checkbox.addEventListener("change", () => {
      tasks[index].done = checkbox.checked;
      taskStatus.textContent = saveTasks()
        ? "Task updated."
        : "This browser could not save the list. Changes will last only until you leave the page.";
      render();
    });

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "delete-button";
    removeButton.textContent = "Delete";
    removeButton.setAttribute("aria-label", `Delete task: ${task.text}`);
    removeButton.addEventListener("click", () => {
      tasks.splice(index, 1);
      taskStatus.textContent = saveTasks()
        ? "Task deleted."
        : "This browser could not save the list. Changes will last only until you leave the page.";
      render();
    });

    item.append(checkbox, text, removeButton);
    taskList.append(item);
  });
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    taskStatus.textContent = "Enter a task first.";
    taskInput.focus();
    return;
  }

  tasks.push({ text, done: false });
  taskInput.value = "";
  taskStatus.textContent = saveTasks()
    ? "Task added."
    : "This browser could not save the list. Changes will last only until you leave the page.";
  render();
  taskInput.focus();
});

render();
