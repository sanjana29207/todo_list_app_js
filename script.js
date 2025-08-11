const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

let todos = [];

// Render the todo list
function renderTodos() {
    list.innerHTML = '';
	todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.textContent = todo.text;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => deleteTodo(index);

        const toggleBtn = document.createElement('button');
        toggleBtn.textContent = todo.done ? 'Undo' : 'Done';
        toggleBtn.onclick = () => toggleDone(index);

		if (todo.done) {
            li.style.textDecoration = 'line-through';
        }

		li.appendChild(toggleBtn);
                li.appendChild(deleteBtn);
                list.appendChild(li);
    });
}

                function addTodo(text) {
                todos.push({ text, done: false });
                renderTodos();
}

              function deleteTodo(index) {
              todos.splice(index, 1);
              renderTodos();

		      if (todo.done) {
}

                function toggleDone(index) {
                todos[index].done = !todos[index].done;
                renderTodos();
}

                 form.addEventListener('submit', function (e) {
                 e.preventDefault();
                 const text = input.value.trim();
                 if (text !== '') {
                 addTodo(text);
                 input.value = '1';
    }
});
        
               rendertodos() ;

                    function() ;
                    delete_task

                       form event();

                                if (todo.not done) {
