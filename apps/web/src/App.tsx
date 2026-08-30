import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import MarketplacePage from './pages/MarketplacePage'
import ProductDetailPage from './pages/ProductDetailPage'
import ListingsPage from './pages/ListingsPage'
import EscrowPage from './pages/EscrowPage'
import PestDetectionPage from './pages/PestDetectionPage'
import USSDPage from './pages/USSDPage'
import ProfilePage from './pages/ProfilePage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 3,
      refetchOnWindowFocus: false
    }
  }
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="marketplace" element={<MarketplacePage />} />
            <Route path="product/:id" element={<ProductDetailPage />} />
            <Route path="listings" element={<ListingsPage />} />
            <Route path="escrow" element={<EscrowPage />} />
            <Route path="pest-detection" element={<PestDetectionPage />} />
            <Route path="ussd" element={<USSDPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
