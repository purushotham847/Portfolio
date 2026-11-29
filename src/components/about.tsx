"use client";

import {
  motion,
  type Variants,
  type Transition,
} from "framer-motion";
import { Bebas_Neue } from "next/font/google";
import { useRef } from "react";
import Image from "next/image";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Intro() {
  const aboutRef = useRef(null);

  const photoVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      rotate: -10,
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.8,
      } as Transition,
    },
    hover: {
      scale: 1.05,
      rotate: 5,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 10,
      } as Transition,
    },
  };

  const floatingAnimation = {
    y: [-10, 10, -10],
    rotate: [-2, 2, -2],
  };

  const floatingTransition: Transition = {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  };

  const borderVariants: Variants = {
    rest: {
      boxShadow: "0 0 0px rgba(var(--glow), 0)",
    },
    hover: {
      boxShadow: "0 0 30px rgba(var(--glow), 0.3)",
      transition: {
        duration: 0.3,
      } as Transition,
    },
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <main
      id="about"
      className="relative min-h-screen overflow-hidden bg-[rgb(var(--bg))] text-[rgb(var(--text))] px-4 sm:px-6 md:px-12"
    >
      {/* Background decorative elements */}
      <div className="absolute top-10 left-4 sm:left-10 h-28 w-28 sm:h-40 sm:w-40 rounded-full bg-[rgb(var(--glow)/0.15)] blur-3xl" />
      <div className="absolute bottom-10 right-4 sm:right-10 h-32 w-32 sm:h-52 sm:w-52 rounded-full bg-[rgb(var(--glow)/0.15)] blur-3xl" />

      {/* About Section */}
      <section
        ref={aboutRef}
        className="relative flex min-h-screen items-center justify-center py-20"
      >
        <div className="w-full max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Photos Side */}
            <motion.div
              className="relative order-2 lg:order-1"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Photo with 3D floating effect */}
                <motion.div
                  className="relative z-10"
                  variants={photoVariants}
                  animate={floatingAnimation}
                  transition={floatingTransition}
                >
                  <motion.div
                    className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 mx-auto overflow-hidden rounded-2xl border-2 border-[rgb(var(--border))]"
                    variants={borderVariants}
                    initial="rest"
                    whileHover="hover"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--glow)/0.2)] to-transparent z-10" />
                    <Image
                      src={`${basePath}/myImages/img-2.jpeg`}
                      alt="Purushotham BM"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 192px, (max-width: 1024px) 256px, 288px"
                      priority
                    />
                  </motion.div>
                </motion.div>

                {/* Secondary Photo - Offset with rotation */}
                <motion.div
                  className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 w-40 h-40 sm:w-48 sm:h-48 lg:w-52 lg:h-52 z-0"
                  initial={{ opacity: 0, x: 50, rotate: 15 }}
                  whileInView={{ opacity: 1, x: 0, rotate: 5 }}
                  viewport={{ once: true }}
                  transition={
                    { delay: 0.4, type: "spring", stiffness: 80 } as Transition
                  }
                  whileHover={{
                    scale: 1.1,
                    rotate: 0,
                    zIndex: 20,
                    transition: {
                      type: "spring",
                      stiffness: 300,
                    } as Transition,
                  }}
                >
                  <div className="relative w-full h-full rounded-xl overflow-hidden border-2 border-[rgb(var(--border))] shadow-xl">
                    <Image
                      src={`${basePath}/myImages/img-4.jpeg`}
                      alt="Purushotham BM - Portrait"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 160px, (max-width: 1024px) 192px, 208px"
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-[rgb(var(--bg))/0.6] to-transparent"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </motion.div>

                {/* Small accent photo */}
                <motion.div
                  className="absolute -top-6 -left-4 sm:-top-8 sm:-left-8 w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden border-2 border-[rgb(var(--border))] z-10"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={
                    { delay: 0.6, type: "spring", stiffness: 200 } as Transition
                  }
                  whileHover={{
                    scale: 1.2,
                    rotate: 360,
                    transition: { duration: 0.6 } as Transition,
                  }}
                >
                  <Image
                    src={`${basePath}/myImages/img-3.jpeg`}
                    alt="Purushotham BM - Candid"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 80px, (max-width: 1024px) 96px, 112px"
                  />
                </motion.div>

                {/* Decorative elements */}
                <motion.div
                  className="absolute top-1/2 -right-2 w-8 h-8 rounded-full bg-[rgb(var(--glow)/0.2)] blur-sm"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={
                    {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    } as Transition
                  }
                />
              </div>
            </motion.div>

            {/* Text Content Side */}
            <motion.div
              className="order-1 lg:order-2 text-center lg:text-left"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 } as Transition}
            >
              <div className="flex  items-center justify-between  mb-3 sm:mb-4  gap-2">
                <motion.span
                  className="inline-block text-xs sm:text-sm uppercase tracking-[0.3em] text-[rgb(var(--glow))]"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 } as Transition}
                >
                  About Me
                </motion.span>

                <motion.a
                  href="https://drive.google.com/file/d/1igAq66nnOCZyX04BvIu5tZ3aCqWFmbkT/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl border border-[rgb(var(--border))] text-sm text-[rgb(var(--muted))] 
                                      hover:border-[rgb(var(--glow))] hover:text-[rgb(var(--text))] 
                                      bg-[rgb(var(--card))/0.5] backdrop-blur-sm transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Resume
                </motion.a>
              </div>

              <motion.h2
                className={`${bebas.className} text-3xl sm:text-4xl lg:text-5xl uppercase mb-4 sm:mb-6`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 } as Transition}
              >
                Engineering
                <br />
                Intelligent Products
              </motion.h2>

              <motion.p
                className="text-sm sm:text-base text-[rgb(var(--muted))] leading-relaxed max-w-lg mx-auto lg:mx-0 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 } as Transition}
              >
                I&apos;m a Full Stack AI Engineer with experience building
                end-to-end AI applications — from multimodal deep learning and
                LLM-powered agents to production-grade backend services. I
                combine strong machine learning foundations with full-stack
                engineering to ship intelligent, reliable products.
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-2 sm:gap-3 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 } as Transition}
              >
                {[
                  "Python",
                  "PyTorch",
                  "LangChain",
                  "FastAPI",
                  "React",
                  "Next.js",
                ].map(
                  (skill, index) => (
                    <motion.span
                      key={skill}
                      className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm rounded-full 
                      border border-[rgb(var(--border))] bg-[rgb(var(--card))] 
                      text-[rgb(var(--muted))] hover:border-[rgb(var(--glow))] 
                      hover:text-[rgb(var(--glow))] transition-colors cursor-default"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7 + index * 0.1 } as Transition}
                    >
                      {skill}
                    </motion.span>
                  ),
                )}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
