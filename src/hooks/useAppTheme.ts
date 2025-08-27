import { useContext } from 'react';
import { useTheme as useMuiTheme } from '@mui/material/styles';
import { ThemeContext } from '../contexts/ThemeContext';

/**
 * Custom hook that combines both the MUI theme and our ThemeContext
 * for easy access to theme values and the mode toggle function.
 */
export const useAppTheme = () => {
  const theme = useMuiTheme();
  const themeContext = useContext(ThemeContext);

  return {
    theme,
    mode: themeContext.mode,
    toggleMode: themeContext.toggleMode,
    colors: {
      // Helpers for quality colors from theme
      getQualityColor: (percent: number): string => {
        if (percent >= 80) return theme.palette.primary.main;
        if (percent >= 60) return theme.palette.warning.main;
        return theme.palette.error.main;
      }
    }
  };
};