import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'feedback', message: '', subscribe: false })
  const [status, setStatus] = useState('')

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !/^\S+@\S+\.\S+$/.test(form.email) || !form.message) {
      setStatus('Please fill in a name, valid email and message.')
      return
    }
    setStatus('Sending...')
    // Simulated network call
    await new Promise((r) => setTimeout(r, 600))
    console.log('Contact form submitted', form)
    setStatus('Thanks! (nothing was actually sent)')
    setForm({ name: '', email: '', topic: 'feedback', message: '', subscribe: false })
  }

  return (
    <>
      <h1>Contact</h1>
      <form onSubmit={submit} className="stack">
        <label>Name <input value={form.name} onChange={set('name')} /></label>
        <label>Email <input value={form.email} onChange={set('email')} /></label>
        <label>
          Topic
          <select value={form.topic} onChange={set('topic')}>
            <option value="feedback">Feedback</option>
            <option value="bug">Bug report</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label>Message <textarea rows="4" value={form.message} onChange={set('message')} /></label>
        <label className="inline">
          <input type="checkbox" checked={form.subscribe} onChange={set('subscribe')} /> Subscribe to updates
        </label>
        <button type="submit">Send</button>
        {status && <p>{status}</p>}
      </form>
    </>
  )
}
