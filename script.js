const input = document.getElementById("task-input");
const addBtn = document.getElementById("task-add-btn");
const tasksList = document.getElementById("tasks-list");
let tasks = [];

tasks = JSON.parse(localStorage.getItem("myTasksList"));
function updateStorge(params) {
  localStorage.setItem("myTasksList", JSON.stringify(tasks));
}
if (tasks == null) {
  updateStorge();
}
let text = "";
input.addEventListener("change", (e) => {
  text = e.target.value;
});

function makeTask(task) {
  const li = document.createElement("li");
  if (task.isDone) li.classList.add("done");
  const p = document.createElement("p");
  p.textContent = task.text;
  const taskbtnDiv = document.createElement("div");
  taskbtnDiv.classList.add("task-btn");

  const doneBtn = document.createElement("button");
  doneBtn.classList.add("btn-done", task.isDone ? "none" : "t");
  doneBtn.innerText = "Done";

  const undoBtn = document.createElement("button");
  undoBtn.classList.add("btn-undo", !task.isDone ? "none" : "t");
  undoBtn.innerText = "Undo";

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("btn-delete");
  deleteBtn.innerText = "Delete";

  doneBtn.addEventListener("click", (e) => {
    li.classList.add("done");
    task.isDone = true;
    doneBtn.classList.add("none");
    undoBtn.classList.remove("none");
  });
  undoBtn.addEventListener("click", (e) => {
    task.isDone = false;
    li.classList.remove("done");
    undoBtn.classList.add("none");
    doneBtn.classList.remove("none");
  });
  deleteBtn.addEventListener("click", (e) => {
    tasks = tasks.filter((pr) => pr.id !== task.id);
    updateStorge();
    li.remove();
  });
  taskbtnDiv.append(doneBtn, undoBtn, deleteBtn);
  li.append(p, taskbtnDiv);
  tasksList.append(li);
}

addBtn.addEventListener("click", () => {
  if (text.length != 0) {
    const id = Math.random() * 100;
    const task = { id, text, isDone: false };
    tasks.push(task);
    makeTask(task);
    updateStorge();
    text = "";
    input.value = "";
  }
});

if (window) {
  tasks.forEach((task) => {
    makeTask(task);
  });
}
