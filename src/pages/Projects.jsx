// Projects: 3 items with images 
const items = [
  { 
    title: 'Smart Food Inventory & Expiry Assistant',
    role: 'Student Developer',
    note: 'Inventory tracking, expiry alerts, and recipe suggestions.',
    img: 'https://fastly.picsum.photos/id/15/2500/1667.jpg?hmac=Lv03D1Y3AsZ9L2tMMC1KQZekBVaQSDc1waqJ54IHvo4'
  },
  { 
    title: 'Outlier AI Data Training',
    role: 'AI Trainer / Annotator',
    note: 'Improved AI models via meticulous labeling, analysis, and QA.',
    img: 'https://fastly.picsum.photos/id/37/2000/1333.jpg?hmac=vpYLNsQZwU2szsZc4Uo17cW786vR0GEUVq4icaKopQI'
  },
  { 
    title: 'Portfolio Website',
    role: 'Frontend Developer',
    note: 'Responsive React site with multi-page routing and contact form.',
    img: 'https://fastly.picsum.photos/id/38/1280/960.jpg?hmac=HBrgyJHQOGVicaWoXgvdSfTakkAyv4BxAt4rF0DhWkU'
  },
]

export default function Projects() {
  return (
    <section>
      <h2>Projects</h2>
      <div className="grid">
        {items.map((p, i) => (
          <article key={i} className="card">
            <img src={p.img} alt={p.title} style={{borderRadius:8, marginBottom:8}} />
            <h3>{p.title}</h3>
            <p><strong>Role:</strong> {p.role}</p>
            <p>{p.note}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

