import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Tabs, Tab, Chip, styled } from '@mui/material';
import { motion } from 'framer-motion';
import { TabProps } from '@mui/material/Tab';

// Create styled components using MUI system
const ProductionTag = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.palette.secondary.light,
  color: theme.palette.secondary.main,
  fontWeight: 500,
  fontSize: '0.75rem',
  height: 24,
  marginLeft: theme.spacing(1),
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  minHeight: 48,
  '& .MuiTab-root': {
    minHeight: 48,
    padding: `${theme.spacing(1.5)} ${theme.spacing(2)}`,
    position: 'relative',
    overflow: 'visible',
    transition: 'none', // Disable default MUI transitions
  },
  '& .MuiTabs-indicator': {
    display: 'none', // Hide default indicator
  },
}));

// Using MUI styled API to override Tab transitions
const StyledTab = styled(Tab)({
  transition: 'none', // Disable default MUI transitions
});

// Define the props interface for AnimatedTab
interface AnimatedTabProps extends Omit<TabProps, 'label'> {
  label: string;
  value: string;
  selected: boolean;
}

// Create an animated Tab component using Framer Motion
const AnimatedTab: React.FC<AnimatedTabProps> = ({ label, value, selected, ...props }) => {
  // Define specific color values instead of using 'inherit'
  const textColor = selected ? '#2c84fc' : '#6b7280'; // Use a specific text color value instead of 'inherit'
  const fontWeight = selected ? 600 : 400;
  
  return (
    <StyledTab
      label={
        <Box sx={{ position: 'relative', py: 1 }}>
          <motion.span
            initial={false}
            animate={{
              color: textColor,
              fontWeight: fontWeight
            }}
            style={{ 
              color: textColor, // Set initial color explicitly
              fontWeight: fontWeight 
            }}
            transition={{ duration: 0.2 }} // Slightly faster text transition
          >
            {label}
          </motion.span>
          <motion.div
            layoutId="activeTabIndicator"
            style={{
              position: 'absolute',
              bottom: -1,
              left: 0,
              right: 0,
              height: 3,
              backgroundColor: '#2c84fc',
              borderRadius: '3px 3px 0 0',
            }}
            animate={{ 
              width: selected ? '100%' : '0%', 
              opacity: selected ? 1 : 0
            }}
            initial={false}
            transition={{
              type: "tween", // Use tween instead of spring for more consistent timing
              duration: 0.25, // Shorter duration
              ease: "easeOut" // Smoother easing function
            }}
          />
        </Box>
      }
      value={value}
      disableRipple // Disable ripple effect which may cause visual conflict
      {...props}
    />
  );
};

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const handleTabChange = (_event: React.SyntheticEvent, newValue: string) => {
    navigate(newValue);
  };
  
  const currentPath = location.pathname === '/' ? '/company' : location.pathname;

  return (
    <Box>
      <AppBar position="static" color="default" elevation={0} sx={{ 
        bgcolor: 'background.paper', 
        borderBottom: 1, 
        borderColor: 'divider' 
      }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Typography variant="h6" component="h1" sx={{ fontWeight: 500 }}>
                Finch Data Explorer
              </Typography>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.3 }}
            >
              <ProductionTag label="Production" size="small" />
            </motion.div>
          </Box>
        </Toolbar>
      </AppBar>
      
      <Box sx={{ bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}>
        <StyledTabs
          value={currentPath}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          aria-label="navigation tabs"
          TabIndicatorProps={{ 
            style: { display: 'none' } // Belt and suspenders approach
          }}
        >
          <AnimatedTab label="Company" value="/company" selected={currentPath === '/company'} />
          <AnimatedTab label="Directory" value="/directory" selected={currentPath === '/directory'} />
          <AnimatedTab label="Individual" value="/individuals" selected={currentPath === '/individuals'} />
          <AnimatedTab label="Employment" value="/employment" selected={currentPath === '/employment'} />
        </StyledTabs>
      </Box>
    </Box>
  );
};

export default Header;