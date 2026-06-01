// services/api.ts
// Axios instance configured with base URL and JWT Authorization header

import axios from 'axios';
import { getToken } from '../utils/auth';
import type { RegisterFormData, LoginFormData, AuthResponse } from '../types';

// Base URL pointing to Express backend
const API_BASE_URL = 'http://localhost:5000/api';

// Create a reusable axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach JWT token to every request if present
apiClient.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Register a new student
 * @param data - Registration form data
 */
export const registerStudent = async (data: RegisterFormData): Promise<{ message: string }> => {
  const response = await apiClient.post('/auth/register', data);
  return response.data;
};

/**
 * Login a student and receive JWT token
 * @param data - Login credentials
 */
export const loginStudent = async (data: LoginFormData): Promise<AuthResponse> => {
  const response = await apiClient.post('/auth/login', data);
  return response.data;
};

export default apiClient;
