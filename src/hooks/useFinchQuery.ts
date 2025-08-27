import { useQuery } from '@tanstack/react-query';
import { fetchFinchData } from '../services/finchService';
import { FinchData } from '../types';
import { handleApiError } from '../utils/errorUtils';

/**
 * Hook for fetching and caching Finch API data
 */
export function useFinchData(token: string | null) {
  return useQuery({
    queryKey: ['finchData', token],
    queryFn: async () => {
      if (!token) {
        throw new Error('No token provided');
      }
      try {
        return await fetchFinchData(token);
      } catch (error) {
        throw handleApiError(error);
      }
    },
    enabled: !!token,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes (previously cacheTime)
  });
}

/**
 * Hook for fetching batch individual data
 */
export function useBatchIndividualData(token: string | null, individualIds: string[]) {
  return useQuery({
    queryKey: ['batchIndividual', token, individualIds],
    queryFn: async () => {
      if (!token || !individualIds.length) {
        return [];
      }
      
      const { fetchBatchIndividualData } = await import('../services/endpoints/individualService');
      return fetchBatchIndividualData(token, individualIds);
    },
    enabled: !!token && individualIds.length > 0,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000, // Add gcTime property
  });
}

/**
 * Hook for fetching batch employment data
 */
export function useBatchEmploymentData(token: string | null, individualIds: string[]) {
  return useQuery({
    queryKey: ['batchEmployment', token, individualIds],
    queryFn: async () => {
      if (!token || !individualIds.length) {
        return [];
      }
      
      const { fetchBatchEmploymentData } = await import('../services/endpoints/employmentService');
      return fetchBatchEmploymentData(token, individualIds);
    },
    enabled: !!token && individualIds.length > 0,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000, // Add gcTime property
  });
}