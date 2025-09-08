const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

addTaskButton.addEventListener('click', () => {
    const taskText = taskInput.value.trim();

    if (taskText !== '') {
        const li = document.createElement('li');
        li.textContent = taskText;

        // Створюємо кнопку видалення
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Видалити';
        deleteButton.classList.add('delete-btn'); // Додаємо клас для стилізації

        // Додаємо обробник події для кнопки видалення
        deleteButton.addEventListener('click', () => {
            li.remove(); // Видаляємо елемент списку, до якого належить кнопка
        });

        // Додаємо кнопку до елемента списку
        li.appendChild(deleteButton);
        taskList.appendChild(li);
        taskInput.value = '';
    }
});
taskList.addEventListener('click', (event) => {
    if (event.target.tagName === 'LI') {
        event.target.classList.toggle('completed');
    }
});