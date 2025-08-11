const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

let todos = [];

// Render the todo list
function renderTodos() {
    list.innerHTML = '';
