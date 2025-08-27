import { getDisplayNameForField } from './dataFormatters';

// Updated ColumnMetric interface
export interface ColumnMetric {
  name: string;               // Field name
  displayName: string;        // Display-friendly name
  field: string;              // Field identifier (for backward compatibility)
  label?: string;             // Optional label
  completeness: number;       // Completeness percentage (0-1)
  totalCount: number;         // Total number of records
  presentCount: number;       // Number of records with this field present
  validCount: number;         // Number of valid values
  missingCount: number;       // Number of missing values
  completePercent: number;    // Percentage complete (0-100)
}

/**
 * Calculates data quality metrics for the given dataset
 * Identifies missing/empty fields and returns metrics for each column
 */
export const calculateDataQualityMetrics = (
  data: Record<string, any>[],
  columns: string[]
): ColumnMetric[] => {
  if (!data.length || !columns.length) {
    return [];
  }

  return columns.map(column => {
    const missingCount = data.filter(row => {
      const value = row[column];
      return value === undefined || 
             value === null || 
             (typeof value === 'string' && value.trim() === '');
    }).length;

    const validCount = data.length - missingCount;
    const completePercent = (validCount / data.length) * 100;

    return {
      name: column,
      displayName: getDisplayNameForField(column),
      field: column,
      completeness: validCount / data.length,
      totalCount: data.length,
      presentCount: validCount,
      validCount,
      missingCount,
      completePercent: Math.round((validCount / data.length) * 100) // Ensure this is rounded
    };
  });
};

/**
 * Calculate the overall completeness percentage
 */
export const calculateOverallCompleteness = (metrics: ColumnMetric[]): number => {
  if (metrics.length === 0) return 100;
  
  const totalCells = metrics.reduce((sum, metric) => sum + metric.totalCount, 0);
  const missingCells = metrics.reduce((sum, metric) => sum + metric.missingCount, 0);
  
  return totalCells > 0 
    ? Math.round(((totalCells - missingCells) / totalCells) * 100)
    : 100;
};

/**
 * Determines the quality level based on a percentage value
 * @param percentage - Completeness percentage (0-100)
 * @returns 'high', 'medium', or 'low' based on thresholds
 */
export const getQualityLevel = (percentage: number): 'high' | 'medium' | 'low' => {
  if (percentage >= 80) return 'high';
  if (percentage >= 60) return 'medium';
  return 'low';
};