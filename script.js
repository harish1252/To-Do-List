let todo = JSON.parse(localStorage.getItem("todo")) || [];

const todoInput = document.getElementById("todoInput");

const todolist = document.getElementById("todoList");

const todoCount = document.getElementById("todoCount");

const addButton = document.querySelector(".add-button");

const deleteButton = document.getElementById("deleteButton");

document.addEventListener("DOMContentLoaded", function() {
    addButton.addEventListener("click", addTask);
    todoInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            event.preventDefault(); // Prevent form submission
            addTask();
        }
    });
    deleteButton.addEventListener("click", deleteAllTasks);
    displayTasks();

});

function addTask() {
    const newTask = todoInput.value.trim();
    if (newTask !== "") {
        todo.push({
            text: newTask,
            disabled: false,
        });
        SaveToLocalStorage();
        todoInput.value = "";
        displayTasks();
    }
}

function SaveToLocalStorage() {
    localStorage.setItem("todo", JSON.stringify(todo));
}

function displayTasks() {
    console.log("test");
}

function deleteAllTasks() {
    console.log("test");
}


function displayTasks() {
    todolist.innerHTML = "";
    todo.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "todo-container";

        // Checkbox first
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "todo-checkbox";
        checkbox.id = `input-${index}`;
        checkbox.checked = task.disabled;
        checkbox.addEventListener("change", () => {
            task.disabled = checkbox.checked;
            SaveToLocalStorage();
            displayTasks();
        });

        // Then the text
        const span = document.createElement("span");
        span.id = `todo-${index}`;
        span.className = task.disabled ? "disabled" : "";
        span.textContent = task.text;

        // Append checkbox first, then text
        li.appendChild(checkbox);
        li.appendChild(span);
        todolist.appendChild(li);
    });

    // Update the counter if you have one
    const counter = document.querySelector(".counter-container span");
    if (counter) {
        counter.textContent = todo.length;
    }
}

// delete tasks 

function deleteAllTasks(){
    todo = [];
    SaveToLocalStorage();
    displayTasks();
}


function editTask(index) {
    const span = document.getElementById(`todo-${index}`);
    const existingText = todo[index].text;
    const inputElement = document.createElement("input");
    inputElement.value = existingText;
    span.replaceWith(inputElement);
    inputElement.focus();

    inputElement.addEventListener("blur", function () {
        const updatedText = inputElement.value.trim().toUpperCase();
        if (updatedText) {
            todo[index].text = updatedText;
            SaveToLocalStorage();
        }
        displayTasks();
    });
}



    
