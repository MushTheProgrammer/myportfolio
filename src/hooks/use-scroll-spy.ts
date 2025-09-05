'use client';

import { useState, useEffect } from 'react';

export function useScrollSpy(
  selectors: string[],
  options?: IntersectionObserverInit
) {
  const [activeId, setActiveId] = useState<string>();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
          // Do not break here, to allow multiple intersecting to be processed.
          // The last one in view will be the active one.
        }
      }
    }, options);

    const elements = selectors
      .map((selector) => document.querySelector(selector))
      .filter((element): element is Element => element !== null);

    elements.forEach((element) => observer.observe(element));

    return () => {
      elements.forEach((element) => observer.unobserve(element));
    };
  }, [selectors, options]);

  return activeId;
}
