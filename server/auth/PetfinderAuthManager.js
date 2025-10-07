const axios = require('axios');

/**
 * Centralized Authentication Manager for Petfinder API
 * 
 * This class handles:
 * - OAuth 2.0 token acquisition
 * - Automatic token refresh before expiration
 * - Token caching to minimize API calls
 * - Error handling and retry logic
 */
class PetfinderAuthManager {
  constructor(apiKey, apiSecret) {
    this.apiKey = apiKey;
    this.apiSecret = apiSecret;
    this.tokenEndpoint = 'https://api.petfinder.com/v2/oauth2/token';
    
    // Token storage
    this.accessToken = null;
    this.tokenExpiry = null;
    
    // Buffer time before token expires (5 minutes)
    this.expiryBuffer = 5 * 60 * 1000;
  }

  /**
   * Check if the current token is valid and not expired
   */
  isTokenValid() {
    if (!this.accessToken || !this.tokenExpiry) {
      return false;
    }
    
    // Check if token expires within the buffer time
    const now = Date.now();
    return now < (this.tokenExpiry - this.expiryBuffer);
  }

  /**
   * Acquire a new access token from Petfinder API
   */
  async acquireToken() {
    try {
      console.log('[PetfinderAuth] Acquiring new access token...');
      
      const response = await axios.post(this.tokenEndpoint, {
        grant_type: 'client_credentials',
        client_id: this.apiKey,
        client_secret: this.apiSecret
      });

      this.accessToken = response.data.access_token;
      
      // Calculate expiry time (token expires in seconds, convert to ms)
      const expiresIn = response.data.expires_in * 1000;
      this.tokenExpiry = Date.now() + expiresIn;
      
      console.log(`[PetfinderAuth] Token acquired successfully. Expires in ${response.data.expires_in} seconds`);
      
      return this.accessToken;
    } catch (error) {
      console.error('[PetfinderAuth] Failed to acquire token:', error.response?.data || error.message);
      throw new Error('Failed to authenticate with Petfinder API');
    }
  }

  /**
   * Get a valid access token (acquires new one if needed)
   */
  async getValidToken() {
    if (!this.isTokenValid()) {
      await this.acquireToken();
    }
    return this.accessToken;
  }

  /**
   * Make an authenticated request to Petfinder API
   * Automatically handles token refresh
   */
  async makeAuthenticatedRequest(endpoint, params = {}) {
    try {
      const token = await this.getValidToken();
      
      const response = await axios.get(`https://api.petfinder.com/v2${endpoint}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        },
        params
      });

      return response.data;
    } catch (error) {
      // If token is invalid, try refreshing once
      if (error.response?.status === 401) {
        console.log('[PetfinderAuth] Token invalid, refreshing...');
        this.accessToken = null; // Force token refresh
        
        const token = await this.getValidToken();
        const response = await axios.get(`https://api.petfinder.com/v2${endpoint}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          },
          params
        });
        
        return response.data;
      }
      
      throw error;
    }
  }

  /**
   * Clear stored token (useful for testing or manual refresh)
   */
  clearToken() {
    this.accessToken = null;
    this.tokenExpiry = null;
    console.log('[PetfinderAuth] Token cleared');
  }
}

module.exports = PetfinderAuthManager;
