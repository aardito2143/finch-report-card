import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { SPACING } from "../../../../theme/spacing";
import QualityMeter from '../components/QualityMeter';
import StatsDisplay from '../components/StatsDisplay';

interface OverallQualitySectionProps {
  statsData?: {
    total: number;
    complete: number;
    missing: number;
  };
  overallQualityPercentage: number;
  qualityLevel: 'high' | 'medium' | 'low';
}

export const OverallQualitySection: React.FC<OverallQualitySectionProps> = ({
  statsData,
  overallQualityPercentage,
  qualityLevel
}) => {
  const theme = useTheme();
  
  return (
    <Box sx={{ mb: SPACING.LG }}>
      {statsData && (
        <StatsDisplay 
          total={statsData.total} 
          complete={statsData.complete} 
          missing={statsData.missing} 
        />
      )}
      
      <Box sx={{ display: 'flex', alignItems: 'center', mb: SPACING.SM, mt: SPACING.MD }}>
        <Typography variant="h4" component="div" sx={{ 
          fontWeight: 600,
          color: theme.palette[qualityLevel === 'high' ? 'secondary' : 
                              qualityLevel === 'medium' ? 'warning' : 'error'].main
        }}>
          {overallQualityPercentage}%
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ ml: SPACING.SM }}>
          Overall Data Completeness
        </Typography>
      </Box>
      
      <QualityMeter 
        percentage={overallQualityPercentage}
        showPercentage={false}
        showLabel={false}
      />
    </Box>
  );
};