import { authService } from '../services/api';

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value: string) => void;
  reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });

  failedQueue = [];
};

export const fetchWithAuth = async (url: string, options: RequestInit = {}): Promise<Response> => {
  const token = localStorage.getItem('token');

  const headers = {
    ...options.headers,
    Authorization: token ? `Bearer ${token}` : '',
  };

  let response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({
          resolve: (newToken: string) => {
            const newHeaders = {
              ...options.headers,
              Authorization: `Bearer ${newToken}`,
            };
            resolve(fetch(url, { ...options, headers: newHeaders }));
          },
          reject: (err) => {
            reject(err);
          },
        });
      });
    }

    isRefreshing = true;

    try {
      const refreshToken = localStorage.getItem('refreshToken');

      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const newToken = await authService.refreshToken(refreshToken);
      localStorage.setItem('token', newToken);

      processQueue(null, newToken);

      const newHeaders = {
        ...options.headers,
        Authorization: `Bearer ${newToken}`,
      };

      response = await fetch(url, {
        ...options,
        headers: newHeaders,
      });
    } catch (error) {
      processQueue(error, null);
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      window.location.href = '/';
      throw error;
    } finally {
      isRefreshing = false;
    }
  }

  return response;
};
