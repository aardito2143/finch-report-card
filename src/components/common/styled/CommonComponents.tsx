import { styled } from '@mui/material/styles';
import { Box, Paper } from '@mui/material';

// Data Quality Meter
export const QualityMeterContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

// Quality Progress Bar
export const QualityProgressBar = styled(Box)(({ theme }) => ({
  height: 8,
  backgroundColor: 'rgba(0, 0, 0, 0.1)',
  borderRadius: theme.shape.borderRadius,
  overflow: 'hidden',
  margin: `${theme.spacing(0.5)} 0`,
}));

// Section Container
export const SectionContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  borderColor: theme.palette.divider,
  borderWidth: 1,
  borderStyle: 'solid',
}));

// Field Grid Container
export const FieldsGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: theme.spacing(2),
  marginTop: theme.spacing(2),
}));

// Stats Container
export const StatsContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-around',
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.default,
  borderRadius: theme.shape.borderRadius,
  marginBottom: theme.spacing(3),
}));