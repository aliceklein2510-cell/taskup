const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");

const filterAll = document.getElementById("filterAll");
const filterTodo = document.getElementById("filterTodo");
const filterCompleted = document.getElementById("filterCompleted");

let currentFilter = "all";

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
    const remainingTasks = tasks.filter(function (task) {
        return !task.completed;
    }).length;

    if (remainingTasks <= 1) {
        taskCounter.textContent = remainingTasks + " tâche restante";
    } else {
        taskCounter.textContent = remainingTasks + " tâches restantes";
    }
}

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function (task, index) {

if (currentFilter === "todo" && task.completed) {
    return;
}

if (currentFilter === "completed" && !task.completed) {
    return;
}

        const newTask = document.createElement("li");

        const taskName = document.createElement("span");
        taskName.textContent = task.text;

        if (task.completed) {
            taskName.classList.add("completed");
        }

        const buttons = document.createElement("div");

        const completeButton = document.createElement("button");
       
 if (task.completed) {
    completeButton.textContent = "Réouvrir";
} else {
    completeButton.textContent = "Terminé";
}

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";

        completeButton.addEventListener("click", function () {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        });

        deleteButton.addEventListener("click", function () {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        buttons.appendChild(completeButton);
        buttons.appendChild(deleteButton);

        newTask.appendChild(taskName);
        newTask.appendChild(buttons);

        taskList.appendChild(newTask);
    });

updateCounter();
}

addTaskButton.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
});

function updateActiveFilter() {
    filterAll.classList.remove("active");
    filterTodo.classList.remove("active");
    filterCompleted.classList.remove("active");

    if (currentFilter === "all") {
        filterAll.classList.add("active");
    }

    if (currentFilter === "todo") {
        filterTodo.classList.add("active");
    }

    if (currentFilter === "completed") {
        filterCompleted.classList.add("active");
    }
}

filterTodo.addEventListener("click", function () {
    currentFilter = "todo";
    displayTasks();
});

filterCompleted.addEventListener("click", function () {
    currentFilter = "completed";
    displayTasks();
});

filterAll.addEventListener("click", function () {
    currentFilter = "all";
    displayTasks();
});

taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTaskButton.click();
    }
});

updateActiveFilter();
displayTasks();

displayTasks();