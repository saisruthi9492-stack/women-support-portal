
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()

  const user = JSON.parse(
    localStorage.getItem('user') || 'null'
  )

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#fcf1fc',
      fontFamily: 'Arial, sans-serif'
    }}>

      <nav style={{
        background: 'white',
        padding: '20px 35px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        <h2 style={{ color: '#984b91' }}>
          🌸 WomenSupport
        </h2>

        <button onClick={handleLogout} style={{
          background: '#984b91',
          color: 'white',
          border: 'none',
          padding: '12px 25px',
          borderRadius: '25px',
          cursor: 'pointer'
        }}>
          Logout
        </button>
      </nav>

      <main style={{
        maxWidth: '1000px',
        margin: 'auto',
        padding: '40px 20px'
      }}>

        <h1 style={{ color: '#984b91' }}>
          Welcome, {user?.name || 'User'}! 💜
        </h1>

        <p style={{ color: '#666', fontSize: '18px' }}>
          Welcome to your WomenSupport dashboard.
          Together we rise!
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
          marginTop: '40px'
        }}>

          <div style={cardStyle}>
            <h2>👤 My Profile</h2>
            <p>View your account information.</p>
            <p><b>Name:</b> {user?.name || 'User'}</p>
            <p><b>Email:</b> {user?.email || 'Not available'}</p>
          </div>

          <div style={cardStyle}>
            <h2>📚 Resources</h2>
            <p>
              Explore education, career guidance
              and learning opportunities.
            </p>
          </div>

          <div style={cardStyle}>
            <h2>💜 Support Services</h2>
            <p>
              Find guidance and information about
              available support services.
            </p>
          </div>

          <div style={cardStyle}>
            <h2>🛡️ Emergency Help</h2>
            <p>
              Find emergency contacts and trusted
              assistance services.
            </p>
          </div>

        </div>
      </main>
    </div>
  )
}

const cardStyle = {
  background: 'white',
  padding: '25px',
  borderRadius: '15px',
  boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
  color: '#984b91'
}

export default Dashboard
