import { useState, useEffect } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'

const Layout = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const location = useLocation()

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return (
    <div className="app-container">
      {/* Price Ticker */}
      <div className="price-ticker">
        <div className="ticker-content">
          <span className="ticker-item">📍 Owino Market: Tomatoes UGX 2,500/kg ⬆️</span>
          <span className="ticker-item">📍 Nakasero Market: Matooke UGX 1,800/bunch ⬇️</span>
          <span className="ticker-item">📍 Owino Market: Onions UGX 3,200/kg ⬆️</span>
          <span className="ticker-item">📍 Nakasero Market: Cabbage UGX 1,500/head ➡️</span>
          <span className="ticker-item">📍 Owino Market: Irish Potatoes UGX 2,800/kg ⬆️</span>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ 
        backgroundColor: '#1B5E20', 
        padding: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 'bold' }}>
          🌾 Agrimarket Connect
        </Link>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/marketplace" style={navLinkStyle(location.pathname === '/marketplace')}>Marketplace</Link>
          <Link to="/listings" style={navLinkStyle(location.pathname === '/listings')}>My Listings</Link>
          <Link to="/escrow" style={navLinkStyle(location.pathname === '/escrow')}>Escrow</Link>
          <Link to="/pest-detection" style={navLinkStyle(location.pathname === '/pest-detection')}>Pest Detection</Link>
          <Link to="/ussd" style={navLinkStyle(location.pathname === '/ussd')}>USSD</Link>
          <Link to="/profile" style={navLinkStyle(location.pathname === '/profile')}>Profile</Link>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ padding: '2rem', minHeight: 'calc(100vh - 200px)' }}>
        <Outlet />
      </main>

      {/* Offline Indicator */}
      {!isOnline && (
        <div className="offline-indicator">
          <span>⚠️</span>
          <span>You're offline. Changes will sync when connection is restored.</span>
        </div>
      )}

      {/* Footer */}
      <footer style={{ 
        backgroundColor: '#1B5E20', 
        color: 'white', 
        padding: '2rem',
        textAlign: 'center'
      }}>
        <p>&copy; 2024 Agrimarket Connect. Empowering smallholder farmers across Uganda.</p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
          USSD Code: *165*50# | Support: +256 700 000 000
        </p>
      </footer>
    </div>
  )
}

const navLinkStyle = (isActive: boolean) => ({
  color: isActive ? '#FFC107' : 'white',
  textDecoration: 'none',
  fontWeight: isActive ? 'bold' : 'normal',
  padding: '0.5rem 1rem',
  borderRadius: '4px',
  transition: 'background-color 0.3s'
})

export default Layout
