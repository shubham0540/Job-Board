import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Custom hook to scroll to top when component mounts AND when route changes
 * This ensures the page scrolls to top on every navigation
 */
export const useScrollToTop = () => {
  const location = useLocation();

  const forceScrollToTop = () => {
    // Multiple methods to ensure scrolling works
    try {
      // Method 1: Smooth scroll
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
      
      // Method 2: Direct scroll property assignment
      if (document.documentElement) {
        document.documentElement.scrollTop = 0;
      }
      if (document.body) {
        document.body.scrollTop = 0;
      }
      
      // Method 3: Force immediate scroll after a delay
      setTimeout(() => {
        window.scrollTo(0, 0);
        if (document.documentElement) {
          document.documentElement.scrollTop = 0;
        }
        if (document.body) {
          document.body.scrollTop = 0;
        }
      }, 100);
      
      // Method 4: Additional fallback
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 200);
    } catch (error) {
      // Fallback to immediate scroll
      window.scrollTo(0, 0);
    }
  };

  useEffect(() => {
    // Scroll to top when component mounts
    forceScrollToTop();
  }, []);

  useEffect(() => {
    // Scroll to top on every route change
    forceScrollToTop();
  }, [location.pathname]); // This will trigger on every route change
};

/**
 * Custom hook to scroll to top on tab visibility and page focus
 * Use this hook in pages that should scroll to top when user returns to the tab
 */
export const useScrollToTopOnFocus = () => {
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        // Scroll to top when tab becomes visible
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'smooth'
        });
      }
    };

    const handleFocus = () => {
      // Scroll to top when window gains focus
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    };

    const handlePageShow = () => {
      // Scroll to top when page is shown (back/forward navigation)
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    };

    // Listen for tab visibility changes
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    // Listen for window focus (when user returns to the tab)
    window.addEventListener('focus', handleFocus);
    
    // Listen for page show (when user navigates back to the page)
    window.addEventListener('pageshow', handlePageShow);

    // Cleanup event listeners
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);
};
