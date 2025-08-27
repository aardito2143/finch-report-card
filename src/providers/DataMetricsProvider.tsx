import React, { createContext, useContext, useMemo, ReactNode } from 'react';
import { calculateDataQualityMetrics, ColumnMetric } from '../utils/dataQualityUtils';

interface DataMetricsContextType {
  metrics: ColumnMetric[];
  rawHeaders: string[];
  summaryData: Record<string, any>[];
}

const DataMetricsContext = createContext<DataMetricsContextType | null>(null);

/**
 * Hook to access data metrics context
 */
export const useDataMetrics = () => {
  const context = useContext(DataMetricsContext);
  if (!context) {
    throw new Error('useDataMetrics must be used within a DataMetricsProvider');
  }
  return context;
};

interface DataMetricsProviderProps {
  children: ReactNode;
  summaryData: Record<string, any>[];
  rawHeaders: string[];
}

/**
 * Provider component that calculates and provides data quality metrics
 */
export const DataMetricsProvider: React.FC<DataMetricsProviderProps> = ({
  children,
  summaryData,
  rawHeaders
}) => {
  const metrics = useMemo(() => {
    return calculateDataQualityMetrics(summaryData, rawHeaders);
  }, [summaryData, rawHeaders]);

  return (
    <DataMetricsContext.Provider value={{ metrics, rawHeaders, summaryData }}>
      {children}
    </DataMetricsContext.Provider>
  );
};