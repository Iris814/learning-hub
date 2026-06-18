import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="empty">
      <h1 className="page">Not found</h1>
      <p className="lede" style={{ margin: '8px auto 20px' }}>
        That page doesn't exist yet.
      </p>
      <Link to="/" className="btn">← Back home</Link>
    </div>
  )
}
