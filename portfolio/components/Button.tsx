"use client";

import React, { ReactNode } from "react";
import { useCursorTracker } from "@/hooks/useCursorTracker";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  glowColor?: "blue" | "green";
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className = "",
  onClick,
  href,
  target,
  rel,
  glowColor = "blue",
  disabled = false,
}: ButtonProps) => {
  const { elementRef, cursorPosition } = useCursorTracker(150);
  const glowClass =
    glowColor === "blue"
      ? "shadow-neon-blue hover:shadow-neon-blue-lg"
      : "shadow-neon-green hover:shadow-neon-green-lg";

  const baseClasses = `
    relative px-6 py-3 rounded-lg font-medium transition-all duration-200
    border border-neon-${glowColor} text-neon-${glowColor}
    hover:scale-105 active:scale-95
    ${glowClass}
    ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
    ${className}
  `;

  const glowStyle = {
    boxShadow:
      glowColor === "blue"
        ? `0 0 ${Math.max(0, cursorPosition.intensity * 20)}px rgba(0, 128, 255, ${cursorPosition.intensity * 0.6})`
        : `0 0 ${Math.max(0, cursorPosition.intensity * 20)}px rgba(0, 255, 65, ${cursorPosition.intensity * 0.6})`,
  };

  const content = (
    <div ref={elementRef} className={baseClasses} style={glowStyle}>
      {children}
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className="no-underline"
        onClick={disabled ? (e) => e.preventDefault() : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={elementRef as any}
      className={baseClasses}
      onClick={onClick}
      disabled={disabled}
      style={glowStyle}
    >
      {children}
    </button>
  );
};
