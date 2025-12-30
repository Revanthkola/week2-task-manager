function renderTasks(tasks, manager) {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''}>
            <span>${task.text}</span>
            <button>X</button>
        `;

        li.querySelector("input").onclick = () => manager.toggleTask(task.id);
        li.querySelector("button").onclick = () => manager.deleteTask(task.id);

        list.appendChild(li);
    });
}
