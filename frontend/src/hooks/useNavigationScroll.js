import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Aggressive navigation scroll hook that ensures pages always start at the top
 * This hook uses multiple methods and timing to guarantee scrolling works
 */
export const useNavigationScroll = () => {
  const location = useLocation();

  useEffect(() => {
    // Function to force scroll to top using multiple methods
    const forceScrollToTop = () => {
      // Method 1: Immediate scroll
      window.scrollTo(0, 0);
      
      // Method 2: Smooth scroll
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
      
      // Method 3: Direct DOM manipulation
      if (document.documentElement) {
        document.documentElement.scrollTop = 0;
        document.documentElement.scrollLeft = 0;
      }
      if (document.body) {
        document.body.scrollTop = 0;
        document.body.scrollLeft = 0;
      }
      
      // Method 4: Force scroll after DOM updates
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        if (document.documentElement) {
          document.documentElement.scrollTop = 0;
        }
        if (document.body) {
          document.body.scrollTop = 0;
        }
      });
      
      // Method 5: Additional fallback with delay
      setTimeout(() => {
        window.scrollTo(0, 0);
        if (document.documentElement) {
          document.documentElement.scrollTop = 0;
        }
        if (document.body) {
          document.body.scrollTop = 0;
        }
      }, 50);
      
      // Method 6: Final fallback
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 150);
    };

    // Execute immediately
    forceScrollToTop();
    
    // Also execute after a small delay to ensure DOM is ready
    const timeoutId = setTimeout(forceScrollToTop, 10);
    
    return () => clearTimeout(timeoutId);
  }, [location.pathname]); // This triggers on every route change
};
