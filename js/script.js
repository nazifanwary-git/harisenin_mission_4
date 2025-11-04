//1. build time

const timeContainer = document.getElementById("time-container");
const dateEl = document.createElement("span");
const clockEl = document.createElement("span");

timeContainer.appendChild(dateEl);
timeContainer.appendChild(clockEl)

const monthObj = {
    0: "January",
    1: "February",
    2: "March",
    3: "April",
    4: "May",
    5: "June",
    6: "July",
    7: "August",
    8: "September",
    9: "October",
    10: "November",
    11: "December"
}

const dayObj = {
    0: "Sunday",
    1: "Monday",
    2: "Tuesday",
    3: "Wednesday",
    4: "Thursday",
    5: "Friday",
    6: "Saturday"
}

function updateTime() {
    const date = new Date();

    const year = date.getFullYear();
    const month = date.getMonth();
    const dayNum = date.getDate();
    const day = date.getDay();

    const hour = String(date.getHours());
    const minute = String(date.getMinutes());
    const second = String(date.getSeconds());

    if (minute < 10) {
        minute = "0" + minute
    }

    if (second < 10) {
        second = "0" + second
    }

    dateEl.innerHTML = `${dayObj[day]}, ${dayNum} ${monthObj[month]} ${year}`;
    clockEl.innerHTML = `${hour}:${minute}:${second}`;
}

updateTime();
setInterval(updateTime, 1000);

//2. creating todos
const inputField = document.getElementById("input-field");
const selectPriority = document.getElementById("priority");
const createBtn = document.getElementById("create-btn");
const toDoList = document.getElementById("todo-list");
const emptyText = document.querySelector(".empty-text");

//2. creating todos w/ button
createBtn.addEventListener("click", () => {
    const taskText = inputField.value.trim();
    const priority = selectPriority.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const taskContainer = document.createElement("div")
    taskContainer.classList.add("task-list");

    const taskCheck = document.createElement("input");
    taskCheck.setAttribute("type", "checkbox");

    const taskLabel = document.createElement("span");
    taskLabel.textContent = taskText;

    const priorityLabel = document.createElement("span");
    priorityLabel.classList.add("priority");
    priorityLabel.textContent = `Priority: ${priority}`

    const removeBtn = document.createElement("button");
    removeBtn.classList = "remove-btn"
    removeBtn.textContent = "Remove";

    removeBtn.addEventListener("click", () => {
        toDoList.removeChild(taskContainer);

        isListEmpty();
    });

    taskCheck.addEventListener("change", () => {
        if (taskCheck.checked) {
            taskLabel.classList.add("checked")
        } else {
            taskLabel.classList.remove("checked")
        }
    })

    taskContainer.appendChild(taskCheck);
    taskContainer.appendChild(taskLabel);
    taskContainer.appendChild(priorityLabel);
    taskContainer.appendChild(removeBtn);

    toDoList.appendChild(taskContainer);

    isListEmpty();

    inputField.value = "";
    selectPriority.value = "Low"

})

const completedBtn = document.getElementById("completed-btn");
const completedDialog = document.getElementById("completed-dialog");
const completedList = document.getElementById("completed-list");

completedBtn.addEventListener("click", () => {
    completedList.innerHTML = "";
    const tasks = document.querySelectorAll(".task-list");

    tasks.forEach((task) => {
        const checkbox = task.querySelector("input[type='checkbox']");
        if (checkbox.checked) {
            const checkedTask = task.cloneNode(true);

            checkedTask.querySelector("input[type='checkbox']").disabled = true;
            completedList.appendChild(checkedTask)
        }
    });
    if (completedList.children.length === 0) {
        completedList.innerHTML = "<span>No completed tasks on sight!<span>"
    }

    completedDialog.showModal();
})

const closeDialogBtn = document.getElementById("close-dialog-btn");

closeDialogBtn.addEventListener("click", () => {
    completedDialog.close();
})

const removeAllBtn = document.getElementById("remove-all-btn");
removeAllBtn.addEventListener("click", () => {
    const tasks = document.querySelectorAll(".task-list");

    if (tasks.length === 0) {
        alert("No task to remove!");
        return;
    }

    tasks.forEach((task) => {
        task.remove()
    });

    isListEmpty();

})

function isListEmpty() {
    const tasks = document.querySelectorAll(".task-list");

    if (tasks.length === 0) {
        emptyText.classList.remove("hidden");
    } else {
        emptyText.classList.add("hidden");
    }
}

