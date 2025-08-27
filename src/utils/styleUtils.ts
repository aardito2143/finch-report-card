/**
 * Utility to generate CSS variables from MUI theme
 */
import { Theme } from '@mui/material/styles';

export const generateCssVars = (theme: Theme): string => {
  return `
    :root {
      --primary-color: ${theme.palette.primary.main};
      --primary-light: ${theme.palette.primary.light};
      --primary-dark: ${theme.palette.primary.dark};
      /* Add other mappings */
    }
  `;
};