import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { createTheme } from '@mui/material/styles';
import lightTheme from '../theme/mui-theme';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  mode: ThemeMode;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

/**
 * Hook to access theme context
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Create a dark theme based on the light theme
const darkTheme = createTheme({
  ...lightTheme,
  palette: {
    mode: 'dark',
    primary: {
      main: '#64b5f6',
      light: '#90caf9',
      dark: '#42a5f5',
    },
    secondary: {
      main: '#66bb6a',
      light: '#81c784',
      dark: '#4caf50',
    },
    background: {
      default: '#212529',
      paper: '#343a40',
    },
    text: {
      primary: '#f8f9fa',
      secondary: '#adb5bd',
      disabled: '#6c757d',
    },
  },
});

/**
 * Provider component that manages theme state
 */
export const ThemeProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  // Use system preference or stored preference as default
  const getInitialMode = (): ThemeMode => {
    const storedMode = localStorage.getItem('themeMode');
    if (storedMode === 'light' || storedMode === 'dark') {
      return storedMode;
    }
    
    // Check for system preference
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches 
      ? 'dark' 
      : 'light';
  };
  
  const [mode, setMode] = useState<ThemeMode>(getInitialMode);
  
  // Toggle between light and dark mode
  const toggleMode = () => {
    setMode(prevMode => {
      const newMode = prevMode === 'light' ? 'dark' : 'light';
      localStorage.setItem('themeMode', newMode);
      return newMode;
    });
  };
  
  // Apply the theme mode data attribute to root element
  useEffect(() => {
    document.documentElement.dataset.theme = mode;
  }, [mode]);
  
  // Choose the appropriate MUI theme based on mode
  const muiTheme = mode === 'light' ? lightTheme : darkTheme;
  
  return (
    <ThemeContext.Provider value={{ mode, toggleMode }}>
      <MuiThemeProvider theme={muiTheme}>
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};