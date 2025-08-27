import React, { useState } from 'react';

interface DebugInfoProps {
  data: any;
  title?: string;
  url?: string;
  method?: string;
}

const DebugInfo: React.FC<DebugInfoProps> = ({ data, title, url, method }) => {
  const [expanded, setExpanded] = useState(false);
  
  // Only show in development mode
  if (process.env.NODE_ENV === 'production') {
    return null;
  }
  
  if (!data) return null;
  
  const toggleExpanded = () => setExpanded(!expanded);
  
  // Extract URL and method if present in the error message
  const urlMatch = data.match(/\(URL: ([^,]+), Method: ([^)]+)\)/);
  const extractedUrl = urlMatch ? urlMatch[1] : 'Not available';
  const extractedMethod = urlMatch ? urlMatch[2] : 'Not available';
  
  return (
    <div className="debug-info">
      <div className="debug-header" onClick={toggleExpanded}>
        <h3>{title || '⚠️ API Request Error'}</h3>
        <span>{expanded ? '▼' : '▶'}</span>
      </div>
      
      {expanded && (
        <div className="debug-details">
          <p><strong>Error:</strong> {data}</p>
          <p><strong>Request URL:</strong> {url || extractedUrl}</p>
          <p><strong>Request Method:</strong> {method || extractedMethod}</p>
          
          <div className="debug-help">
            <h4>Troubleshooting Tips:</h4>
            <ul>
              <li>Check that the URL includes the full path with <code>/employer/</code> prefix</li>
              <li>Verify that batch endpoints are using <code>POST</code> method</li>
              <li>Ensure request data is formatted according to Finch API docs</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default DebugInfo;