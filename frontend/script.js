
const API_URL = "http://localhost:8080/api/tasks";

const form = document.getElementById("taskForm");

const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const dueDateInput = document.getElementById("dueDate");
const statusInput = document.getElementById("status");

const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("search");

const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");
const formHeading = document.getElementById("formHeading");

let tasks = [];
let editingId = null;
let currentFilter = "All";

// Fetch tasks from PostgreSQL through Spring Boot
async function loadTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load tasks");
        }

        tasks = await response.json();

        displayTasks();

    } catch (error) {
        console.error("Error loading tasks:", error);
        alert("Unable to load tasks. Check whether the backend is running.");
    }
}

// Update statistics
function updateStatistics() {
    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => task.status === "Pending").length;

    document.getElementById("progressTasks").textContent =
        tasks.filter(task => task.status === "In Progress").length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.status === "Completed").length;
}

// Display tasks
function displayTasks() {
    taskList.replaceChildren();

    const searchText = searchInput.value.toLowerCase();

    const filteredTasks = tasks.filter(task => {
        const matchesSearch =
            task.title.toLowerCase().includes(searchText);

        const matchesStatus =
            currentFilter === "All" ||
            task.status === currentFilter;

        return matchesSearch && matchesStatus;
    });

    if (filteredTasks.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No tasks found!";
        taskList.appendChild(message);
    }

    filteredTasks.forEach(task => {
        const card = document.createElement("div");
        card.className = "task-card";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent =
            task.description || "No description provided";

        const date = document.createElement("small");
        date.textContent = "Due date: " + (task.dueDate || "Not specified");

        const status = document.createElement("span");
        status.className = "status " + task.status.replace(" ", "-");
        status.textContent = task.status;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", () => {
            editTask(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        actions.append(editButton, deleteButton);

        card.append(title, description, date, status, actions);

        taskList.appendChild(card);
    });

    updateStatistics();
}

// Add or update task
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();
    const dueDate = dueDateInput.value;
    const status = statusInput.value;

    if (!title || !dueDate) {
        alert("Please enter task title and due date.");
        return;
    }

    const taskData = {
        title,
        description,
        dueDate,
        status
    };

    try {
        const url = editingId !== null
            ? `${API_URL}/${editingId}`
            : API_URL;

        const method = editingId !== null ? "PUT" : "POST";

        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(taskData)
        });

        if (!response.ok) {
            throw new Error("Unable to save task");
        }

        alert(
            editingId !== null
                ? "Task updated successfully!"
                : "Task added successfully!"
        );

        resetForm();

        await loadTasks();

    } catch (error) {
        console.error("Error saving task:", error);
        alert("Unable to save task. Please check the backend.");
    }
});

// Edit task
function editTask(id) {
    const task = tasks.find(task => task.id === id);

    if (!task) return;

    titleInput.value = task.title;
    descriptionInput.value = task.description || "";
    dueDateInput.value = task.dueDate || "";
    statusInput.value = task.status;

    editingId = id;

    submitButton.textContent = "Update Task";
    formHeading.textContent = "Edit Task";
    cancelButton.hidden = false;

    document.getElementById("create").scrollIntoView({
        behavior: "smooth"
    });
}

// Delete task
async function deleteTask(id) {
    const confirmation = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmation) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete task");
        }

        if (editingId === id) {
            resetForm();
        }

        alert("Task deleted successfully!");

        await loadTasks();

    } catch (error) {
        console.error("Error deleting task:", error);
        alert("Unable to delete task.");
    }
}

// Reset form
function resetForm() {
    form.reset();

    editingId = null;

    submitButton.textContent = "+ Add Task";
    formHeading.textContent = "Create New Task";
    cancelButton.hidden = true;
}

// Cancel editing
cancelButton.addEventListener("click", resetForm);

// Search tasks
searchInput.addEventListener("input", displayTasks);

// Filter tasks
document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".filter.active")
            ?.classList.remove("active");

        button.classList.add("active");

        currentFilter = button.dataset.status;

        displayTasks();
    });

});

// Load tasks when dashboard opens
loadTasks();
