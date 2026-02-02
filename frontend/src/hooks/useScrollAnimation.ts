import { useEffect } from 'react';

export const useScrollAnimation = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-visible');
            // Stop observing after animation triggers
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll('.animate-text, .animate-image');
    animatedElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);
};
