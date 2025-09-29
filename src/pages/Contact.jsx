
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Contact() {
  const nav = useNavigate()
  const [form, setForm] = useState({ first:'', last:'', phone:'', email:'', message:'' })

  function onChange(e) { setForm({ ...form, [e.target.name]: e.target.value }) }
  function onSubmit(e) {
    e.preventDefault()
    console.log('contact:', form) // captured data
    nav('/')                      // redirect to Home
  }

  return (
    <section>
      <h2>Contact</h2>

      <div className="card" style={{maxWidth:720}}>
        <p><strong>Contact Info:</strong> kaylee.catapang2214@gmail.com • (555) 123-4567 • Toronto, ON</p>
        <form onSubmit={onSubmit}>
          <div style={{display:'grid', gap:8, gridTemplateColumns:'1fr 1fr'}}>
            <label>First Name<br/><input name="first" required value={form.first} onChange={onChange} /></label>
            <label>Last Name<br/><input name="last" required value={form.last} onChange={onChange} /></label>
            <label>Phone<br/><input name="phone" value={form.phone} onChange={onChange} /></label>
            <label>Email<br/><input name="email" type="email" required value={form.email} onChange={onChange} /></label>
          </div>
          <label style={{display:'block', marginTop:8}}>Message<br/>
            <textarea name="message" rows="4" required value={form.message} onChange={onChange} />
          </label>
          <button className="btn" style={{marginTop:8}}>Send</button>
        </form>
      </div>
    </section>
  )
}
