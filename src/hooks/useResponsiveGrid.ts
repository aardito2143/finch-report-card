import { useState, useEffect, useRef } from 'react';

interface UseResponsiveGridProps {
  containerRef: React.RefObject<HTMLElement | null>;
  itemCount: number;
  initialLimit?: number;
}

export function useResponsiveGrid({
  containerRef,
  itemCount,
  initialLimit = 6
}: UseResponsiveGridProps) {
  const [containerWidth, setContainerWidth] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const observerRef = useRef<ResizeObserver | null>(null);

  // Calculate how many cards per row based on container width
  const getCardsPerRow = (width: number): number => {
    if (width >= 1400) return 5; // xl screens
    if (width >= 1200) return 4; // lg screens
    if (width >= 960) return 3; // md screens
    if (width >= 600) return 2; // sm screens
    return 1; // xs screens
  };

  // Calculate properties
  const cardsPerRow = getCardsPerRow(containerWidth);
  
  // Simple fixed limit - show all if <= initialLimit, otherwise show initialLimit
  const visibleLimit = expanded || itemCount <= initialLimit ? itemCount : initialLimit;
  
  // Only show expand button if we have more than initialLimit items
  const canExpand = itemCount > initialLimit;
  const remainingCount = itemCount - visibleLimit;

  // Set up ResizeObserver to monitor container size changes
  useEffect(() => {
    if (!containerRef.current) return;

    const updateSize = (entries: ResizeObserverEntry[]) => {
      for (const entry of entries) {
        let width: number;
        if (entry.contentBoxSize) {
          if (Array.isArray(entry.contentBoxSize)) {
            width = entry.contentBoxSize[0]?.inlineSize || 0;
          } else {
            // Handle non-standard implementation safely
            const boxSize = entry.contentBoxSize as unknown as { inlineSize: number };
            width = boxSize.inlineSize || 0;
          }
        } else {
          width = entry.contentRect.width;
        }
        
        setContainerWidth(width);
      }
    };

    observerRef.current = new ResizeObserver(updateSize);
    observerRef.current.observe(containerRef.current);
    setContainerWidth(containerRef.current.clientWidth);
    
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [containerRef]);

  // Toggle expanded state
  const toggleExpanded = () => setExpanded(prev => !prev);

  return {
    cardsPerRow,
    visibleLimit,
    canExpand,
    expanded,
    toggleExpanded,
    remainingCount,
  };
}