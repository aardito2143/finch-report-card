import { useState, useRef, useEffect } from 'react';

export const useExpandableElement = (animationDuration = 300) => {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [animatingOut, setAnimatingOut] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  
  const toggleExpanded = (itemId: string) => {
    if (expandedItem === itemId) {
      // Start animation out
      setAnimatingOut(itemId);
      timeoutRef.current = setTimeout(() => {
        setExpandedItem(null);
        setAnimatingOut(null);
      }, animationDuration);
    } else {
      if (expandedItem && !animatingOut) {
        // Collapse the currently expanded one first
        setAnimatingOut(expandedItem);
        timeoutRef.current = setTimeout(() => {
          setExpandedItem(itemId);
          setAnimatingOut(null);
        }, animationDuration);
      } else {
        setExpandedItem(itemId);
      }
    }
  };
  
  return {
    expandedItem,
    animatingOut,
    toggleExpanded
  };
};