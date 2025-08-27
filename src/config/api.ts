/**
 * API Configuration
 * 
 * Central location for all API-related constants and settings
 */

export const API_CONFIG = {
  PROXY_URL: process.env.REACT_APP_API_PROXY_URL || 'http://localhost:3001/api/finch',
  FINCH_API_VERSION: '2020-09-17',
  FINCH_API_BASE_URL: process.env.REACT_APP_FINCH_API_URL || 'https://api.tryfinch.com',
};

export const ENDPOINTS = {
  COMPANY: '/employer/company',
  DIRECTORY: '/employer/directory',
  INDIVIDUAL: '/employer/individual',
  EMPLOYMENT: '/employer/employment',
  PAYMENT: '/employer/payment',
  PAY_STATEMENT: '/employer/payment/pay-statement',
};