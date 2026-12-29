
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const subjectInput = document.getElementById("subject-input");
const dateInput = document.getElementById("date-input");
const taskList = document.getElementById("task-list");
const progressText = document.getElementById("progress-text");

// Load previously saved tasks
let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const task = {
        id: Date.now(),
        name: taskInput.value.trim(),
        subject: subjectInput.value.trim(),
        date: dateInput.value,
        completed: false
    };

    if (!task.name || !task.subject || !task.date) {
        alert("Please fill in all fields.");
        return;
    }

    tasks.push(task);

    saveTasks();
    displayTasks();
    taskForm.reset();
});

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task) {
        const listItem = document.createElement("li");

        const details = document.createElement("span");
        details.textContent =
            task.name + " - " + task.subject + " - " + task.date;

        if (task.completed) {
            details.style.textDecoration = "line-through";
        }

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";

        completeButton.addEventListener("click", function() {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();
        });

        listItem.appendChild(details);
        listItem.appendChild(completeButton);
        listItem.appendChild(deleteButton);

        taskList.appendChild(listItem);
    });

    updateProgress();
}

function updateProgress() {
    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    progressText.textContent =
        completed + " of " + tasks.length + " tasks completed";
}

// Display saved tasks when the website opens
displayTasks();
