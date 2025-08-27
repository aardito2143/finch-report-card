import '@mui/material/styles';

// Extend the Palette interface
declare module '@mui/material/styles' {
  interface Palette {
    dataQuality: {
      high: string;
      medium: string;
      low: string;
    };
  }
  
  // Also extend the palette options
  interface PaletteOptions {
    dataQuality?: {
      high: string;
      medium: string;
      low: string;
    };
  }
}