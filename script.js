const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// Функція для створення елемента списку з кнопкою видалення
function createTaskElement(taskText) {
    const li = document.createElement('li');
    li.textContent = taskText;

    // Створюємо кнопку видалення
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Видалити';
    deleteButton.classList.add('delete-btn');

    // Додаємо обробник події для кнопки видалення
    deleteButton.addEventListener('click', () => {
        li.remove();
        saveTasks();
    });

    li.appendChild(deleteButton);
    return li;
}

// Функція для збереження завдань
function saveTasks() {
    const tasks = [];
    taskList.querySelectorAll('li').forEach(item => {
        // Зберігаємо тільки текст завдання
        tasks.push({
            text: item.firstChild.textContent,
            completed: item.classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Функція для завантаження завдань
function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (savedTasks) {
        savedTasks.forEach(task => {
            const li = createTaskElement(task.text);
            if (task.completed) {
                li.classList.add('completed');
            }
            taskList.appendChild(li);
        });
    }
}

// Обробник додавання
addTaskButton.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        const li = createTaskElement(taskText);
        taskList.appendChild(li);
        taskInput.value = '';
        saveTasks();
    }
});

// Обробник перемикання статусу
taskList.addEventListener('click', (event) => {
    if (event.target.tagName === 'LI') {
        event.target.classList.toggle('completed');
        saveTasks();
    }
});

// Завантажуємо завдання при запуску
loadTasks();