//controller.js
export class TodoController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.view.render(this.model.getTasks());

    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');


    addBtn.addEventListener('click', () => {
      this._addTask(taskInput);
    });


    taskInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        this._addTask(taskInput);
      }
    });

    // Remove task on click
    this.view.taskList.addEventListener('click', (e) => {
      const index = e.target.getAttribute('data-index');
      if (index !== null) {
        this.model.removeTask(index);
        this.view.render(this.model.getTasks());
      }
    });
  }

  _addTask(taskInput) {
    const task = taskInput.value.trim();
    if (task) {
      this.model.addTask(task);
      this.view.render(this.model.getTasks());
      taskInput.value = '';
    }
  }
}
