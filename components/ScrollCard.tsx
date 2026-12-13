"use client";

import React from "react";
import { motion } from "framer-motion";

interface ScrollCardProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export default function ScrollCard({ children, id, className = "" }: ScrollCardProps) {
  return (
    <div id={id} className="snap-center min-h-[88vh] flex items-center justify-center py-4">
      <motion.section
        initial={{ opacity: 0, scale: 0.9, y: 35 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 24,
          mass: 0.8,
        }}
        className={`w-full origin-center ${className}`}
      >
        {children}
      </motion.section>
    </div>
  );
}
