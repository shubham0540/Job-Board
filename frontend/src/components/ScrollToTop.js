import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Global component that automatically scrolls to top on every route change
 * This component should be placed inside the Router but outside of individual pages
 * to ensure it works for all navigation
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Force scroll to top on every route change
    // Use multiple methods to ensure it works across different browsers
    const scrollToTop = () => {
      // Method 1: window.scrollTo
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
      
      // Method 2: document.documentElement.scrollTop (fallback)
      if (document.documentElement) {
        document.documentElement.scrollTop = 0;
      }
      
      // Method 3: document.body.scrollTop (fallback)
      if (document.body) {
        document.body.scrollTop = 0;
      }
      
      // Method 4: Force immediate scroll (no smooth animation as fallback)
      setTimeout(() => {
        window.scrollTo(0, 0);
        if (document.documentElement) {
          document.documentElement.scrollTop = 0;
        }
        if (document.body) {
          document.body.scrollTop = 0;
        }
      }, 100);
    };

    // Execute immediately
    scrollToTop();
    
    // Also execute after a small delay to ensure DOM is ready
    const timeoutId = setTimeout(scrollToTop, 50);
    
    return () => clearTimeout(timeoutId);
  }, [pathname]);

  return null; // This component doesn't render anything
};

export default ScrollToTop;
