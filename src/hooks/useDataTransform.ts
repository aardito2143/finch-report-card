import { useMemo } from 'react';

/**
 * Custom hook to transform data arrays with memoization
 * 
 * @param data - The source data array to transform
 * @param transformer - Function that transforms each item
 * @param dependencyArray - Additional dependencies for memoization
 * @returns The transformed data array
 */
export function useDataTransform<T, R>(
  data: T[],
  transformer: (item: T) => R,
  dependencyArray: any[] = []
): R[] {
  return useMemo(() => {
    if (!data?.length) return [];
    return data.map(transformer);
  }, [data, transformer, ...dependencyArray]);
}