import { useState } from 'react'

// Buttons that deliberately generate telemetry: logs, errors, failed/slow requests.
function Crash() {
  throw new Error('Deliberate render error from Debug page')
}

export default function Debug() {
  const [crash, setCrash] = useState(false)
  const [result, setResult] = useState('')

  const run = async (label, fn) => {
    setResult(`${label}: running...`)
    try {
      const out = await fn()
      setResult(`${label}: ${out}`)
    } catch (err) {
      setResult(`${label}: failed (${err.message})`)
    }
  }

  if (crash) return <ErrorCatcher onReset={() => setCrash(false)}><Crash /></ErrorCatcher>

  return (
    <>
      <h1>Debug</h1>
      <p>Click these to generate telemetry.</p>
      <div className="stack">
        <button onClick={() => console.log('Debug log', { at: new Date().toISOString() })}>console.log</button>
        <button onClick={() => console.warn('Debug warning')}>console.warn</button>
        <button onClick={() => console.error('Debug error', new Error('logged error'))}>console.error</button>
        <button onClick={() => { throw new Error('Uncaught error from click handler') }}>Throw uncaught error</button>
        <button onClick={() => Promise.reject(new Error('Unhandled promise rejection'))}>Unhandled promise rejection</button>
        <button onClick={() => setCrash(true)}>Crash React render</button>
        <button onClick={() => run('Fetch 200', async () => (await fetch('https://httpbin.org/status/200')).status)}>Fetch OK (httpbin)</button>
        <button onClick={() => run('Fetch 500', async () => (await fetch('https://httpbin.org/status/500')).status)}>Fetch 500 (httpbin)</button>
        <button onClick={() => run('Fetch 404', async () => (await fetch('/does-not-exist.json')).status)}>Fetch 404 (local)</button>
        <button onClick={() => run('Slow fetch', async () => (await fetch('https://httpbin.org/delay/3')).status)}>Slow fetch (3s)</button>
        <button onClick={() => run('Network failure', () => fetch('http://localhost:1/nope'))}>Network failure</button>
        <button onClick={() => { const end = Date.now() + 1500; while (Date.now() < end); }}>Block main thread (1.5s)</button>
      </div>
      {result && <p><code>{result}</code></p>}
    </>
  )
}

import React from 'react'
class ErrorCatcher extends React.Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error, info) { console.error('ErrorBoundary caught', error, info.componentStack) }
  render() {
    if (this.state.error) {
      return (
        <>
          <h2>Something broke</h2>
          <p className="error">{this.state.error.message}</p>
          <button onClick={this.props.onReset}>Back</button>
        </>
      )
    }
    return this.props.children
  }
}
