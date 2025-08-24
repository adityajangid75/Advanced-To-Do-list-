const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const searchTask = document.getElementById("searchTask");
const filterTasks = document.getElementById("filterTasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  taskList.innerHTML = "";
  let search = searchTask.value.toLowerCase();
  let filter = filterTasks.value;
  
  tasks.forEach(task => {
    if (task.text.toLowerCase().includes(search)) {
      if (filter === "completed" && !task.completed) return;
      if (filter === "pending" && task.completed) return;
      
      let li = document.createElement("li");
      if (task.completed) li.classList.add("completed");
      
      let checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.onchange = () => toggleTask(task.text);
      
      let span = document.createElement("span");
      span.innerText = task.text;
      
      let date = document.createElement("small");
      date.innerText = "📅 " + task.date;
      
      let actions = document.createElement("div");
      actions.className = "actions";
      
      // Edit Button
      let editBtn = document.createElement("button");
      editBtn.innerText = "Edit";
      editBtn.className = "edit-btn";
      editBtn.onclick = () => editTask(task.text);
      actions.appendChild(editBtn);
      
      // Delete Button
      let deleteBtn = document.createElement("button");
      deleteBtn.innerText = "Delete";
      deleteBtn.className = "delete-btn";
      deleteBtn.onclick = () => deleteTask(task.text);
      actions.appendChild(deleteBtn);
      
      let leftSide = document.createElement("div");
      leftSide.style.display = "flex";
      leftSide.style.alignItems = "center";
      leftSide.appendChild(checkbox);
      leftSide.appendChild(span);
      
      let wrapper = document.createElement("div");
      wrapper.appendChild(leftSide);
      wrapper.appendChild(date);
      
      li.appendChild(wrapper);
      li.appendChild(actions);
      
      taskList.appendChild(li);
    }
  });
  
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  if (taskInput.value.trim() === "") return alert("Please enter a task");
  
  let newTask = {
    text: taskInput.value.trim(),
    completed: false,
    date: new Date().toLocaleString()
  };
  
  tasks.push(newTask);
  taskInput.value = "";
  renderTasks();
}

function toggleTask(taskText) {
  tasks = tasks.map(t => t.text === taskText ? { ...t, completed: !t.completed } : t);
  renderTasks();
}

function editTask(taskText) {
  let newText = prompt("Edit task:", taskText);
  if (newText) {
    tasks = tasks.map(t => t.text === taskText ? { ...t, text: newText } : t);
    renderTasks();
  }
}

function deleteTask(taskText) {
  tasks = tasks.filter(t => t.text !== taskText);
  renderTasks();
}

function clearAll() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    renderTasks();
  }
}

searchTask.addEventListener("input", renderTasks);
filterTasks.addEventListener("change", renderTasks);

renderTasks();