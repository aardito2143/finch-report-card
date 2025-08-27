/**
 * Data Quality Utility Functions
 */
import { Theme } from '@mui/material';

export type QualityLevel = 'high' | 'medium' | 'low';

/**
 * Get the quality level based on percentage
 */
export const getQualityLevel = (percentage: number): QualityLevel => {
  if (percentage >= 80) return 'high';
  if (percentage >= 60) return 'medium';
  return 'low';
};

/**
 * Returns a color based on the quality level
 */
export const getQualityColor = (level: string, theme: Theme): string => {
  switch (level) {
    case 'high':
      return theme.palette.secondary.main;
    case 'medium':
      return theme.palette.warning.main;
    case 'low':
      return theme.palette.error.main;
    default:
      return theme.palette.primary.main;
  }
};

/**
 * Get quality color directly from percentage
 */
export const getQualityColorFromPercentage = (percentage: number, theme: Theme): string => {
  return getQualityColor(getQualityLevel(percentage), theme);
};