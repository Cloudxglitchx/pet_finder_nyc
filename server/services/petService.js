const NodeCache = require('node-cache');

// Cache search results for 10 minutes
const cache = new NodeCache({ stdTTL: 600 });

/**
 * Pet Service - Business logic for pet search and filtering
 */
class PetService {
  constructor(authManager) {
    this.authManager = authManager;
  }

  /**
   * Search for pets based on quiz answers
   */
  async searchPets(quizAnswers) {
    const cacheKey = JSON.stringify(quizAnswers);
    
    // Check cache first
    const cachedResult = cache.get(cacheKey);
    if (cachedResult) {
      console.log('[PetService] Returning cached results');
      return cachedResult;
    }

    // Build API query parameters from quiz answers
    const params = this.buildSearchParams(quizAnswers);
    
    console.log('[PetService] Searching pets with params:', params);

    try {
      const data = await this.authManager.makeAuthenticatedRequest('/animals', params);
      
      // Cache the results
      cache.set(cacheKey, data);
      
      return data;
    } catch (error) {
      console.error('[PetService] Search failed:', error.response?.data || error.message);
      throw new Error('Failed to search pets');
    }
  }

  /**
   * Get a specific pet by ID
   */
  async getPetById(petId) {
    try {
      const data = await this.authManager.makeAuthenticatedRequest(`/animals/${petId}`);
      return data;
    } catch (error) {
      console.error('[PetService] Failed to get pet:', error.response?.data || error.message);
      throw new Error('Failed to get pet details');
    }
  }

  /**
   * Build Petfinder API search parameters from quiz answers
   */
  buildSearchParams(answers) {
    const params = {
      location: 'New York, NY',
      distance: 50, // 50 miles radius
      limit: 100,
      status: 'adoptable'
    };

    // Species (dog or cat)
    if (answers.species) {
      params.type = answers.species;
    }

    // Size (small, medium, large, xlarge)
    if (answers.size) {
      params.size = answers.size;
    }

    // Age (baby, young, adult, senior)
    if (answers.age) {
      params.age = answers.age;
    }

    // Gender
    if (answers.gender) {
      params.gender = answers.gender;
    }

    // Good with children
    if (answers.good_with_children !== undefined) {
      params.good_with_children = answers.good_with_children;
    }

    // Good with dogs
    if (answers.good_with_dogs !== undefined) {
      params.good_with_dogs = answers.good_with_dogs;
    }

    // Good with cats
    if (answers.good_with_cats !== undefined) {
      params.good_with_cats = answers.good_with_cats;
    }

    return params;
  }

  /**
   * Get available animal types
   */
  async getAnimalTypes() {
    try {
      const data = await this.authManager.makeAuthenticatedRequest('/types');
      return data;
    } catch (error) {
      console.error('[PetService] Failed to get types:', error.response?.data || error.message);
      throw new Error('Failed to get animal types');
    }
  }
}

module.exports = PetService;
