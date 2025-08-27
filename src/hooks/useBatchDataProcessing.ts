import { useState, useEffect, useMemo } from 'react';
import { getDisplayNameForField } from '../utils/dataFormatters';
import { calculateDataQualityMetrics } from '../utils/dataQualityUtils';

export function useBatchDataProcessing<T>(
  batchData: T[],
  keyField: string,
  priorityFields: string[],
  dataTransformer: (item: any) => Record<string, any>
) {
  const [summaryData, setSummaryData] = useState<any[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [displayHeaders, setDisplayHeaders] = useState<string[]>([]);
  const [rawHeaders, setRawHeaders] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  // Process data for display
  useEffect(() => {
    if (!batchData || !batchData.length) return;

    // Transform the raw data into display-friendly format
    const processedData = batchData
      .filter((item: any) => item.code === 200)
      .map(dataTransformer);

    setSummaryData(processedData);

    // Extract all headers, prioritizing the most important ones
    if (processedData.length > 0) {
      const allHeaders = new Set<string>();
      processedData.forEach(item => {
        Object.keys(item).forEach(key => allHeaders.add(key));
      });
      
      // Sort headers: priority headers first, then alphabetically
      const sortedHeaders = Array.from(allHeaders).sort((a, b) => {
        const aIndex = priorityFields.indexOf(a);
        const bIndex = priorityFields.indexOf(b);
        if (aIndex >= 0 && bIndex >= 0) return aIndex - bIndex;
        if (aIndex >= 0) return -1;
        if (bIndex >= 0) return 1;
        return a.localeCompare(b);
      });
      
      setRawHeaders(sortedHeaders);
      setHeaders(sortedHeaders);
      
      // Create display-friendly header names
      const formattedHeaders = sortedHeaders.map(header => 
        getDisplayNameForField(header)
      );
      
      setDisplayHeaders(formattedHeaders);
    }
  }, [batchData, dataTransformer, priorityFields]);

  // Calculate data quality metrics
  const qualityMetrics = useMemo(() => {
    return calculateDataQualityMetrics(summaryData, rawHeaders);
  }, [summaryData, rawHeaders]);

  // Filter data based on search term
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return summaryData;
    
    const lowerSearchTerm = searchTerm.toLowerCase();
    return summaryData.filter(item => {
      // Search across all fields
      return Object.values(item).some(
        value => value && value.toString().toLowerCase().includes(lowerSearchTerm)
      );
    });
  }, [summaryData, searchTerm]);

  // Handle row selection
  const handleRowClick = (row: any) => {
    setSelectedItem(row[keyField] === selectedItem?.[keyField] ? null : row);
  };

  // Handle search input change
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  return {
    summaryData,
    headers,
    displayHeaders,
    rawHeaders,
    searchTerm,
    selectedItem,
    filteredData,
    qualityMetrics,
    handleRowClick,
    handleSearchChange,
    setSearchTerm,
    setSelectedItem
  };
}