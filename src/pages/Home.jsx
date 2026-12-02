import { Link } from 'react-router-dom'
import { useTodos } from '../store.jsx'

export default function Home() {
  const { todos } = useTodos()
  const done = todos.filter((t) => t.done).length
  return (
    <>
      <h1>Welcome</h1>
      <p>A tiny app for testing frontend observability tooling.</p>
      <p>
        You have <strong>{todos.length}</strong> todos, <strong>{done}</strong> completed.
      </p>
      <p>
        <Link to="/todos">View todos</Link> · <Link to="/todos/new">Add one</Link> ·{' '}
        <Link to="/debug">Generate telemetry</Link>
      </p>
    </>
  )
}
