const HomePage = () => {
  return (
    <div>
      <h1 style={{ color: '#1B5E20', marginBottom: '1rem' }}>Welcome to Agrimarket Connect</h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem',
        marginTop: '2rem'
      }}>
        {/* Feature Cards */}
        <FeatureCard
          icon="🛒"
          title="Peer-to-Peer Marketplace"
          description="Connect directly with farmers and buyers. No middlemen, fair prices for everyone."
          link="/marketplace"
        />
        
        <FeatureCard
          icon="💰"
          title="Secure Escrow Payments"
          description="MTN MoMo & Airtel Money escrow protection. Payment released only when you're satisfied."
          link="/escrow"
        />
        
        <FeatureCard
          icon="📱"
          title="USSD Access"
          description="No smartphone? No problem! Dial *165*50# to access all features via USSD."
          link="/ussd"
        />
        
        <FeatureCard
          icon="🔍"
          title="AI Pest Detection"
          description="Upload crop images and get instant AI-powered pest identification and treatment advice."
          link="/pest-detection"
        />
        
        <FeatureCard
          icon="📊"
          title="Real-Time Market Prices"
          description="Live price updates from Owino and Nakasero markets. Make informed decisions."
          link="/marketplace"
        />
        
        <FeatureCard
          icon="🌾"
          title="Offline-First Design"
          description="Works even without internet. Your data syncs automatically when connection returns."
          link="/listings"
        />
      </div>

      {/* How It Works */}
      <section style={{ marginTop: '4rem' }}>
        <h2 style={{ color: '#1B5E20', marginBottom: '2rem', textAlign: 'center' }}>How It Works</h2>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem' }}>
          <Step number={1} title="List or Browse" description="Farmers list produce, buyers browse available products" />
          <Step number={2} title="Negotiate & Agree" description="Chat and agree on price and delivery terms" />
          <Step number={3} title="Secure Payment" description="Buyer pays to escrow via MoMo/Airtel Money" />
          <Step number={4} title="Delivery & Confirmation" description="Farmer delivers, buyer confirms receipt" />
          <Step number={5} title="Payment Released" description="Escrow releases payment to farmer" />
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ 
        marginTop: '4rem', 
        padding: '3rem', 
        backgroundColor: '#E8F5E9', 
        borderRadius: '12px',
        textAlign: 'center'
      }}>
        <h2 style={{ color: '#1B5E20', marginBottom: '1rem' }}>Ready to Get Started?</h2>
        <p style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>
          Join thousands of smallholder farmers and urban buyers trading every day.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button style={buttonStyle}>Browse Marketplace</button>
          <button style={{...buttonStyle, backgroundColor: 'white', color: '#1B5E20'}}>Create Listing</button>
        </div>
      </section>
    </div>
  )
}

interface FeatureCardProps {
  icon: string
  title: string
  description: string
  link: string
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => (
  <div style={{ 
    padding: '2rem', 
    border: '2px solid #C8E6C9', 
    borderRadius: '12px',
    textAlign: 'center',
    transition: 'transform 0.3s, box-shadow 0.3s'
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = 'translateY(-5px)'
    e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)'
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = 'translateY(0)'
    e.currentTarget.style.boxShadow = 'none'
  }}
  >
    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{icon}</div>
    <h3 style={{ color: '#1B5E20', marginBottom: '0.5rem' }}>{title}</h3>
    <p style={{ color: '#666' }}>{description}</p>
  </div>
)

interface StepProps {
  number: number
  title: string
  description: string
}

const Step = ({ number, title, description }: StepProps) => (
  <div style={{ textAlign: 'center', maxWidth: '200px' }}>
    <div style={{ 
      width: '60px', 
      height: '60px', 
      backgroundColor: '#2E7D32', 
      color: 'white', 
      borderRadius: '50%', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontSize: '1.5rem',
      fontWeight: 'bold',
      margin: '0 auto 1rem'
    }}>
      {number}
    </div>
    <h4 style={{ color: '#1B5E20', marginBottom: '0.5rem' }}>{title}</h4>
    <p style={{ color: '#666', fontSize: '0.9rem' }}>{description}</p>
  </div>
)

const buttonStyle = {
  padding: '1rem 2rem',
  fontSize: '1rem',
  backgroundColor: '#2E7D32',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold'
}

export default HomePage
