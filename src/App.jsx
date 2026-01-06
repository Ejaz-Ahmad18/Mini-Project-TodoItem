import { useState } from 'react'
import TodoItem from './components/TodoItem'


function App() {
const [todos, setTodos] = useState([])
const [text, setText] = useState('')


const addTodo = () => {
if (text.trim() === '') return
setTodos([...todos, { id: Date.now(), text, done: false }])
setText('')
}


const deleteTodo = (id) => {
setTodos(todos.filter(todo => todo.id !== id))
}


const toggleTodo = (id) => {
setTodos(
todos.map(todo =>
todo.id === id ? { ...todo, done: !todo.done } : todo
)
)
}


return (
<div className="container">
<h1>📝 Todo App</h1>


<div className="input-box">
<input
type="text"
value={text}
onChange={(e) => setText(e.target.value)}
placeholder="New todo likho"
/>
<button onClick={addTodo}>Add</button>
</div>


{todos.map(todo => (
<TodoItem
key={todo.id}
todo={todo}
onDelete={deleteTodo}
onToggle={toggleTodo}
/>
))}
</div>
)
}


export default App