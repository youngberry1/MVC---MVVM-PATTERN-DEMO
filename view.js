//UI layer - view.js
export class TodoView {
  constructor() {
    this.taskList = document.getElementById('taskList');
  }

  render(tasks) {
    this.taskList.innerHTML = '';
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.textContent = task;
      li.setAttribute('data-index', index);
      this.taskList.appendChild(li);
    });
  }
}
