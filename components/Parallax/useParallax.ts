import { useEffect, useState, useCallback } from "react";

export const useParallax = () => {
  const [isFixed, setIsFixed] = useState(false);

  const handleScroll = useCallback(() => {
    const heroHeight = window.innerHeight * 0.8;
    const scrolled = window.scrollY;

    if (scrolled >= heroHeight) {
      setIsFixed(true);
    } else {
      setIsFixed(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return isFixed;
};
