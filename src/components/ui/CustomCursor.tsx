"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = "none";

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        window.getComputedStyle(target).cursor === "pointer"
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.body.style.cursor = "auto";
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center mix-blend-difference hidden md:flex"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      >
        <div className={`relative flex h-full w-full items-center justify-center rounded-full border border-accent transition-all duration-300 ${isHovering ? 'bg-accent/20 border-accent' : 'border-white/50'}`}>
          <div className="absolute h-1 w-1 rounded-full bg-accent" />
          {isHovering && (
            <>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-accent/50" 
              />
              <div className="absolute -left-1 top-1/2 h-[1px] w-2 bg-accent/80" />
              <div className="absolute -right-1 top-1/2 h-[1px] w-2 bg-accent/80" />
              <div className="absolute -top-1 left-1/2 h-2 w-[1px] bg-accent/80" />
              <div className="absolute -bottom-1 left-1/2 h-2 w-[1px] bg-accent/80" />
            </>
          )}
        </div>
      </motion.div>
    </>
  );
}
