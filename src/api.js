import axios from 'axios';

// Backend API endpoint
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/**
 * Main function to analyze code
 */
export async function analyzeCode(code, language = 'javascript', provider) {
  if (!code || !code.trim()) {
    throw new Error('Please provide code to analyze');
  }

  try {
    const response = await axios.post(`${API_URL}/api/review`, {
      code,
      language,
      provider,
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      // API error from backend
      const status = error.response.status;
      const message = error.response.data?.error || error.message;
      
      if (status === 401) {
        throw new Error('Invalid API key. Please check your .env configuration.');
      } else if (status === 429) {
        throw new Error(
          message ||
          'The AI service is currently rate limited or unavailable. Please wait a minute and try again. If this keeps happening, try switching to a different AI provider in your .env file or contact support.'
        );
      } else {
        throw new Error(message || 'An error occurred during code analysis');
      }
    } else if (error.request) {
      // Network error - backend not running
      throw new Error('Cannot connect to backend server. Make sure the server is running on port 3001.');
    } else {
      // Other error
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
}

export default analyzeCode;
