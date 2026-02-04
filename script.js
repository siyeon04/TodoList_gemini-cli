document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoTitleInput = document.getElementById('todo-title');
    const todoDetailsInput = document.getElementById('todo-details');
    const todoList = document.getElementById('todo-list');

    // Load todos from local storage
    const getTodos = () => {
        return JSON.parse(localStorage.getItem('todos')) || [];
    };

    // Save todos to local storage
    const saveTodos = (todos) => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };

    // Render todos to the DOM
    const renderTodos = () => {
        const todos = getTodos();
        todoList.innerHTML = '';
        todos.forEach((todo, index) => {
            const li = document.createElement('li');
            // New structure with a container for the main content and a hidden div for details
            li.innerHTML = `
                <div class="todo-item-main">
                    <span class="todo-title">${todo.title}</span>
                    <button class="delete-btn" data-index="${index}">삭제</button>
                </div>
                <div class="todo-details-view">
                    ${todo.details}
                </div>
            `;

            const titleSpan = li.querySelector('.todo-title');
            const detailsView = li.querySelector('.todo-details-view');

            // Toggle visibility of details on title click
            titleSpan.addEventListener('click', () => {
                detailsView.classList.toggle('visible');
            });

            todoList.appendChild(li);
        });
    };

    // Add a new todo
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const todos = getTodos();
        const newTodo = {
            title: todoTitleInput.value,
            details: todoDetailsInput.value
        };
        todos.push(newTodo);
        saveTodos(todos);
        renderTodos();
        todoTitleInput.value = '';
        todoDetailsInput.value = '';
    });

    // Delete a todo
    todoList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const index = e.target.getAttribute('data-index');
            const todos = getTodos();
            todos.splice(index, 1);
            saveTodos(todos);
            renderTodos();
        }
    });

    // Initial render
    renderTodos();
});
