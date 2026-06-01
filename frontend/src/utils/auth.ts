// utils/auth.ts
// JWT Authentication utility functions
// Handles storing, retrieving, and validating the JWT token in localStorage

const TOKEN_KEY = 'school_jwt_token';
const USER_KEY = 'school_user';

/**
 * Save JWT token to localStorage
 * @param token - JWT token string received from backend
 */
export const saveToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token);
};

/**
 * Retrieve JWT token from localStorage
 * @returns JWT token string or null if not found
 */
export const getToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

/**
 * Remove JWT token from localStorage (logout)
 */
export const removeToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

/**
 * Check if a JWT token exists and is not expired
 * @returns true if token is valid, false otherwise
 */
export const isAuthenticated = (): boolean => {
  const token = getToken();
  if (!token) return false;

  try {
    // Decode payload from JWT (base64 second segment)
    const payload = JSON.parse(atob(token.split('.')[1]));
    // Compare expiry timestamp with current time
    const isExpired = payload.exp * 1000 < Date.now();
    return !isExpired;
  } catch {
    // If decoding fails, token is invalid
    return false;
  }
};

/**
 * Save logged-in user info to localStorage
 */
export const saveUser = (user: { id: string; name: string; email: string }): void => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

/**
 * Get logged-in user info from localStorage
 */
export const getUser = (): { id: string; name: string; email: string } | null => {
  const user = localStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
};
