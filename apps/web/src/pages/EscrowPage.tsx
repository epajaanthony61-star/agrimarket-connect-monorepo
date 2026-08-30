import { useState } from 'react'

interface EscrowTransaction {
  id: string
  buyer: string
  seller: string
  product: string
  amount: number
  status: 'pending' | 'in-escrow' | 'delivered' | 'completed' | 'disputed'
  paymentMethod: 'MTN MoMo' | 'Airtel Money'
  createdAt: string
}

const sampleTransactions: EscrowTransaction[] = [
  {
    id: 'ESC-001',
    buyer: 'You',
    seller: 'John M.',
    product: 'Fresh Tomatoes (50kg)',
    amount: 125000,
    status: 'in-escrow',
    paymentMethod: 'MTN MoMo',
    createdAt: '2024-01-15'
  },
  {
    id: 'ESC-002',
    buyer: 'Sarah K.',
    seller: 'You',
    product: 'Irish Potatoes (100kg)',
    amount: 280000,
    status: 'completed',
    paymentMethod: 'Airtel Money',
    createdAt: '2024-01-12'
  },
  {
    id: 'ESC-003',
    buyer: 'You',
    seller: 'David O.',
    product: 'Onions (30kg)',
    amount: 96000,
    status: 'pending',
    paymentMethod: 'MTN MoMo',
    createdAt: '2024-01-14'
  }
]

const EscrowPage = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'completed'>('all')
  const [showCreateModal, setShowCreateModal] = useState(false)

  const filteredTransactions = sampleTransactions.filter(tx => {
    if (activeTab === 'all') return true
    if (activeTab === 'pending') return ['pending', 'in-escrow'].includes(tx.status)
    if (activeTab === 'completed') return tx.status === 'completed'
    return true
  })

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#1B5E20' }}>💰 Secure Escrow Payments</h1>
        <button 
          onClick={() => setShowCreateModal(true)}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#2E7D32',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1rem'
          }}
        >
          + Create Escrow Transaction
        </button>
      </div>

      {/* Info Banner */}
      <div style={{
        backgroundColor: '#E3F2FD',
        border: '2px solid #2196F3',
        borderRadius: '12px',
        padding: '1.5rem',
        marginBottom: '2rem'
      }}>
        <h3 style={{ color: '#1565C0', marginBottom: '0.5rem' }}>How Escrow Works</h3>
        <ol style={{ color: '#333', lineHeight: '1.8', paddingLeft: '1.5rem' }}>
          <li>Buyer initiates escrow and pays via MTN MoMo or Airtel Money</li>
          <li>Funds are held securely in escrow</li>
          <li>Seller delivers the produce</li>
          <li>Buyer confirms receipt and quality</li>
          <li>Funds are released to seller (minus 2% escrow fee)</li>
        </ol>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '2px solid #C8E6C9' }}>
        <button
          onClick={() => setActiveTab('all')}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: activeTab === 'all' ? '#2E7D32' : 'transparent',
            color: activeTab === 'all' ? 'white' : '#666',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
            borderRadius: '8px 8px 0 0'
          }}
        >
          All Transactions
        </button>
        <button
          onClick={() => setActiveTab('pending')}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: activeTab === 'pending' ? '#2E7D32' : 'transparent',
            color: activeTab === 'pending' ? 'white' : '#666',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
            borderRadius: '8px 8px 0 0'
          }}
        >
          Pending
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: activeTab === 'completed' ? '#2E7D32' : 'transparent',
            color: activeTab === 'completed' ? 'white' : '#666',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
            borderRadius: '8px 8px 0 0'
          }}
        >
          Completed
        </button>
      </div>

      {/* Transactions List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredTransactions.map(tx => (
          <TransactionCard key={tx.id} transaction={tx} />
        ))}
      </div>

      {filteredTransactions.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
          <p>No transactions found in this category.</p>
        </div>
      )}

      {/* Create Modal Placeholder */}
      {showCreateModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '2rem',
            maxWidth: '500px',
            width: '90%'
          }}>
            <h2 style={{ color: '#1B5E20', marginBottom: '1rem' }}>Create Escrow Transaction</h2>
            <form onSubmit={(e) => { e.preventDefault(); setShowCreateModal(false); }}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                  Counterparty Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+256 7XX XXX XXX"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '2px solid #C8E6C9'
                  }}
                />
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                  Payment Method
                </label>
                <select style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: '2px solid #C8E6C9'
                }}>
                  <option>MTN MoMo</option>
                  <option>Airtel Money</option>
                </select>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                  Amount (UGX)
                </label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '2px solid #C8E6C9'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  style={{
                    flex: 1,
                    padding: '0.75rem',
                    backgroundColor: '#f5f5f5',
                    color: '#333',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '0.75rem',
                    backgroundColor: '#2E7D32',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Proceed to Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

interface TransactionCardProps {
  transaction: EscrowTransaction
}

const TransactionCard = ({ transaction }: TransactionCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#FF9800'
      case 'in-escrow': return '#2196F3'
      case 'delivered': return '#9C27B0'
      case 'completed': return '#2E7D32'
      case 'disputed': return '#F44336'
      default: return '#666'
    }
  }

  const isSeller = transaction.seller === 'You'

  return (
    <div style={{
      border: '2px solid #C8E6C9',
      borderRadius: '12px',
      padding: '1.5rem',
      backgroundColor: 'white'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span style={{ 
              fontSize: '0.8rem', 
              backgroundColor: getStatusColor(transaction.status),
              color: 'white',
              padding: '0.25rem 0.75rem',
              borderRadius: '12px',
              fontWeight: 'bold'
            }}>
              {transaction.status.toUpperCase()}
            </span>
            <span style={{ color: '#666', fontSize: '0.9rem' }}>{transaction.id}</span>
          </div>
          
          <h3 style={{ color: '#1B5E20', margin: '0.5rem 0' }}>{transaction.product}</h3>
          
          <p style={{ color: '#666', fontSize: '0.9rem' }}>
            {isSeller ? '👤 Buyer:' : '👤 Seller:'} {isSeller ? transaction.buyer : transaction.seller}
          </p>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>
            💳 {transaction.paymentMethod} • 📅 {transaction.createdAt}
          </p>
        </div>
        
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2E7D32' }}>
            UGX {transaction.amount.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.25rem' }}>
            Escrow Fee (2%): UGX {(transaction.amount * 0.02).toLocaleString()}
          </div>
          
          {transaction.status === 'in-escrow' && !isSeller && (
            <button style={{
              marginTop: '0.5rem',
              padding: '0.5rem 1rem',
              backgroundColor: '#2E7D32',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}>
              Confirm Delivery
            </button>
          )}
          
          {transaction.status === 'delivered' && isSeller && (
            <button style={{
              marginTop: '0.5rem',
              padding: '0.5rem 1rem',
              backgroundColor: '#FF9800',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}>
              Awaiting Confirmation
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default EscrowPage
