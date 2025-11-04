class TodoController {
constructor(model, view) {
this.model = model;
this.view = view;


this.model.subscribe(() => this.view.render(this.model.getAll()));
this.view.render(this.model.getAll());
}


onAddTodo() {
const input = document.getElementById('newTodoInput');
const text = input.value;
if (!text.trim()) {
input.focus();
return;
}
this.model.addTodo(text);
input.value = '';
input.focus();
}


onDeleteTodo(id) {

this.model.deleteTodo(id);
}


onChangeStatusTodo(id) {
this.model.toggleTodo(id);
}


onSearchTodo(eventOrString) {
const q = typeof eventOrString === 'string' ? eventOrString : (eventOrString.target ? eventOrString.target.value : '');
const results = this.model.search(q);
this.view.render(results);
}
}


const appModel = new TodoModel();
const appView = new TodoView();
const appController = new TodoController(appModel, appView);


window.onAddTodo = appController.onAddTodo.bind(appController);
window.onDeleteTodo = appController.onDeleteTodo.bind(appController);
window.onChangeStatusTodo = appController.onChangeStatusTodo.bind(appController);
window.onSearchTodo = appController.onSearchTodo.bind(appController);

