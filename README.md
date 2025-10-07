# 🐾 Pet Finder NYC

A modern web application that helps New Yorkers find their perfect furry friend from local shelters using an interactive personality quiz.

## ✨ Features

- **Interactive Personality Quiz**: Answer questions about your lifestyle and preferences
- **Smart Matching**: Automatically filters pets based on your answers
- **Live Petfinder API Integration**: Real-time data from adoptable pets in NYC shelters
- **Beautiful UI**: Modern, responsive design with TailwindCSS
- **Centralized Authentication Manager**: Demonstrates secure API authentication handling

## 🏗️ Architecture

### Backend (Node.js + Express)
- **PetfinderAuthManager**: Centralized OAuth 2.0 authentication manager
  - Automatic token acquisition and refresh
  - Token caching to minimize API calls
  - Retry logic for failed requests
- **PetService**: Business logic for pet search and filtering
- **Result Caching**: 10-minute cache for search results

### Frontend (React + Vite)
- **Quiz Component**: Multi-step personality questionnaire
- **Pet Results**: Grid display of matching pets
- **Pet Cards**: Detailed pet information with photos

## 🔐 Authentication Manager Highlights

The `PetfinderAuthManager` class demonstrates best practices for managing API authentication:

```javascript
// Automatic token refresh before expiration
async getValidToken() {
  if (!this.isTokenValid()) {
    await this.acquireToken();
  }
  return this.accessToken;
}

// Authenticated requests with automatic retry
async makeAuthenticatedRequest(endpoint, params) {
  const token = await this.getValidToken();
  // Makes request with Bearer token
  // Automatically retries on 401 errors
}
```

**Key Features:**
- ✅ OAuth 2.0 client credentials flow
- ✅ Automatic token refresh with expiry buffer
- ✅ Token caching to reduce API calls
- ✅ Retry logic for authentication failures
- ✅ Centralized error handling
- ✅ Environment-based configuration

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Petfinder API credentials ([Get them here](https://www.petfinder.com/developers/))

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd /Users/warrenanderson/CascadeProjects/pet-finder-nyc
   ```

2. **Install dependencies:**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Petfinder API credentials:
   ```
   PETFINDER_API_KEY=your_api_key_here
   PETFINDER_API_SECRET=your_api_secret_here
   PORT=3001
   ```

4. **Run the application:**
   ```bash
   npm run dev
   ```

   This starts both the backend (port 3001) and frontend (port 5173).

5. **Open your browser:**
   ```
   http://localhost:5173
   ```

## 📁 Project Structure

```
pet-finder-nyc/
├── server/
│   ├── auth/
│   │   └── PetfinderAuthManager.js    # OAuth 2.0 authentication manager
│   ├── services/
│   │   └── petService.js              # Pet search business logic
│   └── index.js                       # Express server
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Quiz.jsx               # Personality quiz
│   │   │   ├── PetResults.jsx         # Results display
│   │   │   └── PetCard.jsx            # Individual pet card
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
├── package.json
└── README.md
```

## 🎯 How It Works

### 1. Quiz Flow
The user answers 6 questions:
- Pet type (dog/cat)
- Living space size
- Preferred age range
- Children at home
- Other dogs at home
- Other cats at home

### 2. API Query Construction
Quiz answers map to Petfinder API parameters:
```javascript
{
  species: 'dog',              // from quiz
  size: 'small',               // from quiz
  age: 'young',                // from quiz
  good_with_children: true,    // from quiz
  location: 'New York, NY',    // hardcoded
  distance: 50,                // 50 mile radius
  status: 'adoptable'          // only adoptable pets
}
```

### 3. Authentication Flow
```
Client Request → Express Server → PetfinderAuthManager
                                        ↓
                                  Check Token Valid?
                                        ↓
                                   Yes → Use Token
                                   No  → Acquire New Token
                                        ↓
                                  Make API Request
                                        ↓
                                  Return Results
```

### 4. Results Display
- Grid of matching pets with photos
- Pet details (age, size, gender, breed)
- Compatibility tags (good with kids, dogs, cats)
- Direct links to adoption pages

## 🔧 API Endpoints

### Backend API
- `GET /api/health` - Health check
- `POST /api/pets/search` - Search pets based on quiz answers
- `GET /api/pets/:id` - Get specific pet details
- `GET /api/types` - Get available animal types

## 🎨 Tech Stack

**Frontend:**
- React 18
- Vite
- TailwindCSS
- Lucide React (icons)
- Axios

**Backend:**
- Node.js
- Express
- Axios
- node-cache
- dotenv

## 🔒 Security Best Practices

1. **No Hardcoded Credentials**: API keys stored in `.env` file
2. **Environment Variables**: Sensitive data never committed to git
3. **Token Caching**: Minimizes API calls and exposure
4. **Server-Side Auth**: API credentials never exposed to client
5. **CORS Protection**: Configured for specific origins

## 🌟 Extending to Multiple APIs

This authentication manager pattern can be extended to handle multiple APIs:

```javascript
// Example: Managing multiple API authentications
class MultiAPIAuthManager {
  constructor() {
    this.petfinderAuth = new PetfinderAuthManager(...)
    this.googleAuth = new GoogleAuthManager(...)
    this.stripeAuth = new StripeAuthManager(...)
  }
  
  async makeRequest(service, endpoint, params) {
    switch(service) {
      case 'petfinder':
        return this.petfinderAuth.makeAuthenticatedRequest(endpoint, params)
      case 'google':
        return this.googleAuth.makeAuthenticatedRequest(endpoint, params)
      // ... more services
    }
  }
}
```

## 📝 License

MIT

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

Made with ❤️ for NYC pet lovers
