"use client";

import { motion } from "framer-motion";
import { useCursorTracker } from "@/hooks/useCursorTracker";
import { Button } from "./Button";
import * as FIcons from "react-icons/fi";
import { CONTACT_LINKS, PERSONAL_INFO } from "@/lib/constants";

const ContactLink = ({
  icon: IconComponent,
  label,
  value,
  href,
  color,
}: {
  icon: React.ComponentType<{ size: number }>;
  label: string;
  value: string;
  href: string;
  color: string;
}) => {
  const { elementRef, cursorPosition } = useCursorTracker(120);

  const glowStyle = {
    boxShadow: `0 0 ${Math.max(0, cursorPosition.intensity * 25)}px rgba(0, 128, 255, ${cursorPosition.intensity * 0.7})`,
  };

  return (
    <a
      href={href}
      target={label === "GitHub" ? "_blank" : undefined}
      rel={label === "GitHub" ? "noopener noreferrer" : undefined}
      className="text-decoration-none"
    >
      <div
        ref={elementRef}
        className={`
          p-6 bg-neon-secondary border-2 border-neon-blue rounded-xl
          transition-all duration-300 transform hover:scale-105 hover:border-neon-green
          text-center cursor-pointer group
        `}
        style={glowStyle}
      >
        <div className="text-4xl mb-3 text-neon-blue group-hover:text-neon-green transition-colors">
          <IconComponent size={40} />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">{label}</h3>
        <p className="text-text-secondary text-sm">{value}</p>
      </div>
    </a>
  );
};

export const Contact = () => {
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
      id="contact"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-neon-dark via-neon-secondary to-neon-dark"
    >
      <div className="max-w-6xl mx-auto">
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
              Get In Touch
            </span>
          </h2>
          <p className="text-text-secondary text-lg">
            Feel free to reach out. I&apos;m always interested in hearing about new opportunities
            and collaborations.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants}>
            <ContactLink
              icon={FIcons.FiMail}
              label="Email"
              value={PERSONAL_INFO.email}
              href={`mailto:${PERSONAL_INFO.email}`}
              color="text-neon-green"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <ContactLink
              icon={FIcons.FiGithub}
              label="GitHub"
              value="Ramprakash-2008"
              href={PERSONAL_INFO.github}
              color="text-neon-blue"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <ContactLink
              icon={FIcons.FiPhone}
              label="Phone"
              value={PERSONAL_INFO.phone}
              href={`tel:${PERSONAL_INFO.phone}`}
              color="text-neon-green"
            />
          </motion.div>
        </motion.div>

        {/* Additional CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-text-secondary mb-6">
            Or send me a message directly:
          </p>
          <Button
            glowColor="green"
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-lg"
          >
            Send an Email
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
