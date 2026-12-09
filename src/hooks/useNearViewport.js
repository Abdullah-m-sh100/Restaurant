import { useEffect, useRef, useState } from "react";

// Returns [ref, seen]: `seen` flips to true (once) when the element is within
// `margin` of the viewport. Used to defer heavy assets that sit far below the fold.
export default function useNearViewport(margin = "600px") {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: `${margin} 0px` },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin, seen]);

  return [ref, seen];
}
