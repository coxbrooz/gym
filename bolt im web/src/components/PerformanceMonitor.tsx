import { useEffect } from 'react';

interface Metric {
  name: string;
  value: number;
  id?: string;
  delta?: number;
}

// Web Vitals measurement (fallback implementation)
const reportWebVitals = (onPerfEntry?: (metric: Metric) => void) => {
  if (onPerfEntry && typeof onPerfEntry === 'function') {
    // Fallback performance measurements
    if ('performance' in window) {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      
      // First Contentful Paint approximation
      const fcp = navigation.responseEnd - navigation.fetchStart;
      onPerfEntry({ name: 'FCP', value: fcp });
      
      // Largest Contentful Paint approximation
      const lcp = navigation.loadEventEnd - navigation.fetchStart;
      onPerfEntry({ name: 'LCP', value: lcp });
      
      // Time to First Byte
      const ttfb = navigation.responseStart - navigation.fetchStart;
      onPerfEntry({ name: 'TTFB', value: ttfb });
    }
  }
};

// Performance monitoring component
const PerformanceMonitor = () => {
  useEffect(() => {
    // Only run in production
    if (import.meta.env.PROD) {
      // Report web vitals
      reportWebVitals((metric) => {
        console.log('Web Vital:', metric.name, metric.value);
        
        // You can send this data to your analytics service
        // Example: analytics.track('web_vital', metric);
      });

      // Monitor page load performance
      if ('performance' in window && 'getEntriesByType' in performance) {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.entryType === 'navigation') {
              const navigationEntry = entry as PerformanceNavigationTiming;
              console.log('Page Load Time:', navigationEntry.loadEventEnd - navigationEntry.fetchStart, 'ms');
            }
          }
        });
        
        observer.observe({ entryTypes: ['navigation'] });
      }

      // Monitor resource loading
      if ('performance' in window) {
        const logResourceTiming = () => {
          const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
          resources.forEach((resource) => {
            if (resource.duration > 1000) { // Log slow resources (>1s)
              console.warn('Slow resource:', resource.name, resource.duration, 'ms');
            }
          });
        };

        // Log after initial load
        setTimeout(logResourceTiming, 5000);
      }
    }
  }, []);

  return null; // This component doesn't render anything
};

export default PerformanceMonitor;
