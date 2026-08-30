const ListingsPage = () => {
  return (
    <div>
      <h1 style={{ color: '#1B5E20', marginBottom: '1rem' }}>📦 My Listings</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Manage your produce listings. Create new listings or update existing ones.
      </p>

      <button style={{
        padding: '0.75rem 1.5rem',
        backgroundColor: '#2E7D32',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: 'bold',
        marginBottom: '2rem'
      }}>
        + Create New Listing
      </button>

      <div style={{ display: 'grid', gap: '1rem' }}>
        <ListingCard
          id={1}
          product="Fresh Tomatoes"
          quantity={100}
          unit="kg"
          price={2500}
          status="active"
          views={45}
          inquiries={8}
          created="2 days ago"
        />
        <ListingCard
          id={2}
          product="Irish Potatoes"
          quantity={200}
          unit="kg"
          price={2800}
          status="active"
          views={32}
          inquiries={5}
          created="5 days ago"
        />
        <ListingCard
          id={3}
          product="Onions"
          quantity={50}
          unit="kg"
          price={3200}
          status="sold"
          views={67}
          inquiries={12}
          created="1 week ago"
        />
        <ListingCard
          id={4}
          product="Cabbage"
          quantity={80}
          unit="head"
          price={1500}
          status="expired"
          views={23}
          inquiries={2}
          created="3 weeks ago"
        />
      </div>
    </div>
  )
}

interface ListingCardProps {
  id: number
  product: string
  quantity: number
  unit: string
  price: number
  status: 'active' | 'sold' | 'expired'
  views: number
  inquiries: number
  created: string
}

const ListingCard = ({ id, product, quantity, unit, price, status, views, inquiries, created }: ListingCardProps) => {
  const getStatusColor = (s: string) => {
    switch (s) {
      case 'active': return '#2E7D32'
      case 'sold': return '#2196F3'
      case 'expired': return '#FF9800'
      default: return '#666'
    }
  }

  return (
    <div style={{
      border: '2px solid #C8E6C9',
      borderRadius: '12px',
      padding: '1.5rem',
      backgroundColor: 'white',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <span style={{
            fontSize: '0.8rem',
            backgroundColor: getStatusColor(status),
            color: 'white',
            padding: '0.25rem 0.75rem',
            borderRadius: '12px',
            fontWeight: 'bold',
            textTransform: 'uppercase'
          }}>
            {status}
          </span>
          <span style={{ color: '#999', fontSize: '0.8rem' }}>#{id}</span>
        </div>
        
        <h3 style={{ color: '#1B5E20', margin: '0.5rem 0' }}>{product}</h3>
        
        <div style={{ display: 'flex', gap: '1rem', color: '#666', fontSize: '0.9rem' }}>
          <span>📦 {quantity} {unit}</span>
          <span>💰 UGX {price.toLocaleString()}/{unit}</span>
          <span>👁️ {views} views</span>
          <span>💬 {inquiries} inquiries</span>
        </div>
        
        <p style={{ color: '#999', fontSize: '0.8rem', marginTop: '0.5rem' }}>
          Created {created}
        </p>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {status === 'active' && (
          <>
            <button style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#2196F3',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}>
              Edit
            </button>
            <button style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#FF9800',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}>
              Pause
            </button>
          </>
        )}
        {status === 'expired' && (
          <button style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#2E7D32',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}>
            Relist
          </button>
        )}
        {status === 'sold' && (
          <button style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#9E9E9E',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}>
            View Order
          </button>
        )}
      </div>
    </div>
  )
}

export default ListingsPage
