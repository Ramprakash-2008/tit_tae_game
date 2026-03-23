"use client";

import React, { useState } from "react";
import { useCursorTracker } from "@/hooks/useCursorTracker";
import {
  SiC,
  SiCplusplus,
  SiPython,
  SiHtml5,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

interface SkillCardProps {
  name: string;
  level: string;
  description: string;
  iconName: string;
}

export const SkillCard: React.FC<SkillCardProps> = ({
  name,
  level,
  description,
  iconName,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const { elementRef, cursorPosition } = useCursorTracker(120);

  // Map icon names to actual icon components
  const iconMap: Record<string, React.ComponentType<{ size: number }>> = {
    SiC: SiC,
    SiCplusplus: SiCplusplus,
    SiPython: SiPython,
    FaJava: FaJava,
    SiHtml5: SiHtml5,
  };

  const IconComponent = iconMap[iconName];

  const glowStyle = {
    boxShadow: `0 0 ${Math.max(0, cursorPosition.intensity * 25)}px rgba(0, 128, 255, ${cursorPosition.intensity * 0.7})`,
  };

  return (
    <div
      ref={elementRef}
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          p-6 bg-neon-secondary border-2 border-neon-blue rounded-xl
          transition-all duration-300 transform
          hover:scale-105 hover:border-neon-green
          ${isHovered ? "shadow-neon-blue-lg" : "shadow-neon-blue"}
        `}
        style={glowStyle}
      >
        {/* Icon */}
        <div
          className={`
            mb-4 text-5xl
            transition-all duration-300
            ${isHovered ? "text-neon-green scale-110" : "text-neon-blue"}
          `}
        >
          {IconComponent ? <IconComponent size={50} /> : name[0]}
        </div>

        {/* Name and Level */}
        <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
        <p className="text-sm text-neon-green font-semibold mb-3">{level}</p>

        {/* Description */}
        <p className="text-text-secondary text-sm leading-relaxed">{description}</p>

        {/* Tooltip animation */}
        {isHovered && (
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-neon-green text-black px-3 py-1 rounded text-xs font-bold">
            Click to learn more
          </div>
        )}
      </div>
    </div>
  );
};
