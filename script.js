function addTask() {
  const input = document.getElementById("taskInput");
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.push({ text: input.value, done: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  input.value = "";
  render();
}

function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task, i) => {
    list.innerHTML += `<li onclick="toggle(${i})">${task.text}</li>`;
  });
}

function toggle(i) {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  tasks[i].done = !tasks[i].done;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

render();
