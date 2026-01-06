function TodoItem({ todo, onDelete, onToggle }) {
return (
<div className="todo-item">
<span
onClick={() => onToggle(todo.id)}
className={todo.done ? 'done' : ''}
>
{todo.text}
</span>
<button onClick={() => onDelete(todo.id)}>❌</button>
</div>
)
}


export default TodoItem