"use client";

import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";

interface AnimatedSectionProps extends PropsWithChildren {
  className?: string;
  delay?: number;
  id?: string;
  "data-polish"?: string;
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
  id,
  "data-polish": dataPolish,
}: AnimatedSectionProps) {
  return (
    <motion.section
      id={id}
      data-polish={dataPolish}
      className={className}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.35, ease: "easeOut", delay }}
    >
      {children}
    </motion.section>
  );
}
