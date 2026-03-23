"use client";

import { motion } from "framer-motion";
import { SkillCard } from "./SkillCard";
import { SKILLS } from "@/lib/constants";

export const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-neon-dark via-neon-secondary to-neon-dark"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-blue to-neon-green bg-clip-text text-transparent">
              Technical Skills
            </span>
          </h2>
          <p className="text-text-secondary text-lg">
            Programming languages and technologies I&apos;ve mastered
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {SKILLS.map((skill) => (
            <motion.div key={skill.name} variants={itemVariants}>
              <SkillCard
                name={skill.name}
                level={skill.level}
                description={skill.description}
                iconName={skill.icon}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
