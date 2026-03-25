import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Polyfill window.storage for standalone usage (localStorage-backed)
if (!window.storage) {
  window.storage = {
    async get(key) {
      const val = localStorage.getItem(`rca:${key}`);
      return val ? { key, value: val, shared: false } : null;
    },
    async set(key, value) {
      localStorage.setItem(`rca:${key}`, value);
      return { key, value, shared: false };
    },
    async delete(key) {
      localStorage.removeItem(`rca:${key}`);
      return { key, deleted: true, shared: false };
    },
    async list(prefix) {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k.startsWith('rca:')) {
          const clean = k.slice(4);
          if (!prefix || clean.startsWith(prefix)) keys.push(clean);
        }
      }
      return { keys, prefix, shared: false };
    },
  };
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
