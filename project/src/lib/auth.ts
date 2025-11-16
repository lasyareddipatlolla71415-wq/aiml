// Authentication utility functions
export const authUtils = {
  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('userData') || localStorage.getItem('loginData');
    return !!(token && userData);
  },

  // Get current user data
  getCurrentUser() {
    const userData = localStorage.getItem('userData') || localStorage.getItem('loginData');
    return userData ? JSON.parse(userData) : null;
  },

  // Get auth token
  getToken(): string | null {
    return localStorage.getItem('token');
  },

  // Clear all auth data
  clearAuth(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
    localStorage.removeItem('loginData');
  },

  // Set auth data
  setAuth(user: any, token: string): void {
    localStorage.setItem('userData', JSON.stringify(user));
    localStorage.setItem('token', token);
  }
};