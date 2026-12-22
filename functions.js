
"use strict";

// =====================================
// TASKFLOW - MAIN APPLICATION FUNCTIONS
// =====================================


// 1. DISPLAY TASKS
function displayTasks(taskArray = tasks) {

    const taskList = document.getElementById("taskList");
    const emptyMessage = document.getElementById("emptyMessage");

    taskList.replaceChildren();

    if (taskArray.length === 0) {
        emptyMessage.hidden = false;
        return;
    }

    emptyMessage.hidden = true;

    taskArray.forEach(task => {

        const card = document.createElement("article");
        card.className = "task-card";

        const info = document.createElement("div");
        info.className = "task-info";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description;

        const meta = document.createElement("div");
        meta.className = "task-meta";

        const priority = document.createElement("span");
        priority.className =
            "tag priority-" + task.priority.toLowerCase();
        priority.textContent = task.priority + " Priority";

        const status = document.createElement("span");
        status.className =
            "tag status-" + task.status.toLowerCase().replaceAll(" ", "-");
        status.textContent = task.status;

        const deadline = document.createElement("span");
        deadline.className = "deadline-label";

        deadline.textContent = "Deadline: " + task.deadline;

        meta.append(priority, status, deadline);
        info.append(title, description, meta);

        // Task action area
        const actions = document.createElement("div");
        actions.className = "task-actions";

        // Status selection
        const statusSelect = document.createElement("select");

        statusSelect.className = "status-select";
        statusSelect.setAttribute("aria-label", "Change task status");

        ["Pending", "In Progress", "Completed"].forEach(value => {

            const option = document.createElement("option");

            option.value = value;
            option.textContent = value;

            statusSelect.appendChild(option);

        });

        statusSelect.value = task.status;
        statusSelect.dataset.action = "status";
        statusSelect.dataset.id = task.id;

        // Edit button
        const editButton = document.createElement("button");

        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.dataset.action = "edit";
        editButton.dataset.id = task.id;

        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = task.id;

        actions.append(statusSelect, editButton, deleteButton);

        card.append(info, actions);

        taskList.appendChild(card);

    });

}


// 2. ADD TASK
function addTask(taskData) {

    const newTask = {
        id: nextTaskId,
        title: taskData.title,
        description: taskData.description,
        priority: taskData.priority,
        deadline: taskData.deadline,
        status: taskData.status,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    if (!saveTasks()) {
        tasks.pop();
        showToast("Unable to save task. Please try again.");
        return false;
    }

    nextTaskId++;

    refreshDashboard();

    showToast("Task added successfully!");

    return true;
}


// 3. FIND AND EDIT TASK
function editTask(id) {

    const task = tasks.find(
        item => item.id === Number(id)
    );

    if (!task) {
        showToast("Task not found.");
        return;
    }

    document.getElementById("taskId").value = task.id;

    document.getElementById("taskTitle").value = task.title;

    document.getElementById("taskDescription").value =
        task.description;

    document.getElementById("taskPriority").value = task.priority;

    document.getElementById("taskDeadline").value = task.deadline;

    document.getElementById("taskStatus").value = task.status;

    document.getElementById("formTitle").textContent = "Edit Task";

    document.getElementById("saveTaskBtn").textContent = "Update Task";

    document.getElementById("formError").textContent = "";

    document.getElementById("formSection").hidden = false;

    document.getElementById("formSection").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// 4. UPDATE TASK
function updateTask(id, taskData) {

    const index = tasks.findIndex(
        task => task.id === Number(id)
    );

    if (index === -1) {
        showToast("Task not found.");
        return false;
    }

    const previousTask = { ...tasks[index] };

    tasks[index] = {
        ...tasks[index],
        title: taskData.title,
        description: taskData.description,
        priority: taskData.priority,
        deadline: taskData.deadline,
        status: taskData.status
    };

    if (!saveTasks()) {
        tasks[index] = previousTask;
        showToast("Unable to update task.");
        return false;
    }

    refreshDashboard();

    showToast("Task updated successfully!");

    return true;

}


// 5. DELETE TASK
function deleteTask(id) {

    const task = tasks.find(
        item => item.id === Number(id)
    );

    if (!task) {
        showToast("Task not found.");
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to delete " + task.title + "?"
    );

    if (!confirmed) return;

    const previousTasks = tasks;

    tasks = tasks.filter(
        item => item.id !== Number(id)
    );

    if (!saveTasks()) {
        tasks = previousTasks;
        showToast("Unable to delete task.");
        return;
    }

    refreshDashboard();

    showToast("Task deleted successfully!");

}


// 6. CHANGE TASK STATUS
function changeTaskStatus(id, newStatus) {

    const allowedStatuses = [
        "Pending",
        "In Progress",
        "Completed"
    ];

    if (!allowedStatuses.includes(newStatus)) {
        showToast("Invalid status.");
        return;
    }

    const task = tasks.find(
        item => item.id === Number(id)
    );

    if (!task) return;

    const previousStatus = task.status;

    task.status = newStatus;

    if (!saveTasks()) {
        task.status = previousStatus;
        showToast("Unable to update status.");
        return;
    }

    refreshDashboard();

    showToast("Task status updated!");

}


// 7. SEARCH TASKS
function searchTasks(searchText) {

    const query = searchText.trim().toLowerCase();

    return tasks.filter(task => {

        return (
            task.title.toLowerCase().includes(query) ||
            task.description.toLowerCase().includes(query)
        );

    });

}


// 8. FILTER AND SORT TASKS
function getFilteredTasks() {

    const searchText =
        document.getElementById("searchInput").value;

    const statusFilter =
        document.getElementById("filterStatus").value;

    const priorityFilter =
        document.getElementById("filterPriority").value;

    const sortOption =
        document.getElementById("sortTasks").value;

    let results = searchTasks(searchText);

    // Status filtering
    if (statusFilter !== "all") {

        results = results.filter(
            task => task.status === statusFilter
        );

    }

    // Priority filtering
    if (priorityFilter !== "all") {

        results = results.filter(
            task => task.priority === priorityFilter
        );

    }

    // Sorting
    const priorityOrder = {
        High: 3,
        Medium: 2,
        Low: 1
    };

    if (sortOption === "newest") {

        results.sort((a, b) => b.id - a.id);

    } else if (sortOption === "oldest") {

        results.sort((a, b) => a.id - b.id);

    } else if (sortOption === "deadline") {

        results.sort((a, b) =>
            a.deadline.localeCompare(b.deadline)
        );

    } else if (sortOption === "priority") {

        results.sort((a, b) =>
            priorityOrder[b.priority] - priorityOrder[a.priority]
        );

    } else if (sortOption === "alphabetical") {

        results.sort((a, b) =>
            a.title.localeCompare(b.title)
        );

    }

    return results;

}


// 9. APPLY FILTERS
function applyFilters() {

    const results = getFilteredTasks();

    displayTasks(results);

    document.getElementById("taskCount").textContent =
        results.length +
        (results.length === 1 ? " task" : " tasks");

}


// 10. CALCULATE STATISTICS
function calculateStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.status === "Completed"
    ).length;

    const inProgress = tasks.filter(
        task => task.status === "In Progress"
    ).length;

    const pending = tasks.filter(
        task => task.status === "Pending"
    ).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent =
        completed;

    document.getElementById("inProgressTasks").textContent =
        inProgress;

    document.getElementById("pendingTasks").textContent =
        pending;

    document.getElementById("progressPercent").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";

}


// 11. VALIDATE FORM
function validateForm(taskData) {

    if (!taskData.title.trim()) {
        return "Task title is required.";
    }

    if (!taskData.description.trim()) {
        return "Task description is required.";
    }

    if (!["High", "Medium", "Low"].includes(taskData.priority)) {
        return "Please select a valid priority.";
    }

    if (!taskData.deadline) {
        return "Please select a deadline.";
    }

    const date = new Date(
        taskData.deadline + "T00:00:00"
    );

    if (
        Number.isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== taskData.deadline
    ) {
        return "Please enter a valid deadline.";
    }

    if (
        !["Pending", "In Progress", "Completed"].includes(
            taskData.status
        )
    ) {
        return "Please select a valid status.";
    }

    return "";

}


// 12. REFRESH DASHBOARD
function refreshDashboard() {

    calculateStatistics();

    applyFilters();

}


// 13. RESET FORM
function resetTaskForm() {

    document.getElementById("taskForm").reset();

    document.getElementById("taskId").value = "";

    document.getElementById("formTitle").textContent =
        "Create New Task";

    document.getElementById("saveTaskBtn").textContent =
        "Save Task";

    document.getElementById("formError").textContent = "";

}


// 14. OPEN FORM
function openTaskForm() {

    resetTaskForm();

    document.getElementById("formSection").hidden = false;

    document.getElementById("formSection").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    document.getElementById("taskTitle").focus();

}


// 15. CLOSE FORM
function closeTaskForm() {

    resetTaskForm();

    document.getElementById("formSection").hidden = true;

}


// 16. SHOW NOTIFICATIONS
function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);

}
