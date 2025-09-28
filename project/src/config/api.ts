// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  OPENAI_API_KEY: import.meta.env.VITE_OPENAI_API_KEY,
  GOOGLE_CLOUD_API_KEY: import.meta.env.VITE_GOOGLE_CLOUD_API_KEY,
  AZURE_SPEECH_KEY: import.meta.env.VITE_AZURE_SPEECH_KEY,
  AZURE_SPEECH_REGION: import.meta.env.VITE_AZURE_SPEECH_REGION,
  MEDICAL_API_KEY: import.meta.env.VITE_MEDICAL_API_KEY,
};

// API Headers
export const getAuthHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
});

export const getMultipartHeaders = () => ({
  'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
});