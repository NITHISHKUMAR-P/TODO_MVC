class TodoView {
constructor() {
this.listEl = document.getElementById('todoList');
this.emptyMsg = document.getElementById('emptyMsg');
}


clear() {
this.listEl.innerHTML = '';
}


render(todos) {
this.clear();
if (!todos.length) {
this.emptyMsg.style.display = 'block';
return;
}
this.emptyMsg.style.display = 'none';
todos.forEach(t => this._appendOne(t));
}


_appendOne(todo) {
const li = document.createElement('li');
if (todo.done) li.classList.add('done');


const chk = document.createElement('input');
chk.type = 'checkbox';
chk.checked = todo.done;
chk.onchange = () => onChangeStatusTodo(todo.id, chk.checked);


const lbl = document.createElement('label');
lbl.textContent = todo.text;


const sp = document.createElement('div');
sp.className = 'spacer';


const del = document.createElement('button');
del.textContent = 'Delete';
del.onclick = () => onDeleteTodo(todo.id);


li.append(chk, lbl, sp, del);
this.listEl.appendChild(li);
}
}