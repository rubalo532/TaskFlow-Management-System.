console.log("APP FILE WORKING");
console.log("Tasks available:", tasks.length);
"use strict";

document.addEventListener("DOMContentLoaded", function () {

    console.log("TaskFlow app.js loaded!");

    // Initialize dashboard
    refreshDashboard();

    // Add task button
    document.getElementById("addTaskBtn")
        .addEventListener("click", openTaskForm);

    // Cancel button
    document.getElementById("cancelTaskBtn")
        .addEventListener("click", closeTaskForm);

    // Submit task form
    document.getElementById("taskForm")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            const taskData = {
                title: document.getElementById("taskTitle").value.trim(),
                description: document.getElementById("taskDescription").value.trim(),
                priority: document.getElementById("taskPriority").value,
                deadline: document.getElementById("taskDeadline").value,
                status: document.getElementById("taskStatus").value
            };

            const error = validateForm(taskData);

            if (error) {
                document.getElementById("formError").textContent = error;
                return;
            }

            const id = document.getElementById("taskId").value;

            const success = id
                ? updateTask(Number(id), taskData)
                : addTask(taskData);

            if (success) {
                closeTaskForm();
            }
        });

    // Search
    document.getElementById("searchInput")
        .addEventListener("input", applyFilters);

    // Filters
    document.getElementById("filterStatus")
        .addEventListener("change", applyFilters);

    document.getElementById("filterPriority")
        .addEventListener("change", applyFilters);

    // Sorting
    document.getElementById("sortTasks")
        .addEventListener("change", applyFilters);

    // Edit and delete buttons
    document.getElementById("taskList")
        .addEventListener("click", function (event) {

            const button = event.target.closest("button[data-action]");

            if (!button) return;

            const id = Number(button.dataset.id);

            if (button.dataset.action === "edit") {
                editTask(id);
            }

            if (button.dataset.action === "delete") {
                deleteTask(id);
            }
        });

    // Change task status
    document.getElementById("taskList")
        .addEventListener("change", function (event) {

            const select = event.target.closest(
                'select[data-action="status"]'
            );

            if (select) {
                changeTaskStatus(
                    Number(select.dataset.id),
                    select.value
                );
            }
        });

    console.log("TaskFlow initialized successfully!");

});
