const API_BASE_URL = 'http://localhost:5000';

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/api/auth/login`,
  REGISTER: `${API_BASE_URL}/api/auth/register`,
  FORGOT_PASSWORD: `${API_BASE_URL}/api/auth/forgot-password`,
  RESET_PASSWORD: `${API_BASE_URL}/api/auth/reset-password`,
  GET_USER_PROFILE: `${API_BASE_URL}/api/auth/profile`,
  UPDATE_USER_PROFILE: `${API_BASE_URL}/api/auth/profile/update`,
};
