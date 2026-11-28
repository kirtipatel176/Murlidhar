"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";

export function InitialLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const hasSeenLoader = sessionStorage.getItem("murlidhar_intro_seen");
    if (hasSeenLoader) {
      return;
    }

    const showTimer = setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem("murlidhar_intro_seen", "true");
    }, 0);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 1500);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="murlidhar-intro"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#ffffff] px-6"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <Image
              src="/images/murlidhar-icon.jpg"
              alt=""
              width={64}
              height={44}
              priority
              className="mb-3 h-10 w-auto object-contain mix-blend-multiply"
            />
            <Image
              src="/images/murlidhar-logo.jpg"
              alt="Murlidhar Ply & Hardware"
              width={280}
              height={93}
              priority
              className="w-56 sm:w-72 h-auto object-contain mix-blend-multiply"
            />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="mt-4 text-xs font-medium tracking-[0.2em] uppercase text-[#121317]/60"
            >
              Kapadvanj · Gujarat
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 h-[2px] w-40 origin-left rounded-full bg-gradient-to-r from-[#121317] via-[#b7bfd9] to-[#121317]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
