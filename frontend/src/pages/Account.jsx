import { useState } from 'react'
import { getMe, login as apiLogin, signup } from '../api/client'
import { dateLine } from '../format'
import { useSession } from '../session'

export default function Account() {
  const { user, signIn, signOut, updateProfile } = useSession()
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [note, setNote] = useState('')
  const [pending, setPending] = useState(false)
  const [editing, setEditing] = useState(false)
  const [editName, setEditName] = useState('')
  const [editEmail, setEditEmail] = useState('')
  const [editNote, setEditNote] = useState('')

  if (user) {
    async function onEdit(e) {
      e.preventDefault()
      setPending(true)
      setEditNote('')
      try {
        const body = {}
        if (editName.trim()) body.name = editName.trim()
        if (editEmail.trim()) body.email = editEmail.trim()
        await updateProfile(body)
        setEditing(false)
      } catch (err) {
        setEditNote(err.message || 'Update failed.')
      } finally {
        setPending(false)
      }
    }

    return (
      <section className="account">
        <p className="kicker">On the book</p>
        <h2>{user.name}</h2>
        <p className="account-email">{user.email}</p>
        {user.created_at ? <p className="cap">Opened {dateLine(user.created_at)}</p> : null}
        <p className="note">This name is on the book.</p>
        {!editing && (
          <button
            type="button"
            className="text-btn"
            onClick={() => {
              setEditName(user.name || '')
              setEditEmail(user.email || '')
              setEditing(true)
            }}
          >
            Edit profile
          </button>
        )}
        {editing && (
          <form className="book" onSubmit={onEdit}>
            <label>
              Name
              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                autoComplete="name"
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                autoComplete="email"
              />
            </label>
            {editNote ? <p className="form-note">{editNote}</p> : null}
            <div className="slip-actions">
              <button type="submit" className="ink-btn" disabled={pending}>
                {pending ? 'Saving…' : 'Save'}
              </button>
              <button type="button" className="text-btn" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </form>
        )}
        <button type="button" className="text-btn" onClick={signOut}>
          Leave the counter
        </button>
      </section>
    )
  }

  async function onSubmit(e) {
    e.preventDefault()
    setPending(true)
    setNote('')
    const body = { name: name.trim(), email: email.trim(), password }
    try {
      if (mode === 'signup') {
        await signup(body)
      }
      const { token } = await apiLogin({ email: body.email, password: body.password })
      const me = await getMe(token)
      signIn(me, token)
    } catch (err) {
      if (err.status === 409 || err.status === 422) {
        setNote(err.message)
        return
      }
      if (err.status === 401) {
        setNote('Wrong email or password.')
        return
      }
      setNote('Could not reach the server.')
    } finally {
      setPending(false)
    }
  }

  return (
    <section className="account">
      <h2>{mode === 'signup' ? 'Open a name' : 'Sign in'}</h2>
      <form className="book" onSubmit={onSubmit}>
        {mode === 'signup' && (
          <label>
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
            />
          </label>
        )}
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
          />
        </label>
        {note ? <p className="form-note">{note}</p> : null}
        <button type="submit" className="ink-btn" disabled={pending}>
          {pending ? 'Waiting…' : mode === 'signup' ? 'Sign up' : 'Sign in'}
        </button>
      </form>
      <button
        type="button"
        className="text-btn"
        onClick={() => {
          setMode(mode === 'signup' ? 'login' : 'signup')
          setNote('')
        }}
      >
        {mode === 'signup' ? 'Already have a name? Sign in' : 'No name yet? Sign up'}
      </button>
    </section>
  )
}
