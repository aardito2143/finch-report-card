import { useState, useEffect, useRef } from 'react';

interface UseEvenRowsGridProps {
  containerRef: React.RefObject<HTMLElement | null>;
  itemCount: number;
  maxRowsBeforeExpand?: number;
}

/**
 * Custom hook that handles responsive grid with even rows
 * Shows complete rows and ensures the same number of cards in each visible row
 * @param containerRef - Reference to the container element
 * @param itemCount - Total number of items available
 * @param maxRowsBeforeExpand - Maximum number of rows to show before expansion (default: 2)
 */
export function useEvenRowsGrid({
  containerRef,
  itemCount,
  maxRowsBeforeExpand = 2
}: UseEvenRowsGridProps) {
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
  
  // Calculate visible limit to ensure even rows
  // This ensures we show exactly N complete rows
  const visibleLimit = expanded 
    ? itemCount 
    : Math.min(cardsPerRow * maxRowsBeforeExpand, itemCount);
  
  // Only show expand button if we have more items than can fit in maxRowsBeforeExpand rows
  const canExpand = itemCount > cardsPerRow * maxRowsBeforeExpand;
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

  // Reset expanded state when container size changes significantly
  // (which would change the number of cards per row)
  useEffect(() => {
    setExpanded(false);
  }, [cardsPerRow]);

  // Toggle expanded state
  const toggleExpanded = () => setExpanded(prev => !prev);

  return {
    cardsPerRow,
    visibleLimit,
    canExpand,
    expanded,
    toggleExpanded,
    remainingCount,
    totalRows: Math.ceil(itemCount / cardsPerRow),
    visibleRows: expanded ? Math.ceil(itemCount / cardsPerRow) : maxRowsBeforeExpand
  };
}