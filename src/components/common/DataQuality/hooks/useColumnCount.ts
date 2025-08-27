import { useState, useEffect } from 'react';

/**
 * Hook for responsive column count based on screen width
 */
export function useColumnCount(): number {
  // Function to determine column count based on screen width
  function getColumnCount(): number {
    const width = window.innerWidth;
    
    if (width >= 1400) return 5; // xl screens - 5 columns
    if (width >= 1200) return 4; // lg screens - 4 columns  
    if (width >= 960) return 3; // md screens - 3 columns
    if (width >= 600) return 2; // sm screens - 2 columns
    return 1; // xs screens - 1 column
  }

  const [columnCount, setColumnCount] = useState(getColumnCount);
  
  useEffect(() => {
    const handleResize = () => {
      setColumnCount(getColumnCount());
    };
    
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return columnCount;
}