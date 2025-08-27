import { useState, useEffect, useRef, useMemo } from 'react';
import { ColumnMetric } from '../../../../utils/dataQualityUtils';

interface UseQualityMetricsProps {
  metrics: ColumnMetric[];
  initialFieldLimit: number;
  isAnimating: boolean;
  disableVirtualization: boolean;
  onExpandChange?: (expanded: boolean) => void;
}

export function useQualityMetrics({
  metrics,
  initialFieldLimit,
  isAnimating,
  disableVirtualization,
  onExpandChange
}: UseQualityMetricsProps) {
  const [showAllFields, setShowAllFields] = useState(false);
  const [pendingShowAll, setPendingShowAll] = useState<boolean | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Track window width explicitly for responsiveness
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  // Add resize listener to track window width changes
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  // Calculate how many cards per row based on current window width
  const getCardsPerRow = () => {
    if (windowWidth >= 1400) return 5; // xl screens
    if (windowWidth >= 1200) return 4; // lg screens
    if (windowWidth >= 960) return 3; // md screens
    if (windowWidth >= 600) return 2; // sm screens
    return 1; // xs screens
  };
  
  // Calculate adaptive field limit - recalculates when window width changes
  const adaptiveFieldLimit = useMemo(() => {
    const cardsPerRow = getCardsPerRow();
    return cardsPerRow * 2; // Show 2 rows worth of cards
  }, [windowWidth]);
  
  // Use max of adaptive limit and initial limit, but ensure there's always a button
  const effectiveFieldLimit = useMemo(() => {
    const limit = Math.max(adaptiveFieldLimit, initialFieldLimit);
    // Force the limit to be at least 2 less than total metrics
    // This ensures there's always at least 2 hidden metrics (and thus a button)
    return metrics.length > 3 ? Math.min(limit, metrics.length - 2) : limit;
  }, [adaptiveFieldLimit, initialFieldLimit, metrics.length, windowWidth]);
  
  // Calculate overall quality percentage
  const overallQualityPercentage = useMemo(() => 
    metrics.length
      ? Math.round(
          (metrics.reduce((sum, metric) => sum + metric.completeness, 0) / metrics.length) * 100
        )
      : 0,
    [metrics]
  );

  // Determine quality level based on percentage
  const qualityLevel = useMemo(() => 
    overallQualityPercentage >= 80 ? 'high' : 
    overallQualityPercentage >= 60 ? 'medium' : 'low',
    [overallQualityPercentage]
  );
  
  // Sort metrics by completeness (lowest first)
  const sortedMetrics = useMemo(() => 
    [...metrics].sort((a, b) => (a.completeness * 100) - (b.completeness * 100)),
    [metrics]
  );
  
  // Determine which metrics are visible based on expand state
  const visibleMetrics = useMemo(() => 
    pendingShowAll !== null 
      ? sortedMetrics // Show all during animation
      : (showAllFields ? sortedMetrics : sortedMetrics.slice(0, effectiveFieldLimit)),
    [pendingShowAll, showAllFields, sortedMetrics, effectiveFieldLimit]
  );
  
  // Always show expand button if there are hidden metrics
  const canExpand = useMemo(() => 
    metrics.length > effectiveFieldLimit,
    [metrics.length, effectiveFieldLimit]
  );
  
  // Decide whether to use virtualization
  const shouldVirtualize = useMemo(() => 
    !disableVirtualization && visibleMetrics.length > 12,
    [disableVirtualization, visibleMetrics.length]
  );

  // Clean up timeouts on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  
  // Handle animation state changes
  useEffect(() => {
    if (!isAnimating && pendingShowAll !== null) {
      setShowAllFields(pendingShowAll);
      setPendingShowAll(null);
    }
  }, [isAnimating, pendingShowAll]);

  // Reset showAllFields when window size changes enough to affect the layout
  useEffect(() => {
    // When layout changes dramatically (e.g. different number of columns),
    // reset to collapsed state to avoid confusion
    setShowAllFields(false);
    setPendingShowAll(null);
  }, [getCardsPerRow()]); // Dependency on cards per row means it only triggers on meaningful layout changes

  // Handle expand/collapse toggle
  const handleExpandToggle = () => {
    if (isAnimating || pendingShowAll !== null) return;
    
    const newState = !showAllFields;
    setPendingShowAll(newState);
    
    if (onExpandChange) {
      onExpandChange(newState);
    }
  };

  return {
    visibleMetrics,
    canExpand,
    showAllFields,
    pendingShowAll,
    handleExpandToggle,
    overallQualityPercentage,
    qualityLevel,
    shouldVirtualize,
    effectiveFieldLimit,
    remainingCount: metrics.length - effectiveFieldLimit
  };
}