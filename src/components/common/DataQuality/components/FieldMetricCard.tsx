import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { ColumnMetric } from "../../../../utils/dataQualityUtils";
import { SPACING } from "../../../../theme/spacing";
import QualityMeter from './QualityMeter';

interface FieldMetricCardProps {
  metric: ColumnMetric;
}

/**
 * Card component for displaying a single field's quality metrics
 */
const FieldMetricCard: React.FC<FieldMetricCardProps> = ({ metric }) => {
  const theme = useTheme();
  const percentage = Math.round(metric.completeness * 100);
  const qualityLevel = percentage >= 80 ? 'high' : percentage >= 60 ? 'medium' : 'low';
  
  const qualityColor = theme.palette[
    qualityLevel === 'high' ? 'secondary' : 
    qualityLevel === 'medium' ? 'warning' : 'error'
  ].main;
  
  return (
    <Box
      sx={{
        p: SPACING.SM,
        pb: SPACING.XS,
        bgcolor: theme.palette.mode === 'light' ? '#f5f5f5' : '#303030',
        borderRadius: 1,
        border: '1px solid',
        borderColor: 'divider',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 1px 3px rgba(0,0,0,0.12)'
      }}
    >
      <Typography variant="body2" sx={{ fontWeight: 500, mb: SPACING.XS }}>
        {metric.label || metric.displayName || metric.field || metric.name}
      </Typography>
      
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        mb: SPACING.XS
      }}>
        <Typography variant="caption" color="text.secondary">
          {metric.presentCount || (metric.totalCount - metric.missingCount)} / {metric.totalCount}
        </Typography>
        <Typography
          variant="caption"
          fontWeight="medium"
          sx={{ color: qualityColor }}
        >
          {percentage}%
        </Typography>
      </Box>
      
      <QualityMeter 
        percentage={percentage}
        showPercentage={false}
        showLabel={false}
        height={4}
      />
    </Box>
  );
};

export default FieldMetricCard;