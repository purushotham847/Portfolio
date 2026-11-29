"use client";

import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});

export default function Intro() {
  const { theme, setTheme } = useTheme();

  return (
    <main id="intro" className="relative min-h-screen overflow-hidden bg-[rgb(var(--bg))] text-[rgb(var(--text))] px-4 sm:px-6 md:px-12">
      <div className="absolute top-10 left-4 sm:left-10 h-28 w-28 sm:h-40 sm:w-40 rounded-full bg-[rgb(var(--glow)/0.15)] blur-3xl" />
      <div className="absolute bottom-10 right-4 sm:right-10 h-32 w-32 sm:h-52 sm:w-52 rounded-full bg-[rgb(var(--glow)/0.15)] blur-3xl" />

      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20">
        <motion.button
          className="rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-2.5 sm:p-3"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() =>
            setTheme(theme === "dark" ? "light" : "dark")
          }
        >
          <AnimatePresence mode="wait">
            {theme &&
              (theme === "dark" ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Sun size={18} className="sm:h-5 sm:w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 90, opacity: 0, scale: 0 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Moon size={18} className="sm:h-5 sm:w-5" />
                </motion.div>
              ))}
          </AnimatePresence>
        </motion.button>
      </div>

      <section className="flex min-h-screen items-center justify-center">
        <div className="w-full max-w-6xl text-center">
          <motion.p
            className="mb-3 sm:mb-4 text-[10px] sm:text-sm uppercase tracking-[0.35em] sm:tracking-[0.4em] text-[rgb(var(--muted))]"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            Full Stack AI Engineer
          </motion.p>

          <motion.h1
            className={`${bebas.className} uppercase leading-none text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] xl:text-[11rem]`}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            PURUSHOTHAM BM
          </motion.h1>

          <motion.p
            className="mx-auto mt-4 sm:mt-5 max-w-xs sm:max-w-lg md:max-w-2xl text-xs sm:text-sm md:text-base text-[rgb(var(--muted))] leading-relaxed px-2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Building end-to-end AI applications — multimodal deep learning, LLM-powered agents, and production-grade full-stack systems.
          </motion.p>

          <motion.div
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            
          </motion.div>
        </div>
      </section>
    </main>
  );
}