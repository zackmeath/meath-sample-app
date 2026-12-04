import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTodos } from '../store.jsx'

export default function Todos() {
  const { todos, addTodo, updateTodo, deleteTodo } = useTodos()
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('all')

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    addTodo({ title: title.trim(), notes: '', priority: 'medium' })
    setTitle('')
  }

  const visible = todos.filter((t) => filter === 'all' || (filter === 'done' ? t.done : !t.done))

  return (
    <>
      <h1>Todos</h1>
      <form onSubmit={submit} className="row">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Quick add a todo..." />
        <button type="submit">Add</button>
      </form>

      <div className="row">
        <label>
          Filter:{' '}
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="done">Done</option>
          </select>
        </label>
      </div>

      {visible.length === 0 && <p>Nothing here.</p>}
      <ul className="todos">
        {visible.map((t) => (
          <li key={t.id}>
            <input type="checkbox" checked={t.done} onChange={() => updateTodo(t.id, { done: !t.done })} />
            <span className={t.done ? 'done' : ''}>
              <span data-faro-mask>{t.title}</span> <small className={`tag ${t.priority}`}>{t.priority}</small>
            </span>
            <Link to={`/todos/${t.id}/edit`}>Edit</Link>
            <button onClick={() => deleteTodo(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  )
}
