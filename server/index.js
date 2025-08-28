require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS for your React app
app.use(cors({
  origin: 'http://localhost:3000'
}));

app.use(express.json());

// Proxy endpoint for Finch API requests
app.post('/api/finch', async (req, res) => {
  console.log('===== REQUEST RECEIVED =====');
  console.log('========== NEW REQUEST ==========');
  const { endpoint, token, data } = req.body;
  
  console.log('RAW REQUEST BODY:', JSON.stringify(req.body, null, 2));

  if (!endpoint || !token) {
    return res.status(400).json({ error: 'Endpoint and token are required' });
  }
  
  try {
    // Simple path normalization
    const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    
    // Handle different endpoint types
    let properEndpoint;
    if (normalizedEndpoint === '/introspect') {
      // Introspect endpoint doesn't need employer prefix
      properEndpoint = '/introspect';
    } else if (normalizedEndpoint.includes('/employer/')) {
      // Already has employer prefix
      properEndpoint = normalizedEndpoint;
    } else {
      // Add employer prefix for other endpoints
      properEndpoint = `/employer${normalizedEndpoint}`;
    }
    
    const fullUrl = `https://api.tryfinch.com${properEndpoint}`;
    
    // Determine HTTP method based on endpoint
    const isGetEndpoint = 
      properEndpoint === '/introspect' ||
      properEndpoint.includes('/employer/company') || 
      properEndpoint.includes('/employer/directory') ||
      (properEndpoint.includes('/employer/payment') && !properEndpoint.includes('pay-statement'));
    
    const method = isGetEndpoint ? 'GET' : 'POST';
    
    console.log(`About to make ${method} request to Finch API:`, {
      url: fullUrl,
      method: method,
      dataKeys: data ? Object.keys(data) : [],
      dataSize: data ? JSON.stringify(data).length : 0
    });
    
    let response;
    if (method === 'GET') {
      // For GET requests, pass the params in the config
      response = await axios.get(fullUrl, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Finch-API-Version': '2020-09-17'
        }
      });
    } else {
      // For POST requests, pass the data in the body
      response = await axios.post(fullUrl, data, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Finch-API-Version': '2020-09-17',
          'Content-Type': 'application/json'
        }
      });
    }
    
    console.log('Finch API response status:', response.status);
    res.json(response.data);
  } catch (error) {
    // Add more detailed error logging
    console.error('Error proxying request to Finch:', error.message);
    
    // Log the request details that failed
    if (error.config) {
      console.error('Failed request details:', {
        method: error.config.method,
        url: error.config.url,
        data: error.config.data ? JSON.stringify(error.config.data).substring(0, 100) + '...' : null
      });
    }
    
    // Log response error details if available
    if (error.response) {
      console.error('Error response from Finch API:', {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data
      });
      
      return res.status(error.response.status).json({
        error: `Finch API error: ${error.response.status}`,
        message: error.response.data
      });
    }
    
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});