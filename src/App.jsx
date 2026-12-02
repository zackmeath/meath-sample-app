import { NavLink, Route, Routes } from 'react-router-dom'
import { TodoProvider } from './store.jsx'
import Home from './pages/Home.jsx'
import Todos from './pages/Todos.jsx'
import TodoForm from './pages/TodoForm.jsx'
import Contact from './pages/Contact.jsx'
import Debug from './pages/Debug.jsx'

export default function App() {
  return (
    <TodoProvider>
      <header>
        <strong>Sample Todo App</strong>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/todos">Todos</NavLink>
          <NavLink to="/todos/new">New Todo</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/debug">Debug</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todos" element={<Todos />} />
          <Route path="/todos/new" element={<TodoForm />} />
          <Route path="/todos/:id/edit" element={<TodoForm />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/debug" element={<Debug />} />
          <Route path="*" element={<h2>404 – page not found</h2>} />
        </Routes>
      </main>
    </TodoProvider>
  )
}
