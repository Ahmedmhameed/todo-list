const toDoListKey = "myTasksList";
let btnsNames = ["done", "undo", "delete"];
let idCounter = Number(localStorage.getItem("idCounter")) || 0;
let tasks = JSON.parse(localStorage.getItem(toDoListKey)) || [];

const input = document.getElementById("task-input");
const addBtn = document.getElementById("task-add-btn");
const tasksList = document.getElementById("tasks-list");
const emptyMessage = document.getElementById("empty-message");

function updateStorage() {
  localStorage.setItem("idCounter", idCounter);
  localStorage.setItem(toDoListKey, JSON.stringify(tasks));
  emptyMessage.style.display = tasks.length === 0 ? "block" : "none";
}

function createTaskElement(task) {
  const li = document.createElement("li");

  if (task.isDone) li.classList.add("done");

  const p = document.createElement("p");
  p.textContent = task.text;

  const taskbtnDiv = document.createElement("div");
  taskbtnDiv.classList.add("task-btn");
  let btns = [];

  btnsNames.forEach((btnName) => {
    const btn = document.createElement("button");
    btn.classList.add(`btn-${btnName}`);
    if (
      (btnName == "done" && task.isDone) ||
      (btnName == "undo" && !task.isDone)
    ) {
      btn.classList.add("none");
    }
    btn.innerText = btnName.charAt(0).toUpperCase() + btnName.slice(1);

    btn.name = btnName;
    btn.dataset.id = task.id;
    btns.push(btn);
    taskbtnDiv.append(btn);
  });

  btns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (btn.name === "done") {
        li.classList.add("done");

        task.isDone = true;
        btn.classList.add("none");
        btns[1].classList.remove("none");
      } else if (btn.name === "undo") {
        li.classList.remove("done");

        task.isDone = false;
        btn.classList.add("none");
        btns[0].classList.remove("none");
      } else {
        tasks = tasks.filter((pr) => pr.id !== Number(e.target.dataset.id));
        li.remove();
      }
      updateStorage();
    });
  });

  li.append(p, taskbtnDiv);
  tasksList.prepend(li);
}
input.addEventListener("keyup", (e) => {
  if (e.key === "Enter") addBtn.click();
});

addBtn.addEventListener("click", () => {
  let cleanText = input.value.trim();

  if (!cleanText) {
    return;
  }
  const task = { id: idCounter++, text: cleanText, isDone: false };
  tasks.push(task);
  createTaskElement(task);
  updateStorage();
  input.value = "";
});

tasks.forEach((task) => {
  createTaskElement(task);
});
