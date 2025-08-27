import { ColumnMetric } from './dataQualityUtils';
import { getDisplayNameForField } from './dataFormatters';

// Types
export interface DetailedMetric {
  name: string;
  displayName: string;
  missingCount: number;
  totalCount: number;
  completePercent: number;
  missingPercent: number;
  missingEmployees: Array<{id: string, name: string}>;
}

export interface KeyMetricsStats {
  total: number;
  fieldCounts: Record<string, number>;
  percentages: Record<string, number>;
}

// Calculate detailed metrics with missing employees
export const calculateDetailedMetrics = (
  summaryData: Record<string, any>[],
  rawHeaders: string[]
): DetailedMetric[] => {
  if (!summaryData.length || !rawHeaders.length) return [];

  return rawHeaders.map(column => {
    // Find employees missing this field
    const missingEmployees = summaryData
      .filter(row => {
        const value = row[column];
        return value === undefined || 
               value === null || 
               (typeof value === 'string' && value.trim() === '');
      })
      .map(row => ({
        id: row.id,
        name: `${row.first_name || ''} ${row.last_name || ''}`.trim() || row.id
      }));
    
    const missingCount = missingEmployees.length;
    const percent = Math.round(((summaryData.length - missingCount) / summaryData.length) * 100);

    return {
      name: column,
      displayName: getDisplayNameForField(column),
      missingCount,
      totalCount: summaryData.length,
      completePercent: percent,
      missingPercent: 100 - percent,
      missingEmployees
    };
  });
};

// Calculate statistics based on quality metrics
export const calculateStatsData = (qualityMetrics: ColumnMetric[]) => {
  if (!qualityMetrics.length) return { 
    total: 0, 
    complete: 0, 
    missing: 0,
    completeFields: 0,
    partialFields: 0,
    missingFields: 0
  };
  
  const totalCells = qualityMetrics.reduce((sum, metric) => sum + metric.totalCount, 0);
  const missingCells = qualityMetrics.reduce((sum, metric) => sum + metric.missingCount, 0);
  const completeCells = totalCells - missingCells;
  
  // Count fields by completion status
  const completeFields = qualityMetrics.filter(m => m.missingCount === 0).length;
  const missingFields = qualityMetrics.filter(m => m.missingCount === m.totalCount).length;
  const partialFields = qualityMetrics.length - completeFields - missingFields;
  
  return {
    total: totalCells,
    complete: completeCells,
    missing: missingCells,
    completeFields,
    partialFields,
    missingFields
  };
};

// Calculate most and least complete fields
export const calculateHighlightData = (qualityMetrics: ColumnMetric[], limit = 5) => {
  if (!qualityMetrics.length) return { mostComplete: [], leastComplete: [] };
  
  // Sort metrics by missing count (ascending)
  const sortedByQuality = [...qualityMetrics]
    .sort((a, b) => (a.missingCount / a.totalCount) - (b.missingCount / b.totalCount));
  
  // Get the top N most complete fields
  const mostComplete = sortedByQuality.slice(0, limit);
  
  // Get the bottom N least complete fields
  const leastComplete = [...sortedByQuality]
    .reverse()
    .slice(0, limit);
    
  return { mostComplete, leastComplete };
};