import { useState, useEffect } from 'react';
import { apiClient } from '../../../lib/api-client';

interface UseFetchOptions {
  skip?: boolean; // Skip the initial fetch
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
}

export const useFetch = <T = any>(
  url: string, 
  options: UseFetchOptions = {}
) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { skip = false, onSuccess, onError } = options;

  const fetchData = async () => {
    if (skip) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.get<T>(url);
      setData(response.data);
      onSuccess?.(response.data);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch data');
      setError(error);
      onError?.(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url, skip]);

  return { 
    data, 
    loading, 
    error, 
    refetch: fetchData 
  };
};

export default useFetch;
