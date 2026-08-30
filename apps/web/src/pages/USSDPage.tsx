const USSDPage = () => {
  const ussdCode = '*165*50#'

  return (
    <div>
      <h1 style={{ color: '#1B5E20', marginBottom: '1rem' }}>📱 USSD Access</h1>
      
      <div style={{
        backgroundColor: '#E8F5E9',
        borderRadius: '12px',
        padding: '2rem',
        textAlign: 'center',
        marginBottom: '2rem'
      }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📞</div>
        <h2 style={{ color: '#1B5E20', marginBottom: '1rem' }}>
          Access Agrimarket Anywhere, Anytime
        </h2>
        <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
          No smartphone? No internet? No problem! Our USSD service works on any mobile phone.
        </p>
        
        <div style={{
          backgroundColor: '#1B5E20',
          color: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          display: 'inline-block',
          fontSize: '2rem',
          fontWeight: 'bold',
          letterSpacing: '2px'
        }}>
          {ussdCode}
        </div>
        
        <p style={{ marginTop: '1rem', color: '#666' }}>
          Dial this code from your MTN or Airtel phone
        </p>
      </div>

      {/* USSD Menu Structure */}
      <div style={{
        backgroundColor: 'white',
        border: '2px solid #C8E6C9',
        borderRadius: '12px',
        padding: '2rem',
        marginBottom: '2rem'
      }}>
        <h3 style={{ color: '#1B5E20', marginBottom: '1.5rem' }}>USSD Menu Structure</h3>
        
        <UssdMenuStep 
          number={1}
          title="Main Menu"
          options={[
            "1. Browse Marketplace",
            "2. My Listings",
            "3. My Orders",
            "4. Escrow Payments",
            "5. Market Prices",
            "6. My Profile",
            "7. Help"
          ]}
        />

        <UssdMenuStep 
          number={2}
          title="Browse Marketplace"
          options={[
            "1. Vegetables",
            "2. Fruits",
            "3. Grains",
            "4. Legumes",
            "5. Search by Location",
            "0. Back"
          ]}
        />

        <UssdMenuStep 
          number={3}
          title="Market Prices (Live)"
          options={[
            "1. Owino Market",
            "2. Nakasero Market",
            "0. Back"
          ]}
        />

        <UssdMenuStep 
          number={4}
          title="Escrow Payment"
          options={[
            "1. Pay to Escrow",
            "2. Check Escrow Status",
            "3. Confirm Delivery",
            "0. Back"
          ]}
        />
      </div>

      {/* Features Comparison */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        <div style={{
          backgroundColor: '#E3F2FD',
          borderRadius: '12px',
          padding: '1.5rem'
        }}>
          <h3 style={{ color: '#1565C0', marginBottom: '1rem' }}>✅ USSD Features</h3>
          <ul style={{ color: '#333', lineHeight: '2' }}>
            <li>Browse all marketplace listings</li>
            <li>Create and manage your listings</li>
            <li>Check real-time market prices</li>
            <li>Initiate escrow payments</li>
            <li>View order status</li>
            <li>Contact buyers/sellers via callback</li>
            <li>Works on ANY mobile phone</li>
            <li>No internet required</li>
          </ul>
        </div>

        <div style={{
          backgroundColor: '#FFF3E0',
          borderRadius: '12px',
          padding: '1.5rem'
        }}>
          <h3 style={{ color: '#E65100', marginBottom: '1rem' }}>⚠️ USSD Limitations</h3>
          <ul style={{ color: '#333', lineHeight: '2' }}>
            <li>Cannot upload product images</li>
            <li>Limited search functionality</li>
            <li>No AI pest detection</li>
            <li>Text-only interface</li>
            <li>Session timeout after 2 minutes</li>
            <li>Standard USSD charges apply</li>
          </ul>
          <p style={{ color: '#E65100', fontSize: '0.9rem', marginTop: '1rem' }}>
            💡 For full features, use our smartphone app
          </p>
        </div>
      </div>

      {/* Pricing Info */}
      <div style={{
        backgroundColor: '#F3E5F5',
        borderRadius: '12px',
        padding: '1.5rem',
        textAlign: 'center'
      }}>
        <h3 style={{ color: '#7B1FA2', marginBottom: '0.5rem' }}>USSD Session Charges</h3>
        <p style={{ color: '#666', marginBottom: '1rem' }}>
          Standard USSD rates apply as per your network provider
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
          <div>
            <strong style={{ color: '#7B1FA2' }}>MTN:</strong> UGX 50/session
          </div>
          <div>
            <strong style={{ color: '#7B1FA2' }}>Airtel:</strong> UGX 50/session
          </div>
        </div>
        <p style={{ color: '#999', fontSize: '0.9rem', marginTop: '1rem' }}>
          First 3 sessions each month are FREE!
        </p>
      </div>

      {/* Quick Start Guide */}
      <div style={{
        marginTop: '2rem',
        backgroundColor: '#E8F5E9',
        borderRadius: '12px',
        padding: '1.5rem'
      }}>
        <h3 style={{ color: '#1B5E20', marginBottom: '1rem' }}>🚀 Quick Start Guide</h3>
        <ol style={{ color: '#333', lineHeight: '2' }}>
          <li>Dial <strong>*165*50#</strong> from your MTN or Airtel phone</li>
          <li>Follow the menu prompts using number keys</li>
          <li>Select option 1 to browse available produce</li>
          <li>Choose category or search by location</li>
          <li>Select a product to see details and price</li>
          <li>Choose to contact seller or create escrow</li>
          <li>Complete payment via MoMo/Airtel Money prompt</li>
        </ol>
      </div>
    </div>
  )
}

interface UssdMenuStepProps {
  number: number
  title: string
  options: string[]
}

const UssdMenuStep = ({ number, title, options }: UssdMenuStepProps) => (
  <div style={{
    marginBottom: '1.5rem',
    paddingBottom: '1.5rem',
    borderBottom: number < 4 ? '1px dashed #C8E6C9' : 'none'
  }}>
    <h4 style={{ color: '#2E7D32', marginBottom: '0.5rem' }}>Step {number}: {title}</h4>
    <div style={{ 
      backgroundColor: '#F5F5F5', 
      padding: '1rem', 
      borderRadius: '6px',
      fontFamily: 'monospace',
      fontSize: '0.9rem'
    }}>
      {options.map((opt, idx) => (
        <div key={idx}>{opt}</div>
      ))}
    </div>
  </div>
)

export default USSDPage
