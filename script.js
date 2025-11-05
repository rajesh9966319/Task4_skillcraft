const addListBtn = document.getElementById('addListBtn');
const listNameInput = document.getElementById('listName');
const listsContainer = document.getElementById('listsContainer');

addListBtn.addEventListener('click', () => {
  const listName = listNameInput.value.trim();
  if (listName === '') return alert('Please enter a list name.');
  createList(listName);
  listNameInput.value = '';
});

function createList(name) {
  const listDiv = document.createElement('div');
  listDiv.classList.add('list');

  listDiv.innerHTML = `
    <h2>${name}</h2>
    <div class="add-task">
      <input type="text" placeholder="New task..." class="taskInput">
      <button class="addTaskBtn">Add</button>
    </div>
    <div class="taskContainer"></div>
  `;

  const addTaskBtn = listDiv.querySelector('.addTaskBtn');
  const taskInput = listDiv.querySelector('.taskInput');
  const taskContainer = listDiv.querySelector('.taskContainer');

  addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;
    const task = document.createElement('div');
    task.classList.add('task');
    task.innerHTML = `<span>${taskText}</span> <button class="delete-btn">X</button>`;
    taskContainer.appendChild(task);
    taskInput.value = '';

    // Delete Task
    task.querySelector('.delete-btn').addEventListener('click', () => {
      task.remove();
    });
  });

  listsContainer.appendChild(listDiv);
}
