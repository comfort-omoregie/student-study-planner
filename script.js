
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const subjectInput = document.getElementById("subject-input");
const dateInput = document.getElementById("date-input");
const taskList = document.getElementById("task-list");
const progressText = document.getElementById("progress-text");

let tasks = [];

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskName = taskInput.value.trim();
    const subject = subjectInput.value.trim();
    const date = dateInput.value;

    if (!taskName || !subject || !date) {
        alert("Please fill in all fields.");
        return;
    }

    const task = {
        id: Date.now(),
        name: taskName,
        subject: subject,
        date: date,
        completed: false
    };

    tasks.push(task);

    displayTasks();

    taskForm.reset();
});

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task) {
        const listItem = document.createElement("li");

        const taskDetails = document.createElement("span");
        taskDetails.textContent =
            task.name + " - " + task.subject + " - " + task.date;

        if (task.completed) {
            taskDetails.style.textDecoration = "line-through";
        }

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";

        completeButton.addEventListener("click", function() {
            task.completed = !task.completed;
            displayTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            displayTasks();
        });

        listItem.appendChild(taskDetails);
        listItem.appendChild(completeButton);
        listItem.appendChild(deleteButton);

        taskList.appendChild(listItem);
    });

    updateProgress();
}

function updateProgress() {
    const completedTasks = tasks.filter(function(task) {
        return task.completed;
    }).length;

    progressText.textContent =
        completedTasks + " of " + tasks.length + " tasks completed";
}
