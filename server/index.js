require('dotenv').config();
const express = require('express');
const cors = require('cors');
const PetfinderAuthManager = require('./auth/PetfinderAuthManager');
const PetService = require('./services/petService');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Petfinder Authentication Manager
const petfinderAuth = new PetfinderAuthManager(
  process.env.PETFINDER_API_KEY,
  process.env.PETFINDER_API_SECRET
);

// Initialize Pet Service
const petService = new PetService(petfinderAuth);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Pet Finder NYC API is running' });
});

// Search pets based on quiz answers
app.post('/api/pets/search', async (req, res) => {
  try {
    const quizAnswers = req.body;
    const results = await petService.searchPets(quizAnswers);
    res.json(results);
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ 
      error: 'Failed to search pets',
      message: error.message 
    });
  }
});

// Get specific pet details
app.get('/api/pets/:id', async (req, res) => {
  try {
    const petId = req.params.id;
    const pet = await petService.getPetById(petId);
    res.json(pet);
  } catch (error) {
    console.error('Get pet error:', error);
    res.status(500).json({ 
      error: 'Failed to get pet details',
      message: error.message 
    });
  }
});

// Get available animal types
app.get('/api/types', async (req, res) => {
  try {
    const types = await petService.getAnimalTypes();
    res.json(types);
  } catch (error) {
    console.error('Get types error:', error);
    res.status(500).json({ 
      error: 'Failed to get animal types',
      message: error.message 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🐾 Pet Finder NYC Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
  
  // Validate environment variables
  if (!process.env.PETFINDER_API_KEY || !process.env.PETFINDER_API_SECRET) {
    console.warn('\n⚠️  WARNING: Petfinder API credentials not found!');
    console.warn('Please create a .env file with PETFINDER_API_KEY and PETFINDER_API_SECRET');
    console.warn('Get your credentials at: https://www.petfinder.com/developers/\n');
  }
});
