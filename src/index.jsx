// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';          // <-- This is how App.jsx is imported
import './index.css';             // <-- Global CSS

// Render App component inside the root div
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<React.StrictMode><App /></React.StrictMode>);
