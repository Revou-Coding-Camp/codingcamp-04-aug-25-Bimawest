document.addEventListener('DOMContentLoaded', () => {
            const taskInput = document.getElementById('task-input');
            const dueDateInput = document.getElementById('due-date-input');
            const addBtn = document.getElementById('add-btn');
            const taskTableBody = document.getElementById('task-list-tbody');
            const taskTable = document.getElementById('task-table');
            const noTaskMsg = document.getElementById('no-task-msg');
            const deleteAllBtn = document.getElementById('delete-all-btn');
            
            // Elemen untuk filter dan opsi filter
            const filterToggleBtn = document.getElementById('filter-toggle-btn');
            const filterOptions = document.querySelector('.filter-options');
            const filterAllBtn = document.getElementById('filter-all-option');
            const filterActiveBtn = document.getElementById('filter-active');
            const filterDoneBtn = document.getElementById('filter-done');

            // Elemen untuk status filter
            const filterStatusSpan = document.getElementById('filter-status');

            let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            let currentFilter = 'all';

            const renderTasks = () => {
                taskTableBody.innerHTML = '';
                
                const filteredTasks = tasks.filter(task => {
                    if (currentFilter === 'active') {
                        return !task.completed;
                    }
                    if (currentFilter === 'done') {
                        return task.completed;
                    }
                    return true;
                });

                if (filteredTasks.length === 0) {
                    noTaskMsg.style.display = 'block';
                    taskTable.style.display = 'none';
                } else {
                    noTaskMsg.style.display = 'none';
                    taskTable.style.display = 'table';
                }

                filteredTasks.forEach(task => {
                    const tr = document.createElement('tr');
                    tr.className = 'task-item';
                    
                    if (task.completed) {
                        tr.classList.add('completed');
                    }

                    tr.innerHTML = `
                        <td>${task.text}</td>
                        <td>${task.dueDate}</td>
                        <td>${task.completed ? 'Selesai' : 'Aktif'}</td>
                        <td>
                            <div class="actions">
                                <button class="delete-btn" data-id="${task.id}">Hapus</button>
                                <button class="toggle-status-btn" data-id="${task.id}">${task.completed ? 'Aktifkan' : 'Selesaikan'}</button>
                            </div>
                        </td>
                    `;
                    
                    tr.querySelector('.delete-btn').addEventListener('click', (e) => {
                        const taskId = parseInt(e.target.dataset.id);
                        deleteTask(taskId);
                    });

                    tr.querySelector('.toggle-status-btn').addEventListener('click', (e) => {
                        const taskId = parseInt(e.target.dataset.id);
                        toggleTaskCompletion(taskId);
                    });

                    taskTableBody.appendChild(tr);
                });
            };

            const saveTasks = () => {
                localStorage.setItem('tasks', JSON.stringify(tasks));
            };

            const addTask = () => {
                const taskText = taskInput.value.trim();
                const dueDate = dueDateInput.value;

                if (taskText !== '') {
                    const newTask = {
                        id: Date.now(),
                        text: taskText,
                        dueDate: dueDate || 'Tidak ada tanggal',
                        completed: false
                    };
                    tasks.push(newTask);
                    saveTasks();
                    renderTasks();
                    taskInput.value = '';
                    dueDateInput.value = '';
                }
            };

            const deleteTask = (taskId) => {
                tasks = tasks.filter(task => task.id !== taskId);
                saveTasks();
                renderTasks();
            };

            const toggleTaskCompletion = (taskId) => {
                const task = tasks.find(task => task.id === taskId);
                if (task) {
                    task.completed = !task.completed;
                    saveTasks();
                    renderTasks();
                }
            };

            const deleteAllTasks = () => {
                tasks = [];
                saveTasks();
                renderTasks();
            };

            const updateFilterStatus = () => {
                let statusText = '';
                if (currentFilter === 'all') {
                    statusText = 'Semua';
                } else if (currentFilter === 'active') {
                    statusText = 'Aktif';
                } else if (currentFilter === 'done') {
                    statusText = 'Selesai';
                }
                filterStatusSpan.textContent = `Filter: ${statusText}`;
            };

            const setFilter = (filterType) => {
                currentFilter = filterType;
                renderTasks();
                updateFilterStatus();
                filterOptions.classList.remove('show');
            };

            filterToggleBtn.addEventListener('click', () => {
                filterOptions.classList.toggle('show');
            });

            document.addEventListener('click', (e) => {
                if (!e.target.closest('.filter-dropdown')) {
                    filterOptions.classList.remove('show');
                }
            });

            filterAllBtn.addEventListener('click', () => setFilter('all'));
            filterActiveBtn.addEventListener('click', () => setFilter('active'));
            filterDoneBtn.addEventListener('click', () => setFilter('done'));
            
            addBtn.addEventListener('click', addTask);
            deleteAllBtn.addEventListener('click', deleteAllTasks);

            taskInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    addTask();
                }
            });

            renderTasks();
            updateFilterStatus();
        });