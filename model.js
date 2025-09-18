export class TodoModel {
  constructor() {
    this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  }

  addTask(task) {
    this.tasks.push(task);
    this._commit();
  }

  removeTask(index) {
    this.tasks.splice(index, 1);
    this._commit();
  }

  getTasks() {
    return this.tasks;
  }

  _commit() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}
