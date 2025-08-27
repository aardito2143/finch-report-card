/**
 * Utility functions for exporting data
 */

/**
 * Export data to CSV file and trigger download
 */
export const exportToCsv = (data: any[], headers: string[], filename: string): void => {
  if (!data || !data.length || !headers || !headers.length) return;
  
  // Create CSV header row
  const csvHeader = headers.join(',');
  
  // Create CSV data rows
  const csvRows = data.map(row => {
    return headers.map(header => {
      // Get value, handle null/undefined
      let value = row[header] !== undefined && row[header] !== null ? row[header] : '';
      
      // Handle commas and quotes in the value (CSV escaping)
      if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
        value = `"${value.replace(/"/g, '""')}"`;
      }
      
      return value;
    }).join(',');
  });
  
  // Combine header and rows
  const csvContent = [csvHeader, ...csvRows].join('\n');
  
  // Create a blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  // Create downloadable link
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  // Append to DOM, trigger click and remove
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};