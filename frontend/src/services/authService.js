import { fetchApi } from './api';

export const authService = {
  async signup(userData) {
    return await fetchApi('/auth/signup', { method: 'POST', body: userData });
  },

  async login(credentials) {
    return await fetchApi('/auth/login', { method: 'POST', body: credentials });
  },

  async googleLogin(googlePayload) {
    return await fetchApi('/auth/google', { method: 'POST', body: googlePayload });
  },

  async logout() {
    return await fetchApi('/auth/logout', { method: 'POST' });
  },

  async forgotPassword(email) {
    return await fetchApi('/auth/forgot-password', { method: 'POST', body: { email } });
  },

  async getProfile() {
    return await fetchApi('/auth/profile', { method: 'GET' });
  },

  async updateProfile(profileData) {
    return await fetchApi('/auth/profile', { method: 'PUT', body: profileData });
  }
};
