const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    addTodoItem(input.value);
    input.value = '';
});

function addTodoItem(task) {
    const li = document.createElement('li');
    li.textContent = task;

    li.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    const delBtn = document.createElement('button');
    delBtn.textContent = 'X';
    delBtn.classList.add('delete-btn');
    delBtn.addEventListener('click', () => {
        list.removeChild(li);
    });

    li.appendChild(delBtn);
    list.appendChild(li);
}