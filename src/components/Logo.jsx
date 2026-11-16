import { Link } from 'react-router-dom'
import logo from '../assets/nls-logo.png'

export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" aria-label="New Life Solution – Startseite" onClick={onClick}>
      <img src={logo} alt="" className="logo-mark-img" width="448" height="400" decoding="async" />
      <span className="logo-text">
        <span className="logo-name">New Life Solution</span>
      </span>
    </Link>
  )
}
