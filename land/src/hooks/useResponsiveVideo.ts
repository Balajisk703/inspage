import { useState, useEffect } from 'react';

const useResponsiveVideo = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768); // Mobile breakpoint
    };

    // Check on initial load
    checkScreenSize();

    // Add event listener for window resize
    window.addEventListener('resize', checkScreenSize);

    // Cleanup event listener
    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  return {
    videoSrc: isMobile ? './mobif.mp4' : './hero.mp4',
    isMobile
  };
};

export default useResponsiveVideo;