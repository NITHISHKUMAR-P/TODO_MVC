class TodoModel {
constructor() {
const saved = localStorage.getItem('todos_mvc_v1');
this.todos = saved ? JSON.parse(saved) : [];
this.listeners = [];
}


_commit() {
localStorage.setItem('todos_mvc_v1', JSON.stringify(this.todos));
this.listeners.forEach(cb => cb(this.todos));
}


subscribe(cb) {
this.listeners.push(cb);
}


addTodo(text) {
const id = Date.now().toString();
const todo = { id, text: text.trim(), done: false };
if (!todo.text) return;
this.todos.push(todo);
this._commit();
}


deleteTodo(id) {
this.todos = this.todos.filter(t => t.id !== id);
this._commit();
}


toggleTodo(id) {
this.todos = this.todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
this._commit();
}


search(query) {
const q = (query || '').toLowerCase();
if (!q) return this.todos.slice();
return this.todos.filter(t => t.text.toLowerCase().includes(q));
}


getAll() {
return this.todos.slice();
}
}