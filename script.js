let tasks = [];

const savedTasks = localStorage.getItem("tasks");
if (savedTasks) {
  tasks = JSON.parse(savedTasks);
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
const toggleThemeBtn = document.getElementById("toggleThemeBtn");

let currentFilter = "all"; 

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    if (
      currentFilter === "pending" && task.completed ||
      currentFilter === "completed" && !task.completed
    ) return;

    const li = document.createElement("li");
    li.className = "task " + (task.completed ? "completed" : "pending");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(index));

    const span = document.createElement("span");
    span.textContent = task.text;

    span.addEventListener("dblclick", () => deleteTask(index, span));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.style.marginLeft = "auto";
    deleteBtn.addEventListener("click", () => deleteTask(index));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  updateCounter();
}

function addTask() {
  const text = taskInput.value.trim();
  if (text !== "") {
    tasks.push({ text, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
  }
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function updateCounter() {
  const pending = tasks.filter(t => !t.completed).length;
  const completed = tasks.filter(t => t.completed).length;
  taskCounter.textContent = `Pendientes: ${pending} | Completadas: ${completed}`;
}

function editTask(index, spanElement) {
  const input = document.createElement("input");
  input.type = "text";
  input.value = tasks[index].text;
  input.className = "editing";

  input.addEventListener("blur", () => saveEdit(index, input, spanElement));
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") saveEdit(index, input, spanElement);
  });

  spanElement.replaceWith(input);
  input.focus();
}

function saveEdit(index, input, spanElement) {
  tasks[index].text = input.value.trim() || tasks[index].text;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}
document.getElementById("showAll").addEventListener("click", () => {
  currentFilter = "all";
  renderTasks();
});
document.getElementById("showPending").addEventListener("click", () => {
  currentFilter = "pending";
  renderTasks();
});
document.getElementById("showCompleted").addEventListener("click", () => {
  currentFilter = "completed";
  renderTasks();
});

toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleThemeBtn.textContent =
    document.body.classList.contains("dark") ? "☀ Modo claro" : "🌙 Modo nocturno";
});

addTaskBtn.addEventListener("click", addTask);
renderTasks();

