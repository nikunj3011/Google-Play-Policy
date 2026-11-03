import { Link } from 'react-router-dom'

export default function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Evolved DNA privacy center home">
      <span className="brand-mark" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>
        <strong>Evolved DNA</strong>
        <small>Privacy Center</small>
      </span>
    </Link>
  )
}
