
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// GET TASKS FROM LOCAL STORAGE
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// SAVE TASKS TO LOCAL STORAGE
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// DISPLAY TASKS
function displayTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    const li = document.createElement("li");

    // Task text
    const span = document.createElement("span");
    span.textContent = task;

    // EDIT BUTTON
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";

    editBtn.addEventListener("click", function () {
      const newTask = prompt("Enter updated task:", task);

      if (newTask === null || newTask.trim() === "") {
        return;
      }

      const updatedTask = newTask.trim();

      // Check duplicate while editing
      const duplicate = tasks.some(function (item, i) {
        return i !== index && item.toLowerCase() === updatedTask.toLowerCase();
      });

      if (duplicate) {
        alert("This task already exists!");
        return;
      }

      tasks[index] = updatedTask;

      saveTasks();
      displayTasks();
    });

    // DELETE BUTTON
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";

    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);

      saveTasks();
      displayTasks();
    });

    // BUTTON GROUP
    const buttonGroup = document.createElement("div");
    buttonGroup.className = "button-group";

    buttonGroup.appendChild(editBtn);
    buttonGroup.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(buttonGroup);

    taskList.appendChild(li);
  });
}

// ADD TASK
addBtn.addEventListener("click", function () {
  const task = taskInput.value.trim();

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  // CHECK DUPLICATE TASK
  const duplicate = tasks.some(function (item) {
    return item.toLowerCase() === task.toLowerCase();
  });

  if (duplicate) {
    alert("This task already exists!");
    taskInput.value = "";
    return;
  }

  tasks.push(task);

  saveTasks();
  displayTasks();

  taskInput.value = "";
});

// SHOW SAVED TASKS WHEN PAGE LOADS
displayTasks();
