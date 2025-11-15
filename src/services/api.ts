// Placeholder API service for backend communication

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const apiService = {
  // Auth endpoints
  async login(email: string, password: string) {
    // Placeholder - will connect to backend
    return { token: 'mock-token', user: { id: '1', email, name: 'User' } };
  },

  async register(email: string, password: string, name: string) {
    // Placeholder - will connect to backend
    return { token: 'mock-token', user: { id: '1', email, name } };
  },

  // Financial data endpoints
  async getFinancialData() {
    // Placeholder - will connect to backend
    return {
      totalDebt: 0,
      monthlyIncome: 0,
      monthlyExpenses: 0,
    };
  },

  async updateFinancialData(data: any) {
    // Placeholder - will connect to backend
    return { success: true, data };
  },
};
