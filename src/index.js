import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

/**
 * React 18 Application Entry Point
 * 
 * Features:
 * - Uses React 18's createRoot API for concurrent features
 * - StrictMode enabled for development warnings
 * - Web vitals monitoring for performance tracking
 * - Proper error boundary handling
 */

// Create root with React 18's new createRoot API
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the application with StrictMode for better development experience
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Performance monitoring - measures and reports web vitals
// You can pass a function to log results or send to analytics
reportWebVitals();
