import ClientSidebar from '../components/Client/ClientSidebar'
import ClientNavbar from '../components/Client/ClientNavbar'
import ClientDashboard from '../components/Client/ClientDashboard'
import '../components/Client/Client.css'

function ClientDashboardPage() {
  return (
    <div className="client-portal">

      <ClientSidebar />

      <div className="client-main">
        <ClientNavbar />

        <ClientDashboard />
      </div>

    </div>
  )
}

export default ClientDashboardPage