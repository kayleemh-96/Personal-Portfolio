import { NavLink, Link } from 'react-router-dom'

const cls = (isActive) => 'link' + (isActive ? ' active' : '')

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link className="brand" to="/">
          {/* bigger logo: 48×48 */}
          <img src="/logo.png" width="100" height="100" alt="Logo" />
          <span>My Portfolio</span>
        </Link>
        <div className="links">
          <NavLink to="/" className={({isActive}) => cls(isActive)}>Home</NavLink>
          <NavLink to="/about" className={({isActive}) => cls(isActive)}>About</NavLink>
          <NavLink to="/projects" className={({isActive}) => cls(isActive)}>Projects</NavLink>
          <NavLink to="/services" className={({isActive}) => cls(isActive)}>Services</NavLink>
          <NavLink to="/contact" className={({isActive}) => cls(isActive)}>Contact</NavLink>
        </div>
      </div>
    </nav>
  )
}
