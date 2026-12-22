
"use strict";

const STORAGE_KEY = "taskflowTasks";

const sampleTasks = [
    {
        id: 1,
        title: "Complete JavaScript Project",
        description: "Finish the final web development project.",
        priority: "High",
        deadline: "2026-12-28",
        status: "In Progress",
        createdAt: "2026-12-20T09:00:00"
    },
    {
        id: 2,
        title: "Study HTML and CSS",
        description: "Review HTML and CSS course exercises.",
        priority: "Medium",
        deadline: "2026-12-25",
        status: "Pending",
        createdAt: "2026-12-19T10:00:00"
    },
    {
        id: 3,
        title: "Prepare Presentation",
        description: "Prepare the final project demonstration.",
        priority: "High",
        deadline: "2026-12-30",
        status: "Completed",
        createdAt: "2026-12-18T11:00:00"
    },
    {
        id: 4,
        title: "Practice JavaScript",
        description: "Practice arrays, objects and functions.",
        priority: "Low",
        deadline: "2026-12-27",
        status: "Pending",
        createdAt: "2026-12-21T12:00:00"
    },
    {
        id: 5,
        title: "Create GitHub Repository",
        description: "Upload the project files to GitHub.",
        priority: "Medium",
        deadline: "2026-12-29",
        status: "In Progress",
        createdAt: "2026-12-22T08:00:00"
    }
];

function loadTasks() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved !== null) {
            const parsed = JSON.parse(saved);

            if (Array.isArray(parsed)) {
                return parsed;
            }
        }
    } catch (error) {
        console.error("Loading error:", error);
    }

    return sampleTasks.map(task => ({ ...task }));
}

let tasks = loadTasks();

let nextTaskId = tasks.reduce(
    (max, task) => Math.max(max, Number(task.id) || 0),
    0
) + 1;

function saveTasks() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        return true;
    } catch (error) {
        console.error("Saving error:", error);
        return false;
    }
}

console.log("Task data loaded:", tasks.length);
console.log("DATA FILE WORKING");
console.log("Number of tasks:", tasks.length);