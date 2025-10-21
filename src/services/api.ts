const API_BASE_URL = 'http://localhost:7002/todo';

interface LoginCredentials {
  username: string;
  password: string;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
}

interface RegisterResponse {
  id: number;
  name: string;
  email: string;
  password: string;
}

export const authService = {
  login: async (credentials: LoginCredentials): Promise<{ token: string; refreshToken: string }> => {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    const data: LoginResponse = await response.json();
    const refreshToken = response.headers.get('X-Refresh-Token');

    if (!refreshToken) {
      throw new Error('Refresh token not received');
    }

    return {
      token: data.token,
      refreshToken,
    };
  },

  register: async (userData: RegisterData): Promise<RegisterResponse> => {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error('Registration failed');
    }

    return response.json();
  },

  refreshToken: async (refreshToken: string): Promise<string> => {
    const response = await fetch(`${API_BASE_URL}/refresh`, {
      method: 'POST',
      headers: {
        'X-Refresh-Token': refreshToken,
      },
    });

    if (!response.ok) {
      throw new Error('Token refresh failed');
    }

    const data: LoginResponse = await response.json();
    return data.token;
  },
};
