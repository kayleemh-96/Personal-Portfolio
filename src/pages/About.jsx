
export default function About() {
  return (
    <section>
      <h2>About</h2>

      <img
        src="/me.jpg"
        alt="Kaylee Hynes"
        style={{ width: 200, borderRadius: 12, marginBottom: 12, border: '2px solid #e2e8f0' }}
      />

      <p>
        I’m <strong>Kaylee Hynes</strong>, a 28-year-old software engineering student with a passion
        for building clean, modern web applications. I’m married and balancing family life while
        pursuing my career goals. Alongside my studies, I’ve worked with Outlier as an AI trainer,
        sharpening my attention to detail and communication skills. My journey blends technical growth
        with real-world experience, and I’m excited to bring creativity and dedication into every project I take on.
      </p>

      <p>
        <a className="btn" href="/resume.pdf" target="_blank" rel="noreferrer">
          Download Resume (PDF)
        </a>
      </p>
    </section>
  )
}
