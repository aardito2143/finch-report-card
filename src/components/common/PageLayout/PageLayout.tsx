import React, { ReactNode } from 'react';
import { Box, Typography, useTheme, useMediaQuery } from '@mui/material';
import { SPACING } from '../../../theme/spacing';

interface PageLayoutProps {
  title: string;
  description: string;
  dataCount?: number;
  endpoint?: string;
  children: ReactNode;
  showDebug?: boolean;
}

const PageLayout: React.FC<PageLayoutProps> = ({
  title,
  description,
  dataCount,
  endpoint,
  children,
  showDebug = process.env.NODE_ENV === 'development'
}) => {
  const theme = useTheme();
  const isXLScreen = useMediaQuery(theme.breakpoints.up('xl'));
  const isLGScreen = useMediaQuery(theme.breakpoints.up('lg'));

  return (
    <Box
      sx={{ 
        width: '100%',
        maxWidth: {
          xs: '100%',
          sm: '100%',
          md: '100%',
          lg: '100%',
          xl: '100%'
        },
        boxSizing: 'border-box',
        mx: 'auto',
        px: {
          xs: SPACING.SM,
          sm: SPACING.MD,
          md: SPACING.LG
        },
        // Use percentage-based width constraints for different screen sizes
        // instead of fixed pixel widths
        '&': {
          maxWidth: {
            xs: '100%',
            sm: '100%',
            md: '100%',
            lg: isLGScreen ? '90%' : '100%',
            xl: isXLScreen ? '85%' : '100%'
          },
        }
      }}
      data-endpoint={endpoint}
    >
      <Box sx={{ mb: SPACING.LG, width: '100%' }}>
        <Typography variant="h4" component="h1" sx={{ mb: SPACING.XS, fontWeight: 500 }}>
          {title}
        </Typography>
        
        <Typography variant="body2" color="text.secondary">
          {description}
          {dataCount !== undefined && (
            <> (Viewing {dataCount} record{dataCount !== 1 ? 's' : ''})</>
          )}
          {endpoint && (
            <> from the Finch API {endpoint} endpoint</>
          )}
        </Typography>
      </Box>

      <Box sx={{ width: '100%' }}>
        {children}
      </Box>
    </Box>
  );
};

export default PageLayout;