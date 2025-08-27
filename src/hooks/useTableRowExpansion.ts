import { useState, useCallback } from 'react';

/**
 * Hook to manage expandable rows in tables
 * 
 * @returns An object with expansion state and functions to control it
 */
export function useTableRowExpansion() {
  // Track expanded row states with composite keys (rowId-field)
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  
  // Toggle expansion for a specific row and field
  const toggleRowExpansion = useCallback((rowId: string, field: string) => {
    const key = `${rowId}-${field}`;
    setExpandedRows(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  }, []);
  
  // Check if a specific row field is expanded
  const isRowExpanded = useCallback((rowId: string, field: string) => {
    const key = `${rowId}-${field}`;
    return !!expandedRows[key];
  }, [expandedRows]);
  
  // Expand all rows for a field
  const expandAllForField = useCallback((field: string, rowIds: string[]) => {
    const updates: Record<string, boolean> = {};
    rowIds.forEach(rowId => {
      updates[`${rowId}-${field}`] = true;
    });
    
    setExpandedRows(prev => ({
      ...prev,
      ...updates
    }));
  }, []);
  
  // Collapse all rows for a field
  const collapseAllForField = useCallback((field: string, rowIds: string[]) => {
    const updates: Record<string, boolean> = {};
    rowIds.forEach(rowId => {
      updates[`${rowId}-${field}`] = false;
    });
    
    setExpandedRows(prev => ({
      ...prev,
      ...updates
    }));
  }, []);

  return {
    expandedRows,
    toggleRowExpansion,
    isRowExpanded,
    expandAllForField,
    collapseAllForField
  };
}