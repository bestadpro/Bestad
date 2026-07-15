/**
 * Vercel Speed Insights integration for vanilla HTML/JS projects
 * This file initializes Speed Insights by injecting the tracking script
 */

(function() {
  'use strict';
  
  // Initialize Speed Insights queue
  if (window.si) return;
  
  window.si = function() {
    (window.siq = window.siq || []).push(arguments);
  };
  
  // Configuration
  const config = {
    // You can customize these values based on your Vercel project
    endpoint: 'https://vitals.vercel-insights.com/v1/vitals',
    debug: false,
    framework: 'vanilla',
    route: window.location.pathname,
  };
  
  // Inject the Speed Insights script
  function injectScript() {
    // Check if script is already loaded
    if (document.querySelector('script[data-speed-insights]')) {
      return;
    }
    
    const script = document.createElement('script');
    script.defer = true;
    script.dataset.speedInsights = 'true';
    
    // Use the Vercel Speed Insights script URL
    // This will be automatically configured when deployed to Vercel
    const scriptSrc = '/_vercel/speed-insights/script.js';
    
    script.src = scriptSrc;
    
    script.onerror = function() {
      if (config.debug) {
        console.log('[Speed Insights] Failed to load script. This is expected in local development.');
      }
    };
    
    document.head.appendChild(script);
  }
  
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectScript);
  } else {
    injectScript();
  }
})();
