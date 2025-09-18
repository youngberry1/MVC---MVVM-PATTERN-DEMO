import { TodoModel } from "./model.js";
import { TodoView } from "./view.js";
import { TodoController } from "./controller.js";

const model = new TodoModel();
const view = new TodoView();
new TodoController(model, view);