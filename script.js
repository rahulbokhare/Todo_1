
const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

const totalTasks = document.querySelector("#totalTasks");
const completedTasks = document.querySelector("#completedTasks");
const pendingTasks = document.querySelector("#pendingTasks");
const clearAllBtn = document.querySelector("#clearAllBtn");

// Load tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks to LocalStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update task statistics
function updateStats() {

    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = tasks.length - completed;
}

// Display all tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function (task, index) {

        // Create list item
        const li = document.createElement("li");

        // Create task text
        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        // Complete task
        span.addEventListener("click", function () {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();
            displayTasks();

        });

        // Create Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", function () {

            const updatedTask = prompt(
                "Edit your task:",
                task.text
            );

            if (
                updatedTask !== null &&
                updatedTask.trim() !== ""
            ) {

                tasks[index].text = updatedTask.trim();

                saveTasks();
                displayTasks();

            }

        });

        // Create Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();

        });

        // Append elements
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    // Update statistics
    updateStats();

}

// Add new task
addBtn.addEventListener("click", function () {

    const taskValue = taskInput.value.trim();

    if (taskValue === "") {

        alert("Please enter a task!");
        return;

    }

    tasks.push({
        text: taskValue,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";

});

// Enter key functionality
taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addBtn.click();
    }

});

// Clear all tasks
clearAllBtn.addEventListener("click", function () {

    if (tasks.length === 0) {

        alert("No tasks to clear!");
        return;

    }

    const confirmDelete = confirm(
        "Are you sure you want to delete all tasks?"
    );

    if (confirmDelete) {

        tasks = [];

        saveTasks();
        displayTasks();

    }

});

// Load saved tasks when page opens
displayTasks();
