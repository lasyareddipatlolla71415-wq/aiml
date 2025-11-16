// Mock API for authentication
export const authAPI = {
  async signUp(userData: { name: string; email: string; password: string }) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock response
    return {
      success: true,
      user: {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        createdAt: new Date().toISOString()
      },
      token: 'mock-jwt-token-' + Date.now()
    };
  },

  async signIn(credentials: { email: string; password: string }) {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      success: true,
      user: {
        id: '12345',
        email: credentials.email,
        lastLogin: new Date().toISOString()
      },
      token: 'mock-jwt-token-' + Date.now()
    };
  },

  async verifyMFA(code: string) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      success: code === '123456',
      message: code === '123456' ? 'MFA verified' : 'Invalid code'
    };
  }
};