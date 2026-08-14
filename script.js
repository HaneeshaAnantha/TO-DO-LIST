// ======================================
// TO-DO LIST
// ======================================


// Get current logged-in user

function getCurrentUser() {

    return JSON.parse(
        localStorage.getItem("currentUser")
    );

}


// ======================================
// Get tasks for current user
// ======================================

function getTasks() {

    const currentUser =
        getCurrentUser();


    if (!currentUser) {

        return [];

    }


    const key =
        "tasks_" + currentUser.email;


    const tasks =
        localStorage.getItem(key);


    return tasks
        ? JSON.parse(tasks)
        : [];

}


// ======================================
// Save tasks
// ======================================

function saveTasks(tasks) {

    const currentUser =
        getCurrentUser();


    if (!currentUser) {

        return;

    }


    const key =
        "tasks_" + currentUser.email;


    localStorage.setItem(
        key,
        JSON.stringify(tasks)
    );

}


// ======================================
// Add Task
// ======================================

function addTask() {

    const taskInput =
        document.getElementById(
            "taskInput"
        );


    const taskText =
        taskInput.value.trim();


    if (taskText === "") {

        alert("Please enter a task!");

        return;

    }


    const tasks =
        getTasks();


    const task = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    tasks.push(task);


    saveTasks(tasks);


    taskInput.value = "";


    displayTasks();

}


// ======================================
// Display Tasks
// ======================================

function displayTasks() {

    const taskList =
        document.getElementById(
            "taskList"
        );


    const tasks =
        getTasks();


    taskList.innerHTML = "";


    // No tasks

    if (tasks.length === 0) {

        taskList.innerHTML =
            '<li class="empty">No tasks yet. Add a task!</li>';

        updateTaskCount();

        return;

    }


    // Display tasks

    tasks.forEach(function(task) {

        const li =
            document.createElement("li");


        li.className = "task";


        if (task.completed) {

            li.classList.add(
                "completed"
            );

        }


        li.innerHTML = `

            <div class="task-left">

                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${task.id})"
                >

                <span class="task-text">
                    ${escapeHTML(task.text)}
                </span>

            </div>

            <button
                class="delete-btn"
                onclick="deleteTask(${task.id})"
            >
                Delete
            </button>

        `;


        taskList.appendChild(li);

    });


    updateTaskCount();

}


// ======================================
// Complete / Uncomplete Task
// ======================================

function toggleTask(id) {

    const tasks =
        getTasks();


    tasks.forEach(function(task) {

        if (task.id === id) {

            task.completed =
                !task.completed;

        }

    });


    saveTasks(tasks);


    displayTasks();

}


// ======================================
// Delete Task
// ======================================

function deleteTask(id) {

    let tasks =
        getTasks();


    tasks =
        tasks.filter(
            function(task) {

                return task.id !== id;

            }
        );


    saveTasks(tasks);


    displayTasks();

}


// ======================================
// Clear Completed Tasks
// ======================================

function clearCompleted() {

    let tasks =
        getTasks();


    tasks =
        tasks.filter(
            function(task) {

                return !task.completed;

            }
        );


    saveTasks(tasks);


    displayTasks();

}


// ======================================
// Task Counter
// ======================================

function updateTaskCount() {

    const taskCount =
        document.getElementById(
            "taskCount"
        );


    const tasks =
        getTasks();


    const remaining =
        tasks.filter(
            function(task) {

                return !task.completed;

            }
        ).length;


    if (remaining === 1) {

        taskCount.textContent =
            "1 task remaining";

    } else {

        taskCount.textContent =
            remaining +
            " tasks remaining";

    }

}


// ======================================
// Prevent HTML injection
// ======================================

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent = text;


    return div.innerHTML;

}


// ======================================
// Press Enter to add task
// ======================================

const taskInput =
    document.getElementById(
        "taskInput"
    );


if (taskInput) {

    taskInput.addEventListener(
        "keypress",
        function(event) {

            if (event.key === "Enter") {

                addTask();

            }

        }
    );

}


// ======================================
// Load Tasks
// ======================================

if (
    document.getElementById(
        "taskList"
    )
) {

    displayTasks();

}