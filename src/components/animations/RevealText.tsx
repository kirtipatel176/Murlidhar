"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface RevealTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
}

export function RevealText({
  text,
  className,
  as: Tag = "h2",
  delay = 0,
}: RevealTextProps) {
  const words = text.split(" ");
  const isHeroHeading = Tag === "h1";

  return (
    <Tag className={cn("overflow-hidden", className)}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "105%", opacity: 0 }}
            animate={isHeroHeading ? { y: "0%", opacity: 1 } : undefined}
            whileInView={isHeroHeading ? undefined : { y: "0%", opacity: 1 }}
            viewport={isHeroHeading ? undefined : { once: true, amount: "some" }}
            transition={{
              duration: 0.65,
              delay: delay + idx * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
