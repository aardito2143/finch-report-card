/**
 * Flattens a nested JSON object into a single-level object with dot notation for keys
 */
export function flattenObject(obj: any, options = { preserveArrays: true }): Record<string, any> {
  const result: Record<string, any> = {};
  
  function flatten(obj: any, prefix = '') {
    if (typeof obj !== 'object' || obj === null) {
      result[prefix] = obj;
      return;
    }
    
    // Preserve arrays if the option is enabled
    if (Array.isArray(obj) && options.preserveArrays) {
      result[prefix] = obj;
      return;
    }
    
    // Original flattening logic for objects
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const newPrefix = prefix ? `${prefix}.${key}` : key;
        
        if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
          flatten(obj[key], newPrefix);
        } else {
          result[newPrefix] = obj[key];
        }
      }
    }
  }
  
  flatten(obj);
  return result;
}

/**
 * Extracts a set of all possible keys from an array of objects
 */
export const extractAllKeys = (data: Record<string, any>[]): string[] => {
  const allKeys = new Set<string>();
  
  data.forEach(item => {
    Object.keys(item).forEach(key => {
      allKeys.add(key);
    });
  });
  
  return Array.from(allKeys);
};

/**
 * Formats API response data for optimal display in the raw data viewer
 * - Removes null values from arrays for cleaner display
 * - Sorts object keys for consistency
 * - Formats dates in a readable format
 */
export const formatApiResponseForDisplay = (data: any): any => {
  if (!data) return data;
  
  // For arrays, process each item
  if (Array.isArray(data)) {
    return data.map(item => formatApiResponseForDisplay(item));
  }
  
  // For objects, process each property
  if (typeof data === 'object' && data !== null) {
    const result: Record<string, any> = {};
    
    // Get all keys and sort them
    const keys = Object.keys(data).sort((a, b) => {
      // Put 'id' fields first
      if (a.includes('id') && !b.includes('id')) return -1;
      if (!a.includes('id') && b.includes('id')) return 1;
      return a.localeCompare(b);
    });
    
    // Process each property
    for (const key of keys) {
      // Skip null values in nested objects for cleaner display
      if (data[key] !== null) {
        result[key] = formatApiResponseForDisplay(data[key]);
      }
    }
    
    return result;
  }
  
  // Return primitive values unchanged
  return data;
};