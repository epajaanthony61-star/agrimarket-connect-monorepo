const ProfilePage = () => {
  return (
    <div>
      <h1 style={{ color: '#1B5E20', marginBottom: '1rem' }}>👤 My Profile</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* Profile Card */}
        <div style={{
          backgroundColor: 'white',
          border: '2px solid #C8E6C9',
          borderRadius: '12px',
          padding: '2rem',
          textAlign: 'center'
        }}>
          <div style={{
            width: '120px',
            height: '120px',
            backgroundColor: '#E8F5E9',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem',
            margin: '0 auto 1rem'
          }}>
            👨‍🌾
          </div>
          
          <h2 style={{ color: '#1B5E20', marginBottom: '0.5rem' }}>John Mukasa</h2>
          <p style={{ color: '#666', marginBottom: '1rem' }}>Smallholder Farmer</p>
          
          <div style={{ 
            backgroundColor: '#2E7D32', 
            color: 'white', 
            padding: '0.5rem 1rem', 
            borderRadius: '20px',
            display: 'inline-block',
            marginBottom: '1.5rem'
          }}>
            ✓ Verified Seller
          </div>

          <div style={{ textAlign: 'left', borderTop: '2px solid #E8F5E9', paddingTop: '1rem' }}>
            <ProfileStat label="Total Sales" value="UGX 2.4M" />
            <ProfileStat label="Transactions" value="47" />
            <ProfileStat label="Rating" value="⭐ 4.8/5" />
            <ProfileStat label="Member Since" value="Jan 2024" />
          </div>
        </div>

        {/* Profile Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Section title="📞 Contact Information">
            <FormField label="Phone Number" value="+256 772 XXX XXX" editable />
            <FormField label="Alternative Phone" value="+256 701 XXX XXX" editable />
            <FormField label="Email" value="john.m@example.com" editable />
          </Section>

          <Section title="📍 Location Details">
            <FormField label="District" value="Mukono" editable />
            <FormField label="Sub-county" value="Namanve" editable />
            <FormField label="Village" value="Kisoga" editable />
          </Section>

          <Section title="💳 Payment Methods">
            <div style={{ 
              display: 'flex', 
              gap: '1rem',
              marginBottom: '1rem'
            }}>
              <PaymentBadge provider="MTN MoMo" number="+256 772 *** ***" active />
              <PaymentBadge provider="Airtel Money" number="+256 701 *** ***" active />
            </div>
            <button style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#f5f5f5',
              color: '#333',
              border: '2px solid #ddd',
              borderRadius: '6px',
              cursor: 'pointer'
            }}>
              + Add Payment Method
            </button>
          </Section>

          <Section title="🌾 Farming Profile">
            <FormField label="Farm Size" value="5 acres" editable />
            <FormField label="Main Crops" value="Tomatoes, Irish Potatoes, Onions" editable />
            <FormField label="Farming Method" value="Organic & Conventional" editable />
          </Section>

          <Section title="🔒 Account Settings">
            <button style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#f5f5f5',
              color: '#333',
              border: '2px solid #ddd',
              borderRadius: '6px',
              cursor: 'pointer',
              marginRight: '0.5rem'
            }}>
              Change Password
            </button>
            <button style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#FFEBEE',
              color: '#C62828',
              border: '2px solid #FFCDD2',
              borderRadius: '6px',
              cursor: 'pointer'
            }}>
              Delete Account
            </button>
          </Section>
        </div>
      </div>
    </div>
  )
}

interface SectionProps {
  title: string
  children: React.ReactNode
}

const Section = ({ title, children }: SectionProps) => (
  <div style={{
    backgroundColor: 'white',
    border: '2px solid #C8E6C9',
    borderRadius: '12px',
    padding: '1.5rem'
  }}>
    <h3 style={{ color: '#1B5E20', marginBottom: '1rem' }}>{title}</h3>
    {children}
  </div>
)

interface FormFieldProps {
  label: string
  value: string
  editable?: boolean
}

const FormField = ({ label, value, editable }: FormFieldProps) => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'space-between', 
    padding: '0.75rem 0',
    borderBottom: '1px solid #E8F5E9'
  }}>
    <span style={{ color: '#666' }}>{label}</span>
    <span style={{ color: '#333', fontWeight: editable ? 'bold' : 'normal' }}>
      {value} {editable && '✏️'}
    </span>
  </div>
)

interface PaymentBadgeProps {
  provider: string
  number: string
  active: boolean
}

const PaymentBadge = ({ provider, number, active }: PaymentBadgeProps) => (
  <div style={{
    flex: 1,
    padding: '1rem',
    backgroundColor: active ? '#E8F5E9' : '#f5f5f5',
    border: `2px solid ${active ? '#2E7D32' : '#ddd'}`,
    borderRadius: '8px',
    textAlign: 'center'
  }}>
    <div style={{ fontWeight: 'bold', color: '#333', marginBottom: '0.25rem' }}>
      {provider}
    </div>
    <div style={{ color: '#666', fontSize: '0.9rem' }}>{number}</div>
    {active && (
      <div style={{ 
        color: '#2E7D32', 
        fontSize: '0.8rem', 
        marginTop: '0.5rem',
        fontWeight: 'bold'
      }}>
        ✓ Active
      </div>
    )}
  </div>
)

interface ProfileStatProps {
  label: string
  value: string
}

const ProfileStat = ({ label, value }: ProfileStatProps) => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'space-between',
    padding: '0.5rem 0',
    borderBottom: '1px solid #E8F5E9'
  }}>
    <span style={{ color: '#666' }}>{label}</span>
    <span style={{ color: '#333', fontWeight: 'bold' }}>{value}</span>
  </div>
)

export default ProfilePage
