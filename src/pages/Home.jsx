import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <h1 className="title">
        Welcome
      </h1>

      <p>I build small, clean web apps with React.</p>

      <p className="quote">
        "Breaking barriers, writing code, and showing that girls belong in every corner of the tech world."
      </p>

      <div style={{display:'flex', gap:8, flexWrap:'wrap', marginTop:'1rem'}}>
        <Link className="btn" to="/about">About Me</Link>
        <Link className="btn alt projects-btn" to="/projects">See Projects</Link>
      </div>
    </section>
  )
}
