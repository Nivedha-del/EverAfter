import logo from '../../assets/logo.jpeg'

function ClientSidebar() {
  return (
    <aside className="client-sidebar">

      <div className="client-logo">
        <img src={logo} alt="EverAfter logo" />

        <div className="client-logo-text">
          <h2>EverAfter</h2>
          <p>Client Portal</p>
        </div>
      </div>

      <nav className="client-navigation">

        <a href="/client-dashboard" className="active">
          <span>▦</span> Dashboard
        </a>

        <a href="/wedding-plan">
          <span>♡</span> My Wedding Plan
        </a>

        <a href="/find-vendors">
          <span>♙</span> Find Vendors
        </a>

        <a href="/guest-management">
          <span>♣</span> Guest Management
        </a>

        <a href="/budget-planner">
          <span>▣</span> Budget Planner
        </a>

        <a href="/checklist">
          <span>☷</span> Checklist
        </a>

      </nav>

      <div className="sidebar-bottom">
        <a href="/settings">
          <span>⚙</span> Settings
        </a>

        <a href="/logout">
          <span>⇥</span> Logout
        </a>
      </div>

    </aside>
  )
}

export default ClientSidebar