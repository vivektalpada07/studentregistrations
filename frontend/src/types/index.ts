// types/index.ts
// Shared TypeScript interfaces used across the application

/**
 * Represents a student registration form payload
 */
export interface RegisterFormData {
  name: string;
  email: string;
  contactNumber: string;
  gender: 'Male' | 'Female' | 'Other';
  password: string;
  confirmPassword: string;
}

/**
 * Represents a student login form payload
 */
export interface LoginFormData {
  email: string;
  password: string;
}

/**
 * API response structure returned after login
 */
export interface AuthResponse {
  token: string;
  student: {
    id: string;
    name: string;
    email: string;
  };
}

/**
 * Generic API error shape
 */
export interface ApiError {
  message: string;
}
