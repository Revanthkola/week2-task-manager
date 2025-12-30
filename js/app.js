class TaskManager {
    constructor() {
        this.tasks = loadTasks();
        this.filter = "all";
        this.init();
    }

    init() {
        document.getElementById("taskForm").onsubmit = e => {
            e.preventDefault();
            this.addTask(taskInput.value);
            taskInput.value = "";
        };

        document.querySelectorAll(".filters button").forEach(btn => {
            btn.onclick = () => {
                this.filter = btn.dataset.filter;
                this.render();
            };
        });

        document.getElementById("themeToggle").onclick = () =>
            document.body.classList.toggle("dark");

        this.render();
    }

    addTask(text) {
        if (!text.trim()) return;
        this.tasks.push({ id: generateId(), text, completed: false });
        this.update();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.update();
    }

    toggleTask(id) {
        this.tasks = this.tasks.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
        this.update();
    }

    getFilteredTasks() {
        if (this.filter === "active") return this.tasks.filter(t => !t.completed);
        if (this.filter === "completed") return this.tasks.filter(t => t.completed);
        return this.tasks;
    }

    update() {
        saveTasks(this.tasks);
        this.render();
    }

    render() {
        renderTasks(this.getFilteredTasks(), this);
        totalTasks.textContent = this.tasks.length;
        completedTasks.textContent = this.tasks.filter(t => t.completed).length;
        activeTasks.textContent = this.tasks.length - completedTasks.textContent;
    }
}

const taskManager = new TaskManager();
