/**
 * ThemeSync synchronizes the Material UI theme with CSS custom properties.
 * This is a transitional component that will be removed once the migration to MUI is complete.
 */
import { useEffect } from 'react';
import { useTheme } from '@mui/material/styles';

const ThemeSync = () => {
  const theme = useTheme();
  
  useEffect(() => {
    // Set data attribute on the document element for legacy CSS handling
    document.documentElement.dataset.theme = theme.palette.mode;
    
    // Set only the essential CSS variables that are still needed by legacy components
    const cssVars = {
      // Color system
      '--primary-color': theme.palette.primary.main,
      '--primary-light': theme.palette.primary.light,
      '--primary-dark': theme.palette.primary.dark,
      '--secondary-color': theme.palette.secondary.main,
      '--error-color': theme.palette.error.main,
      '--warning-color': theme.palette.warning.main,
      
      // Data quality colors with fallbacks
      '--quality-high': theme.palette.dataQuality?.high || theme.palette.primary.main,
      '--quality-medium': theme.palette.dataQuality?.medium || theme.palette.warning.main,
      '--quality-low': theme.palette.dataQuality?.low || theme.palette.error.main,
      
      // Background colors
      '--app-background': theme.palette.background.default,
      '--bg-primary': theme.palette.background.paper,
      
      // Spacing system - align with MUI
      '--spacing-xs': theme.spacing(0.5),
      '--spacing-sm': theme.spacing(1),
      '--spacing-md': theme.spacing(2),
      '--spacing-lg': theme.spacing(3),
      '--spacing-xl': theme.spacing(4),
    };
    
    // Apply all CSS variables
    Object.entries(cssVars).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value);
    });
  }, [theme]);
  
  return null;
};

export default ThemeSync;