"use client";

import { motion } from "framer-motion";
import { Button } from "./Button";

export const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-neon-dark via-neon-dark to-neon-secondary"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-neon-green rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            y: [0, 50, 0],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-72 h-72 bg-neon-blue rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            y: [0, -50, 0],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Name */}
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 tracking-tight"
          variants={itemVariants}
        >
          <span className="bg-gradient-to-r from-neon-green via-neon-blue to-neon-green bg-clip-text text-transparent">
            RAMPRAKASH R
          </span>
        </motion.h1>

        {/* Role */}
        <motion.p
          className="text-xl sm:text-2xl text-neon-green mb-4"
          variants={itemVariants}
        >
          C/C++ Intermediate Student
        </motion.p>

        {/* Description */}
        <motion.p
          className="text-lg sm:text-xl text-text-secondary mb-12 max-w-2xl mx-auto leading-relaxed"
          variants={itemVariants}
        >
          Passionate about competitive programming and problem-solving. Specialized in{" "}
          <span className="text-neon-green">C/C++</span> with a solid foundation in multiple
          programming languages.
        </motion.p>

        {/* Skills Summary */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          variants={itemVariants}
        >
          {["C", "C++", "Python", "Java", "HTML"].map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 border border-neon-blue rounded-full text-neon-blue text-sm font-medium shadow-neon-blue transition-all duration-300 hover:shadow-neon-blue-lg"
            >
              {skill}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-6"
          variants={itemVariants}
        >
          <Button glowColor="green" className="text-lg">
            ↓ Explore My Work
          </Button>
          <Button
            glowColor="blue"
            href="https://github.com/Ramprakash-2008"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg"
          >
            View on GitHub
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      >
        <div className="text-neon-green text-sm font-medium">Scroll to explore</div>
      </motion.div>
    </section>
  );
};
