import { useState, useMemo } from 'react';

/**
 * Custom hook for searching through data arrays
 * 
 * @param data - The source data array to search within
 * @param searchableFields - Optional array of field keys to limit search to specific fields
 * @returns Search state and filtered data
 */
export function useDataSearch<T extends Record<string, any>>(
  data: T[],
  searchableFields: (keyof T)[] = []
) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return data;
    
    const lowerSearchTerm = searchTerm.toLowerCase();
    return data.filter(item => {
      if (searchableFields.length) {
        // Search only in specified fields
        return searchableFields.some(field => {
          const value = item[field];
          return value && String(value).toLowerCase().includes(lowerSearchTerm);
        });
      } else {
        // Search across all fields
        return Object.values(item).some(
          value => value && String(value).toLowerCase().includes(lowerSearchTerm)
        );
      }
    });
  }, [data, searchTerm, searchableFields]);
  
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };
  
  return {
    searchTerm,
    setSearchTerm,
    filteredData,
    handleSearchChange,
    resultCount: filteredData.length
  };
}