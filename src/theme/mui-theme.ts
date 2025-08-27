import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import type { PaletteMode, ThemeOptions } from '@mui/material';

// Define a complete theme options object that incorporates all your current CSS variables
const getDesignTokens = (mode: PaletteMode): ThemeOptions => ({
  palette: {
    mode,
    primary: {
      main: '#2c84fc', // Blue as primary
      light: '#e3f0ff',
      dark: '#0a66c2',
    },
    secondary: {
      main: '#4caf50', // Green for secondary actions/tags
      light: '#e8f5e9',
      dark: '#095030',
    },
    error: {
      main: '#d32f2f',
      light: '#ffebee',
      dark: '#c62828',
    },
    warning: {
      main: '#ff9800',
      light: '#fff8e1',
      dark: '#ef6c00',
    },
    background: {
      default: mode === 'light' ? '#f8f9fa' : '#212529', // App background
      paper: mode === 'light' ? '#ffffff' : '#343a40', // Cards/containers
    },
    text: {
      primary: mode === 'light' ? '#2d3339' : '#f8f9fa',
      secondary: mode === 'light' ? '#6b7280' : '#adb5bd',
      disabled: mode === 'light' ? '#9ca3af' : '#6c757d',
    },
    // Custom colors for data quality metrics
    dataQuality: {
      high: mode === 'light' ? '#2c84fc' : '#64b5f6',
      medium: mode === 'light' ? '#ff9800' : '#ffb74d',
      low: mode === 'light' ? '#d32f2f' : '#e57373',
    },
  },
  // Spacing based on your CSS variables
  spacing: (factor: number) => `${8 * factor}px`, // Base unit of 8px maps to your --spacing-xx variables
  shape: {
    borderRadius: 4, // --border-radius-sm in your CSS
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '2rem',
      fontWeight: 500,
      marginBottom: '16px', // --spacing-md
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '1.75rem',
      fontWeight: 500,
      marginBottom: '8px', // --spacing-sm
      lineHeight: 1.2,
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 500,
      marginBottom: '8px',
      lineHeight: 1.3,
    },
    h4: {
      fontSize: '1.25rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.125rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.5,
    },
    subtitle1: {
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.5,
    },
    subtitle2: {
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      color: mode === 'light' ? '#6b7280' : '#adb5bd', // --text-secondary
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          height: '100%',
          backgroundColor: mode === 'light' ? '#f8f9fa' : '#212529',
        },
        body: {
          height: '100%',
          backgroundColor: mode === 'light' ? '#f8f9fa' : '#212529',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        '#root': {
          height: '100%',
        },
        // Additional base styles from your reset.css
        '*': {
          margin: 0,
          padding: 0,
          boxSizing: 'border-box',
        },
        a: {
          textDecoration: 'none',
          color: 'inherit',
        },
        'button, input, select, textarea': {
          fontFamily: 'inherit',
          fontSize: '100%',
        },
        // Add this global style to force consistent width
        '.MuiContainer-root .SearchableTable': { 
          width: '100% !important',
          maxWidth: '100% !important',
          boxSizing: 'border-box !important'
        }
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: '16px',
          paddingRight: '16px',
          '@media (min-width:600px)': {
            paddingLeft: '24px',
            paddingRight: '24px',
          },
          width: '100%',
          maxWidth: '1200px',
          boxSizing: 'border-box',
          '& > .MuiBox-root, & > *': {
            width: '100%',
            maxWidth: '100%',
            '& > *, & > * > *': {
              width: '100%',
              maxWidth: '100%',
              boxSizing: 'border-box'
            }
          },
          '& > .MuiBox-root, & > *, & > * > *': {
            width: '100%',
            maxWidth: '100%',
            boxSizing: 'border-box',
            '& > *, & > * > *, & > * > * > *': {
              width: '100%',
              maxWidth: '100%',
              boxSizing: 'border-box'
            }
          }
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '8px', // --border-radius-md
          boxShadow: mode === 'light' 
            ? '0 1px 3px rgba(0,0,0,0.05)' 
            : '0 1px 3px rgba(0,0,0,0.2)',
          border: `1px solid ${mode === 'light' ? '#e5e7eb' : '#495057'}`,
          padding: '16px', // --spacing-md
          marginBottom: '16px',
        },
      },
    },
    MuiCardHeader: {
      styleOverrides: {
        root: {
          padding: '16px', // --spacing-md
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          borderRadius: '4px',
          padding: '8px 16px',
        },
        containedPrimary: {
          backgroundColor: '#2c84fc', // --primary-color
          '&:hover': {
            backgroundColor: '#0a66c2', // --primary-dark
          },
        },
        containedSecondary: {
          backgroundColor: '#0c6e3d', // --secondary-color
          '&:hover': {
            backgroundColor: '#095030', // --secondary-dark
          },
        },
        outlined: {
          borderColor: mode === 'light' ? '#e5e7eb' : '#495057',
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          maxHeight: '600px',
          overflowY: 'auto',
          overflowX: 'auto', // Add horizontal scroll
          marginBottom: '24px', // --spacing-lg
          borderRadius: '8px', // --border-radius-md
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)', // --table-shadow
          backgroundColor: mode === 'light' ? '#ffffff' : '#343a40',
          border: `1px solid ${mode === 'light' ? '#e5e7eb' : '#495057'}`,
        },
      },
    },
    MuiTable: {
      styleOverrides: {
        root: {
          backgroundColor: mode === 'light' ? '#ffffff' : '#343a40',
          fontFamily: [
            'Inter', // Add Inter as primary font
            'system-ui',
            '-apple-system',
            'BlinkMacSystemFont',
            '"Segoe UI"',
            'Roboto',
            'sans-serif'
          ].join(','),
          borderCollapse: 'collapse',
          tableLayout: 'auto', // Changed from 'fixed' to 'auto' for content-based sizing
          minWidth: '100%',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: mode === 'light' ? '#f3f4f6' : '#3f474e', // --table-header-bg
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:nth-of-type(odd)': {
            backgroundColor: mode === 'light' ? '#ffffff' : '#212529',
          },
          '&:nth-of-type(even)': {
            backgroundColor: mode === 'light' ? '#fafafa' : '#2c3136',
          },
          '&:hover': {
            backgroundColor: mode === 'light' ? '#e3f0ff' : '#3f474e',
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: '8px 12px', // Reduced padding for more compact rows
          fontSize: '0.875rem',
          lineHeight: 1.3, // Reduced line height
          fontFamily: [
            'Inter', // Add Inter as primary font
            'system-ui',
            '-apple-system',
            'BlinkMacSystemFont', 
            '"Segoe UI"',
            'Roboto',
            '"Helvetica Neue"',
            'Arial',
            'sans-serif'
          ].join(','),
          letterSpacing: '0.01em',
          border: '1px solid',
          borderColor: mode === 'light' ? '#e5e7eb' : '#495057',
          color: mode === 'light' ? '#374151' : '#e5e7eb',
          whiteSpace: 'nowrap', // Prevent text wrapping
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          maxWidth: '300px', // Limit cell width
        },
        head: {
          fontWeight: 600,
          fontSize: '0.875rem',
          backgroundColor: mode === 'light' ? '#f3f4f6' : '#3f474e',
          color: mode === 'light' ? '#111827' : '#f3f4f6',
          position: 'sticky',
          top: 0,
          zIndex: 1,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 400,
          fontSize: '0.9375rem',
          color: mode === 'light' ? '#6b7280' : '#adb5bd',
          '&.Mui-selected': {
            color: '#2c84fc',
            fontWeight: 500,
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          borderBottom: `1px solid ${mode === 'light' ? '#e5e7eb' : '#495057'}`,
        },
        indicator: {
          backgroundColor: '#2c84fc',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          width: '100%',
          boxSizing: 'border-box',
        }
      }
    },
  },
});

// Create and export theme
export const createAppTheme = (mode: PaletteMode = 'light') => {
  let theme = createTheme(getDesignTokens(mode));
  theme = responsiveFontSizes(theme);
  return theme;
};

// Default theme
const theme = createAppTheme('light');
export default theme;

// TypeScript declaration for custom theme properties
declare module '@mui/material/styles' {
  interface Theme {
    dataQuality: {
      high: string;
      medium: string;
      low: string;
    };
  }
  interface ThemeOptions {
    dataQuality?: {
      high?: string;
      medium?: string;
      low?: string;
    };
  }
  
  // Add custom background options
  interface TypeBackground {
    default: string;
    paper: string;
    secondary?: string;
    tertiary?: string;
  }
}