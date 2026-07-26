'use client';
import { useEffect } from 'react';

export default function AOSInit() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.getAttribute('data-aos-delay');
            if (delay) {
              setTimeout(() => el.classList.add('aos-animate'), parseInt(delay));
            } else {
              el.classList.add('aos-animate');
            }
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px 0px' }
    );

    // Observar elementos existentes y nuevos (para renderizado dinámico)
    const observe = () => {
      document.querySelectorAll('[data-aos]:not(.aos-animate)').forEach((el) => {
        observer.observe(el);
      });
    };

    observe();

    // Re-observar en caso de mutaciones del DOM con debounce
    let timeoutId: ReturnType<typeof setTimeout>;
    const mutationObserver = new MutationObserver(() => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(observe, 150);
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      clearTimeout(timeoutId);
    };
  }, []);

  return null;
}
