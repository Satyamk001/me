import { useEffect, useState, type RefObject } from "react";

// Start loading just before the section enters view, and keep it ready on return.
export function useNearViewport(ref: RefObject<Element | null>, rootMargin = "600px 0px") {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setReady(true);
    }, { rootMargin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return ready;
}
