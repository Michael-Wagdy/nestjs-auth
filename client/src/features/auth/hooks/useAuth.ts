import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../../../lib/api-client';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Check auth status on initial load
  useEffect(() => {
    const token = localStorage.getItem('token');
    const isTokenValid = !!token;
    
    // If no token, we're definitely not authenticated
    if (!isTokenValid) {
      setIsAuthenticated(false);
      setIsLoading(false);
      return;
    }
    
    // If we have a token, we'll let the useUserProfile hook validate it
    // by making a profile request
    setIsAuthenticated(true);
    setIsLoading(false);
  }, []);
 
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { data } = await apiClient.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('refreshToken', data.refreshToken);

      
      setIsAuthenticated(true);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      console.error('Login failed:', error);
      throw error; // Re-throw to handle in the component
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    try {
      await apiClient.post('/auth/signup', { email, password, name });
      await login(email, password); // Automatically log in after signup
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    navigate('/login', { replace: true });
  };

  return { isAuthenticated, isLoading, login, signup, logout };
};
