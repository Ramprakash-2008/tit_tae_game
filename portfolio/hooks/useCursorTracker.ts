"use client";

import { useEffect, useRef, useState } from "react";

interface CursorPosition {
  x: number;
  y: number;
  distance: number;
  intensity: number;
}

export const useCursorTracker = (
  maxDistance: number = 150,
  onPositionChange?: (position: CursorPosition) => void
) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [cursorPosition, setCursorPosition] = useState<CursorPosition>({
    x: 0,
    y: 0,
    distance: maxDistance,
    intensity: 0,
  });

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const elementCenterX = rect.left + rect.width / 2;
      const elementCenterY = rect.top + rect.height / 2;

      const distance = Math.sqrt(
        Math.pow(event.clientX - elementCenterX, 2) +
          Math.pow(event.clientY - elementCenterY, 2)
      );

      const intensity = Math.max(0, 1 - distance / maxDistance);

      const position: CursorPosition = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        distance,
        intensity: intensity > 0.1 ? intensity : 0,
      };

      setCursorPosition(position);
      onPositionChange?.(position);
    };

    const handleMouseLeave = () => {
      setCursorPosition({
        x: 0,
        y: 0,
        distance: maxDistance,
        intensity: 0,
      });
    };

    document.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [maxDistance, onPositionChange]);

  return { elementRef, cursorPosition };
};
