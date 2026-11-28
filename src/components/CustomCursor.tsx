import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isPointer, setIsPointer] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth fluid spring physics for outer ring
  const springConfig = { damping: 28, stiffness: 400, mass: 0.4 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  // Ultra-fast responsive dot spring
  const dotConfig = { damping: 45, stiffness: 900, mass: 0.1 };
  const dotX = useSpring(mouseX, dotConfig);
  const dotY = useSpring(mouseY, dotConfig);

  useEffect(() => {
    // Detect mobile touch devices
    if (window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Check for custom cursor badge text
      const cursorTarget = target.closest("[data-cursor]") as HTMLElement | null;
      if (cursorTarget) {
        setCursorText(cursorTarget.getAttribute("data-cursor") || "VIEW");
        setIsPointer(true);
        return;
      } else {
        setCursorText("");
      }

      // Check if hovering over any clickable / interactive element
      const interactive = target.closest(
        "a, button, input, textarea, select, [role='button'], .cursor-pointer, [tabindex='0']"
      );
      setIsPointer(!!interactive);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  // Completely disabled on mobile and touch devices
  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Outer Round Circle (Ghol Dayra) Follower */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: 1,
          scale: cursorText ? 1 : isPointer ? 1.6 : 1,
          width: cursorText ? 72 : 36,
          height: cursorText ? 72 : 36,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 25 }}
      >
        <div
          className={`w-full h-full rounded-full transition-all duration-200 flex items-center justify-center ${
            cursorText
              ? "bg-[#00f541] text-[#000000] font-bold text-[11px] tracking-widest shadow-[0_0_30px_rgba(0,245,65,0.7)]"
              : isPointer
              ? "border-2 border-[#00f541] bg-[#00f541]/15 backdrop-blur-[1px] shadow-[0_0_20px_rgba(0,245,65,0.4)]"
              : "border border-[#00f541]/70 bg-[#00f541]/5 shadow-[0_0_12px_rgba(0,245,65,0.2)]"
          }`}
        >
          {cursorText && <span className="uppercase select-none">{cursorText}</span>}
        </div>
      </motion.div>

      {/* Inner Precision Neon Green Center Dot */}
      {!cursorText && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
          style={{
            x: dotX,
            y: dotY,
          }}
          animate={{
            scale: isPointer ? 0.6 : 1,
            opacity: 1,
          }}
          transition={{ duration: 0.15 }}
        >
          <div className="w-2 h-2 rounded-full bg-[#00f541] shadow-[0_0_10px_#00f541]" />
        </motion.div>
      )}
    </>
  );
}
