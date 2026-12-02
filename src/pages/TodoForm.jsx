import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTodos } from '../store.jsx'

export default function TodoForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { todos, addTodo, updateTodo } = useTodos()
  const existing = id ? todos.find((t) => t.id === Number(id)) : null

  const [form, setForm] = useState(existing || { title: '', notes: '', priority: 'medium' })
  const [error, setError] = useState('')

  if (id && !existing) return <h2>Todo not found</h2>

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return setError('Title is required')
    if (existing) updateTodo(existing.id, form)
    else addTodo(form)
    navigate('/todos')
  }

  return (
    <>
      <h1>{existing ? 'Edit todo' : 'New todo'}</h1>
      <form onSubmit={submit} className="stack">
        <label>Title <input value={form.title} onChange={set('title')} /></label>
        <label>Notes <textarea rows="3" value={form.notes} onChange={set('notes')} /></label>
        <label>
          Priority
          <select value={form.priority} onChange={set('priority')}>
            <option>low</option>
            <option>medium</option>
            <option>high</option>
          </select>
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit">{existing ? 'Save' : 'Create'}</button>
      </form>
    </>
  )
}
