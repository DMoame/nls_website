import { Link } from 'react-router-dom'

export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" aria-label="NLS Holding – Startseite" onClick={onClick}>
      <span className="logo-mark" aria-hidden="true">
        N
      </span>
      <span className="logo-text">
        <span className="logo-name">NLS</span>
        <span className="logo-sub">New Life Solution</span>
      </span>
    </Link>
  )
}
