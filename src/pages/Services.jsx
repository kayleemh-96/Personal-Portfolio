// Services: short list
const services = [
  { title: 'Web Development', desc: 'React, SPA, responsive' },
  { title: 'Programming', desc: 'Python, Java, C#' },
  { title: 'Databases', desc: 'SQL, schema design' },
]

export default function Services() {
  return (
    <section>
      <h2>Services</h2>
      <div className="grid">
        {services.map((s, i) => (
          <article key={i} className="card">
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
