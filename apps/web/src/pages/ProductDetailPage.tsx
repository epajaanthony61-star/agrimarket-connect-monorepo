const ProductDetailPage = () => {
  return (
    <div>
      <button 
        onClick={() => window.history.back()}
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#f5f5f5',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          marginBottom: '1rem'
        }}
      >
        ← Back to Marketplace
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Product Image */}
        <div style={{
          backgroundColor: '#E8F5E9',
          borderRadius: '12px',
          height: '400px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '8rem'
        }}>
          🍅
        </div>

        {/* Product Details */}
        <div>
          <span style={{
            backgroundColor: '#2E7D32',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            fontSize: '0.9rem'
          }}>
            Vegetables
          </span>

          <h1 style={{ color: '#1B5E20', margin: '1rem 0' }}>Fresh Tomatoes</h1>

          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2E7D32', marginBottom: '1rem' }}>
            UGX 2,500 <span style={{ fontSize: '1rem', color: '#666', fontWeight: 'normal' }}>per kg</span>
          </div>

          <div style={{ borderTop: '2px solid #E8F5E9', paddingTop: '1rem', marginBottom: '1rem' }}>
            <p style={{ color: '#666', marginBottom: '0.5rem' }}>
              👨‍🌾 <strong>Seller:</strong> John Mukasa
            </p>
            <p style={{ color: '#666', marginBottom: '0.5rem' }}>
              📍 <strong>Location:</strong> Mukono, Namanve
            </p>
            <p style={{ color: '#666', marginBottom: '0.5rem' }}>
              📦 <strong>Available Quantity:</strong> 100 kg
            </p>
            <p style={{ color: '#666', marginBottom: '0.5rem' }}>
              ⭐ <strong>Seller Rating:</strong> 4.8/5 (47 transactions)
            </p>
            <p style={{ color: '#666', marginBottom: '0.5rem' }}>
              ✓ <strong>Verified Seller</strong>
            </p>
          </div>

          <h3 style={{ color: '#1B5E20', marginBottom: '0.5rem' }}>Product Description</h3>
          <p style={{ color: '#333', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            Fresh, ripe tomatoes harvested this morning. Grown using organic farming methods. 
            Perfect for cooking, salads, or sauce making. Available in bulk quantities with 
            discount for large orders. Delivery can be arranged within Kampala and surrounding areas.
          </p>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button style={{
              flex: 1,
              padding: '1rem',
              backgroundColor: '#2E7D32',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '1rem'
            }}>
              💬 Contact Farmer
            </button>
            <button style={{
              flex: 1,
              padding: '1rem',
              backgroundColor: '#FF9800',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '1rem'
            }}>
              💰 Buy with Escrow
            </button>
          </div>
        </div>
      </div>

      {/* Additional Info Tabs */}
      <div style={{ marginTop: '3rem' }}>
        <h2 style={{ color: '#1B5E20', marginBottom: '1rem' }}>Additional Information</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          <InfoCard
            icon="🚚"
            title="Delivery Options"
            content="Pickup available at farm. Delivery to Kampala: UGX 10,000. Bulk orders: Free delivery within 20km."
          />
          <InfoCard
            icon="💳"
            title="Payment Methods"
            content="MTN MoMo, Airtel Money, Cash on Delivery. Escrow protection available for secure transactions."
          />
          <InfoCard
            icon="📅"
            title="Harvest Schedule"
            content="Fresh harvest every Tuesday and Friday. Order today for next-day delivery."
          />
        </div>
      </div>

      {/* Reviews Section */}
      <div style={{ marginTop: '2rem' }}>
        <h2 style={{ color: '#1B5E20', marginBottom: '1rem' }}>Customer Reviews (12)</h2>
        
        <ReviewCard
          reviewer="Sarah K."
          rating={5}
          date="Jan 10, 2024"
          comment="Excellent quality tomatoes! Very fresh and the farmer was professional. Will order again."
        />
        <ReviewCard
          reviewer="David O."
          rating={5}
          date="Jan 5, 2024"
          comment="Great communication and fast delivery. The tomatoes were perfect for my restaurant."
        />
        <ReviewCard
          reviewer="Grace N."
          rating={4}
          date="Dec 28, 2023"
          comment="Good quality but delivery took longer than expected. Overall satisfied with the purchase."
        />
      </div>
    </div>
  )
}

interface InfoCardProps {
  icon: string
  title: string
  content: string
}

const InfoCard = ({ icon, title, content }: InfoCardProps) => (
  <div style={{
    border: '2px solid #C8E6C9',
    borderRadius: '12px',
    padding: '1.5rem',
    backgroundColor: 'white'
  }}>
    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{icon}</div>
    <h4 style={{ color: '#1B5E20', marginBottom: '0.5rem' }}>{title}</h4>
    <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.5' }}>{content}</p>
  </div>
)

interface ReviewCardProps {
  reviewer: string
  rating: number
  date: string
  comment: string
}

const ReviewCard = ({ reviewer, rating, date, comment }: ReviewCardProps) => (
  <div style={{
    border: '1px solid #E8F5E9',
    borderRadius: '8px',
    padding: '1rem',
    marginBottom: '1rem',
    backgroundColor: '#FAFAFA'
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
      <strong style={{ color: '#333' }}>{reviewer}</strong>
      <span style={{ color: '#999', fontSize: '0.9rem' }}>{date}</span>
    </div>
    <div style={{ marginBottom: '0.5rem' }}>
      {'⭐'.repeat(rating)}{'☆'.repeat(5 - rating)}
    </div>
    <p style={{ color: '#666', fontSize: '0.9rem' }}>{comment}</p>
  </div>
)

export default ProductDetailPage
