export enum Priority {
    LOW = 1,
    MEDIUM = 2,
    HIGH = 3,
    CRITICAL = 4,
}

export class Task {
    constructor(
        public priority: Priority,
        public label: string
    ) {}
}

window.addEventListener("DOMContentLoaded", () => {
    const addTaskButton = document.getElementById("addTaskButton") as HTMLButtonElement;
    const taskList = document.getElementById("taskList") as HTMLElement;

    addTaskButton.addEventListener("click", () => {
        const taskInput = document.getElementById("taskInput") as HTMLInputElement;
        const prioritySelect = document.getElementById("priorityButton") as HTMLSelectElement;

        const taskLabel: string = taskInput.value.trim();
        const priorityValue: Priority = Number(prioritySelect.value) as Priority;

        if (!taskLabel) {
            alert("Digite uma tarefa");
            return;
        }

        const task = new Task(priorityValue, taskLabel);
        const taskItem = createTaskElement(task);

        insertTaskInOrder(taskList, taskItem, task);

        // Limpar o input
        taskInput.value = "";
    });
});

function createTaskElement(task: Task): HTMLElement {
    const container = document.createElement("div");
    container.classList.add("task-item");
    container.setAttribute("data-priority", task.priority.toString());

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("task-checkbox");

    const label = document.createElement("span");
    label.innerHTML = `<strong>${task.label}</strong><br>Prioridade: ${mapPriority(task.priority)}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => {
        container.remove();
    });

    container.appendChild(checkbox);
    container.appendChild(label);
    container.appendChild(deleteBtn);

    return container;
}

function insertTaskInOrder(taskList: HTMLElement, taskElement: HTMLElement, task: Task) {
    const existingTasks = taskList.querySelectorAll(".task-item");

    for (const existingTaskElement of existingTasks) {
        const existingPriorityStr = existingTaskElement.getAttribute("data-priority");
        const existingPriority = existingPriorityStr ? parseInt(existingPriorityStr) : Priority.LOW;

        if (task.priority > existingPriority) {
            taskList.insertBefore(taskElement, existingTaskElement);
            return;
        }
    }

    // Se não encontrou lugar melhor, adiciona no final
    taskList.appendChild(taskElement);
}

function extractPriorityValue(text: string): Priority {
    if (text.includes("Crítica")) return Priority.CRITICAL;
    if (text.includes("Alta")) return Priority.HIGH;
    if (text.includes("Média")) return Priority.MEDIUM;
    if (text.includes("Baixa")) return Priority.LOW;
    return Priority.LOW; // fallback
}

function mapPriority(value: Priority): string {
    switch (value) {
        case Priority.LOW: return "Baixa";
        case Priority.MEDIUM: return "Média";
        case Priority.HIGH: return "Alta";
        case Priority.CRITICAL: return "Crítica";
        default: return "Indefinido";
    }
}
