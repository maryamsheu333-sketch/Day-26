const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const columns = document.querySelectorAll('.column');

// 1. Add Task Logic
addBtn.addEventListener('click', () => {
    const value = taskInput.value.trim();
    if (!value) return;

    const task = createTaskElement(value);
    document.getElementById('todo').appendChild(task);
    taskInput.value = '';
});

// 2. Create Task Element
function createTaskElement(text) {
    const task = document.createElement('div');
    task.classList.add('bg-white', 'p-4', 'rounded-lg', 'shadow-sm', 'cursor-grab', 'border', 'border-slate-300', 'hover:shadow-md', 'transition-shadow');
    task.draggable = true; // Crucial for drag and drop
    task.innerText = text;

    // Drag Events for the Item
    task.addEventListener('dragstart', () => {
        task.classList.add('dragging');
    });

    task.addEventListener('dragend', () => {
        task.classList.remove('dragging');
    });

    return task;
}

// 3. Column Drop Logic
columns.forEach(column => {
    column.addEventListener('dragover', (e) => {
        e.preventDefault(); // Required to allow a drop
        column.classList.add('drag-over');
        
        // Find where to insert the task (auto-sorting)
        const draggingTask = document.querySelector('.dragging');
        const afterElement = getDragAfterElement(column, e.clientY);
        
        if (afterElement == null) {
            column.appendChild(draggingTask);
        } else {
            column.insertBefore(draggingTask, afterElement);
        }
    });

    column.addEventListener('dragleave', () => {
        column.classList.remove('drag-over');
    });

    column.addEventListener('drop', () => {
        column.classList.remove('drag-over');
    });
});

// 4. Helper for "Vertical Reordering"
function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('[draggable="true"]:not(.dragging)')];

    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}