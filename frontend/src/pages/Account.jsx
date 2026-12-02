import { useState, useEffect } from 'react'
import { signup, confirmCode, getTrust, login, sendCode } from '../api/client'
import { dateLine } from '../format'
import { useSession } from '../session'


// Verification  
function Verify({token}){
  const[trust, setTrust] = useState(null)
  const[phone, setPhone] = useState('')
  const[code, setCode] = useState('')
  const[demoCode, setDemoCode] = useState('')
  const[note, setNote] = useState('')

  //get users trust lvl
  useEffect(() => {
    if(token) getTrust(token).then(setTrust).catch(() => {})
  }, [token])

  if(!trust) return null

  // Runs on send code press
  async function onSend(e){
    e.preventDefault()
    try{
      setDemoCode((await sendCode(token, phone)).demo_code)
      setNote('')
    }catch (error){
      setNote(error.message)
    }
  }

  //Runs on verification press  
  async function onConfirm(e){
    e.preventDefault()
    try{
      setTrust(await confirmCode(token, code))
      setNote('')
    }catch (error){
      setNote(error.message)
    }
  }
  return(
    <div>
      <p className = "cap">
        {trust.trust_level === 1 ? 'Phone verified' : 'Not Verified'} up to {trust.max_tickets} tickets per Show </p> 
        {trust.trust_level === 0 && !demoCode ? (
          <form className = "book" onSubmit = {onSend}>
            <label>
              Phone 
              <input type = "tel" value = {phone} onChange={(e) => setPhone(e.target.value)}
        required />
            </label>
            <button type = "submit" className = "ink-btn"> Send Code</button>
          </form>
        ) : null}
        {trust.trust_level === 0 && demoCode ? (
          <form className ="book" onSubmit = {onConfirm}>
            <p className = "note"> Demo Code: {demoCode}</p>
            <label>
              Code 
              <input value = {code} onChange = {(e) => setCode(e.target.value)} required />
            </label>
            <button type = "submit" className = "ink-btn" > Verify</button> 
          </form>
        ): null}
        {note ? <p className = "form-note"> {note} </p> : null}
    </div>
  )
}



export default function Account() {
  const { user, signIn, signOut } = useSession()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [note, setNote] = useState('')
  const [pending, setPending] = useState(false)

  if (user) {
    return (
      <section className="account">
        <p className="kicker">On the book</p>
        <h2>{user.name}</h2>
        <p className="account-email">{user.email}</p>
        {user.created_at ? <p className="cap">Opened {dateLine(user.created_at)}</p> : null}
        <p className="note">
          {user.local
            ? 'This name is on the book at this counter only.'
            : 'This name is on the book.'}
        </p>
        <Verify token = {user.token} />
        <button type="button" className="text-btn" onClick={signOut}>
          Leave the counter
        </button>
      </section>
    )
  }

  async function onSubmit(formEvent) {
    formEvent.preventDefault()
    setPending(true)
    setNote('')
    const body = { name: name.trim(), email: email.trim(), password }
    try {
      const created = await signup(body)
      const {token} = await login ({ email: body.email, password: body.password})
      signIn({...created, token})
    } catch (error) {
      if (error.status === 409 || error.status === 422) {
        setNote(error.message)
        return
      }
      signIn({
        id: `counter-${Date.now()}`,
        name: body.name,
        email: body.email,
        created_at: new Date().toISOString(),
        local: true,
      })
    } finally {
      setPending(false)
    }
  }

  return (
    <section className="account">
      <h2>Open a name</h2>
      <form className="book" onSubmit={onSubmit}>
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} required autoComplete="name" />
        </label>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            autoComplete="new-password"
          />
        </label>
        {note ? <p className="form-note">{note}</p> : null}
        <button type="submit" className="ink-btn" disabled={pending}>
          {pending ? 'Waiting' : 'Sign up'}
        </button>
      </form>
    </section>
  )
}
