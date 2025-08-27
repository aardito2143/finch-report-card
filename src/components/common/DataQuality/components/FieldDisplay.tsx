import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { ColumnMetric } from "../../../../utils/dataQualityUtils";
import { SPACING } from "../../../../theme/spacing";
import QualityMeter from './QualityMeter';

interface FieldDisplayProps {
  title?: string;
  fields: ColumnMetric[];
}

/**
 * Display quality metrics for a list of fields in a vertical layout
 */
const FieldDisplay: React.FC<FieldDisplayProps> = ({ title = '', fields }) => {
  const theme = useTheme();

  return (
    <Box>
      {title && (
        <Typography variant="subtitle1" sx={{ mb: SPACING.MD }}>{title}</Typography>
      )}
      
      <Box>
        {fields.map((field) => {
          const percentage = Math.round(field.completeness * 100);
          const qualityLevel = percentage >= 80 ? 'high' : percentage >= 60 ? 'medium' : 'low';
          
          const qualityColor = theme.palette[
            qualityLevel === 'high' ? 'secondary' : 
            qualityLevel === 'medium' ? 'warning' : 'error'
          ].main;
          
          return (
            <Box 
              key={field.field || field.name} 
              sx={{ 
                mb: SPACING.SM,
                p: SPACING.SM
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 500, mb: SPACING.XS }}>
                {field.label || field.displayName || field.field || field.name}
              </Typography>
              
              <Box sx={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                mb: SPACING.XS
              }}>
                <Typography variant="caption" color="text.secondary">
                  {field.presentCount || (field.totalCount - field.missingCount)} / {field.totalCount}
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
        })}
      </Box>
    </Box>
  );
};

export default FieldDisplay;