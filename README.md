# Agrimarket Connect - Full-Stack Agricultural Marketplace

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Node Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)

## 🌾 Overview

**Agrimarket Connect** is a full-stack, offline-first agricultural marketplace designed to empower smallholder farmers and urban produce buyers across Uganda. The platform enables peer-to-peer trading with secure escrow payments, real-time market price tracking, USSD access for feature phones, and AI-powered crop pest detection.

## ✨ Key Features

### 🛒 Peer-to-Peer Marketplace
- Direct connections between farmers and buyers
- No middlemen, fair pricing for all parties
- Product listings with images, descriptions, and location-based search
- Real-time inventory management

### 💰 Secure Escrow Payments
- **MTN MoMo** and **Airtel Money** integration
- Funds held securely until delivery confirmation
- 2% escrow fee for transaction protection
- Dispute resolution system

### 📱 USSD Gateway (*165*50#)
- Accessible on ANY mobile phone (no smartphone required)
- Full marketplace functionality via USSD menus
- Check market prices, create listings, manage orders
- Works offline and in low-connectivity areas

### 📊 Real-Time Market Prices
- Live price tickers from **Owino Market** and **Nakasero Market**
- Historical price tracking and trends
- Price change indicators (24h, 7d)
- SMS/USSD price alerts

### 🔍 AI Pest Detection
- Image-based crop disease and pest identification
- Treatment recommendations and prevention tips
- Support for common Ugandan crop pests:
  - Fall Armyworm
  - Aphids
  - Bean Fly
  - Banana Weevil
  - And more...

### 🌐 Offline-First Design
- Progressive Web App (PWA) with service workers
- Local data persistence using IndexedDB (Dexie.js)
- Automatic sync when connection restored
- Works in low-bandwidth environments

## 🏗️ Architecture

```
agrimarket-connect/
├── apps/
│   ├── web/              # React PWA (offline-first)
│   ├── mobile/           # React Native app (future)
│   └── ussd/             # USSD gateway service
├── packages/
│   ├── ui/               # Shared UI components
│   ├── shared/           # Shared types and utilities
│   └── api-client/       # API client library
├── services/
│   ├── backend/          # Node.js/Express API
│   ├── price-scraper/    # Market price scraper
│   └── ai-detection/     # Python AI pest detection
└── infrastructure/
    ├── docker/           # Docker configurations
    └── k8s/              # Kubernetes manifests
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Python 3.8+ (for AI service)
- PostgreSQL 14+
- Redis 6+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/agrimarket-connect.git
cd agrimarket-connect

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Start development servers
npm run dev
```

### Environment Variables

```env
# Backend
DATABASE_URL=postgresql://user:password@localhost:5432/agrimarket
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
PORT=5000

# Mobile Money APIs
MTN_MOMO_API_KEY=your-mtn-key
MTN_MOMO_SUBSCRIPTION_KEY=your-mtn-sub-key
AIRTEL_MONEY_API_KEY=your-airtel-key

# AI Service
AI_SERVICE_URL=http://localhost:8000
HUGGINGFACE_API_KEY=your-hf-key

# Frontend
VITE_API_URL=http://localhost:5000/api/v1
```

## 📱 Usage

### Web Application

Access the web application at `http://localhost:3000` after starting the development server.

### USSD Code

Dial `*165*50#` from any MTN or Airtel phone in Uganda.

### API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/v1/markets` | Get all markets |
| `GET /api/v1/markets/:id/prices` | Get market prices |
| `POST /api/v1/escrow/create` | Create escrow transaction |
| `POST /api/v1/pest-detection/analyze` | Analyze crop image |
| `POST /api/v1/ussd/session` | Handle USSD session |

## 🧪 Testing

```bash
# Run all tests
npm test

# Test specific service
npm test --workspace=services/backend

# Run with coverage
npm test -- --coverage
```

## 📦 Deployment

### Docker

```bash
# Build all containers
docker-compose build

# Start services
docker-compose up -d
```

### Kubernetes

```bash
# Apply manifests
kubectl apply -f infrastructure/k8s/

# Check status
kubectl get pods -n agrimarket
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

Built with ❤️ by the Agrimarket Connect Team

## 📞 Support

- USSD: Dial `*165*50#`
- Phone: +256 700 000 000
- Email: support@agrimarket.connect

---

**Empowering smallholder farmers across Uganda through technology.** 🌾🇺🇬
