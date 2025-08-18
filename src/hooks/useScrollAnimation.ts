import { useEffect, useState, useRef } from 'react';

export const useScrollAnimation = (threshold: number = 0.1, delay: number = 0) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Add a longer delay for smoother animations
          setTimeout(() => setIsVisible(true), delay + 200);
        }
      },
      { 
        threshold,
        rootMargin: '0px 0px -50px 0px' // Trigger animation slightly before element comes into view
      }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold, delay]);

  return { ref, isVisible };
};

export const useStaggeredAnimation = (itemCount: number, baseDelay: number = 150) => {
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(itemCount).fill(false));
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Stagger the animations with longer delays for smoother effect
          for (let i = 0; i < itemCount; i++) {
            setTimeout(() => {
              setVisibleItems(prev => {
                const newState = [...prev];
                newState[i] = true;
                return newState;
              });
            }, i * baseDelay + 300); // Add initial delay for smoother start
          }
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Trigger animation slightly before element comes into view
      }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [itemCount, baseDelay]);

  return { ref, visibleItems };
};