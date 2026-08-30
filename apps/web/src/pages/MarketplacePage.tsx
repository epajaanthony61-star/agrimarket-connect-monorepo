import { useState } from 'react'

interface Product {
  id: number
  name: string
  farmer: string
  location: string
  price: number
  unit: string
  quantity: number
  image: string
  category: string
}

const sampleProducts: Product[] = [
  { id: 1, name: 'Fresh Tomatoes', farmer: 'John M.', location: 'Mukono', price: 2500, unit: 'kg', quantity: 100, image: '🍅', category: 'Vegetables' },
  { id: 2, name: 'Matooke (Green Bananas)', farmer: 'Sarah K.', location: 'Mbarara', price: 1800, unit: 'bunch', quantity: 50, image: '🍌', category: 'Fruits' },
  { id: 3, name: 'Irish Potatoes', farmer: 'David O.', location: 'Kabale', price: 2800, unit: 'kg', quantity: 200, image: '🥔', category: 'Vegetables' },
  { id: 4, name: 'Onions', farmer: 'Grace N.', location: 'Gulu', price: 3200, unit: 'kg', quantity: 80, image: '🧅', category: 'Vegetables' },
  { id: 5, name: 'Cabbage', farmer: 'Peter L.', location: 'Masaka', price: 1500, unit: 'head', quantity: 60, image: '🥬', category: 'Vegetables' },
  { id: 6, name: 'Maize Flour', farmer: 'Mary A.', location: 'Soroti', price: 3500, unit: 'kg', quantity: 150, image: '🌽', category: 'Grains' },
]

const MarketplacePage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('name')

  const categories = ['All', 'Vegetables', 'Fruits', 'Grains', 'Legumes', 'Dairy']

  const filteredProducts = sampleProducts
    .filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.farmer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.location.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(product => selectedCategory === 'All' || product.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      return 0
    })

  return (
    <div>
      <h1 style={{ color: '#1B5E20', marginBottom: '1rem' }}>Marketplace</h1>
      
      {/* Filters */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        marginBottom: '2rem',
        flexWrap: 'wrap',
        alignItems: 'center'
      }}>
        <input
          type="text"
          placeholder="Search products, farmers, locations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '0.75rem',
            borderRadius: '8px',
            border: '2px solid #C8E6C9',
            flex: '1',
            minWidth: '250px'
          }}
        />
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: '0.75rem',
            borderRadius: '8px',
            border: '2px solid #C8E6C9',
            backgroundColor: 'white'
          }}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            padding: '0.75rem',
            borderRadius: '8px',
            border: '2px solid #C8E6C9',
            backgroundColor: 'white'
          }}
        >
          <option value="name">Sort by Name</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {/* Products Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '1.5rem' 
      }}>
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
          <p style={{ fontSize: '1.2rem' }}>No products found matching your criteria.</p>
          <p>Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  )
}

interface ProductCardProps {
  product: Product
}

const ProductCard = ({ product }: ProductCardProps) => (
  <div style={{
    border: '2px solid #C8E6C9',
    borderRadius: '12px',
    overflow: 'hidden',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'pointer'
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
    <div style={{
      height: '200px',
      backgroundColor: '#E8F5E9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '5rem'
    }}>
      {product.image}
    </div>
    
    <div style={{ padding: '1rem' }}>
      <span style={{
        backgroundColor: '#2E7D32',
        color: 'white',
        padding: '0.25rem 0.5rem',
        borderRadius: '4px',
        fontSize: '0.8rem'
      }}>
        {product.category}
      </span>
      
      <h3 style={{ color: '#1B5E20', margin: '0.5rem 0' }}>{product.name}</h3>
      
      <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
        👨‍🌾 {product.farmer} • 📍 {product.location}
      </p>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginTop: '1rem'
      }}>
        <span style={{ 
          fontSize: '1.5rem', 
          fontWeight: 'bold', 
          color: '#2E7D32' 
        }}>
          UGX {product.price.toLocaleString()}/{product.unit}
        </span>
        <span style={{ color: '#666', fontSize: '0.9rem' }}>
          {product.quantity} {product.unit}s available
        </span>
      </div>
      
      <button style={{
        width: '100%',
        padding: '0.75rem',
        marginTop: '1rem',
        backgroundColor: '#2E7D32',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '1rem'
      }}>
        Contact Farmer
      </button>
    </div>
  </div>
)

export default MarketplacePage
