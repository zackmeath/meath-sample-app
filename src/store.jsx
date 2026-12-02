import { createContext, useContext, useEffect, useState } from 'react'

const TodoContext = createContext(null)
const KEY = 'sample-app-todos'

const seed = [
  { id: 1, title: 'Try the todo list', notes: '', priority: 'medium', done: false },
  { id: 2, title: 'Open the Debug page', notes: 'Generate errors, logs and slow requests', priority: 'high', done: false },
]

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || seed
    } catch {
      return seed
    }
  })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = (t) => setTodos((prev) => [...prev, { ...t, id: Date.now(), done: false }])
  const updateTodo = (id, patch) => setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)))
  const deleteTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id))

  return <TodoContext.Provider value={{ todos, addTodo, updateTodo, deleteTodo }}>{children}</TodoContext.Provider>
}

export const useTodos = () => useContext(TodoContext)
