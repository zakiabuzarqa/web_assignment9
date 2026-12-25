/* 
    Student Name: Zaki Atef Abu Zarqa
    University ID: 1320233109
    Course: Web Development 1 - Week 9: DOM & Events (Interactive To-Do List)
*/

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCounter = document.getElementById('taskCounter');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');

function updateCounter() {
    const totalTasks = taskList.querySelectorAll('li').length;
    const completedTasks = taskList.querySelectorAll('li.completed').length;
    taskCounter.textContent = `المهام: ${completedTasks} من أصل ${totalTasks} مكتملة`;
}
function addTask() {
    const text = taskInput.value.trim();
    if (text === '') return;
    const li = document.createElement('li');
    li.innerHTML = `
        <div class="task-content">
            <input type="checkbox" class="task-checkbox">
            <span>${text}</span>
        </div>
        <button class="btn-delete">حذف</button>
    `;

    taskList.appendChild(li);
    taskInput.value = '';
    taskInput.focus();
    updateCounter();
}
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

taskList.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-delete')) {
        e.target.closest('li').remove();
        updateCounter();
    }

   
    if (e.target.classList.contains('task-checkbox')) {
        const li = e.target.closest('li');
        li.classList.toggle('completed', e.target.checked);
        updateCounter();
    }
});

clearCompletedBtn.addEventListener('click', () => {
    const completedItems = taskList.querySelectorAll('li.completed');
    completedItems.forEach(item => item.remove());
    updateCounter();
});

updateCounter();