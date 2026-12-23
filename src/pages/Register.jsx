import { useState } from 'react'
import { validateRegistration } from '../utils/validation'

const FIELDS = [['name', 'Full Name'], ['email', 'Email'], ['phone', 'Phone Number'],
  ['password', 'Password', 'password'], ['confirm', 'Confirm Password', 'password']]

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validateRegistration(form)
    setErrors(errs)
    const valid = Object.keys(errs).length === 0
    setDone(valid)
    if (valid) console.log('Valid form:', { ...form, password: '***', confirm: '***' })
  }

  return (
    <main>
      <form onSubmit={handleSubmit} noValidate>
        <h1>Register</h1>
        {FIELDS.map(([name, label, type = 'text']) => (
          <div key={name}>
            <input name={name} type={type} placeholder={label} value={form[name]}
              onChange={e => setForm({ ...form, [name]: e.target.value })} />
            {errors[name] && <span className="error">{errors[name]}</span>}
          </div>
        ))}
        <button type="submit">Register</button>
        {done && <p>Form is valid. (Demo: no account is created.)</p>}
      </form>
    </main>
  )
}
