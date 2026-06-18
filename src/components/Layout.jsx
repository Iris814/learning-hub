import { Outlet } from 'react-router-dom'
import TopNav from './TopNav.jsx'
import Sidebar from './Sidebar.jsx'
import SearchDialog from './SearchDialog.jsx'

export default function Layout() {
  return (
    <div className="app">
      <SearchDialog />
      <TopNav />
      <div className="shell">
        <Sidebar />
        <main className="main">
          <Outlet />
        </main>
      </div>
      <footer className="footer">
        Built by Iris — learning by doing. <span className="iris-label" style={{ marginLeft: 8 }}>Python · ML · NLP · SQL</span>
      </footer>
    </div>
  )
}
