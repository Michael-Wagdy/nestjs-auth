import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '../../../lib/api-client';

let cachedProfile: any = null;
let isFetching = false;

interface UserProfile {
  name: string;
  email: string;
}

export const useUserProfile = () => {
  const [user, setUser] = useState<UserProfile | null>(cachedProfile);
  const [isLoading, setIsLoading] = useState(!cachedProfile);
  const [error, setError] = useState<Error | null>(null);

  const fetchProfile = useCallback(async () => {
    if (isFetching) return;
    
      if (cachedProfile) {
      setUser(cachedProfile);
      return cachedProfile;
    }

    try {
      isFetching = true;
      setIsLoading(true);
      setError(null);
      
      const { data } = await apiClient.get<UserProfile>('/profile');
      
      cachedProfile = data;
      setUser(data);
      return data;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch profile');
      setError(error);
      throw error;
    } finally {
      isFetching = false;
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!cachedProfile) {
      fetchProfile();
    }
  }, [fetchProfile]);

  const refreshProfile = useCallback(async () => {
    cachedProfile = null;
    return fetchProfile();
  }, [fetchProfile]);
  
  return { 
    user, 
    isLoading, 
    error,
    refreshProfile 
  };
};
