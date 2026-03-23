"use client";

import { useState } from "react";
import { useCursorTracker } from "@/hooks/useCursorTracker";
import { Button } from "./Button";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  category: string;
  github: string;
  demo: string;
  image?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  technologies,
  category,
  github,
  demo,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const { elementRef, cursorPosition } = useCursorTracker(150);

  const glowStyle = {
    boxShadow: `0 0 ${Math.max(0, cursorPosition.intensity * 30)}px rgba(0, 255, 65, ${cursorPosition.intensity * 0.6})`,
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
          h-full p-6 sm:p-8 bg-gradient-to-b from-neon-secondary to-neon-dark
          border-2 border-neon-green rounded-xl
          transition-all duration-300 transform
          hover:scale-105 hover:border-neon-blue
          ${isHovered ? "shadow-neon-green-lg" : "shadow-neon-green"}
        `}
        style={glowStyle}
      >
        {/* Category Badge */}
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-block px-3 py-1 bg-neon-blue/20 text-neon-blue text-xs font-semibold rounded-full border border-neon-blue/50">
            {category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-2xl sm:text-xl font-bold text-white mb-3 line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-text-secondary text-sm sm:text-base mb-4 leading-relaxed line-clamp-3">
          {description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-2 py-1 bg-neon-blue/10 text-neon-blue border border-neon-blue/30 rounded"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-start flex-wrap">
          <Button
            glowColor="blue"
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm px-4 py-2"
          >
            Code
          </Button>
          {demo !== "#" && (
            <Button
              glowColor="green"
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-4 py-2"
            >
              Demo
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
