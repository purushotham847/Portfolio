// components/Skills.tsx
"use client";

import { motion, AnimatePresence, type Variants, type Transition } from "framer-motion";
import { Code2, Server, Brain, Cpu, Sparkles } from "lucide-react";
import { Bebas_Neue } from "next/font/google";
import { useState } from "react";
import Image from "next/image";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Skills Data with icon paths
const skillCategories = [
  {
    id: "frontend",
    icon: Code2,
    title: "Frontend",

    skills: [
      {
        name: "React",
        icon: "/tech-icons/react-original.svg",
        color: "#61DAFB",
      },
      {
        name: "Next.js",
        icon: "/tech-icons/nextjs.svg",
        color: "#000000",
      },
      {
        name: "TypeScript",
        icon: "/tech-icons/typescript.svg",
        color: "#3178C6",
      },
      {
        name: "Tailwind CSS",
        icon: "/tech-icons/tailwindcss.svg",
        color: "#06B6D4",
      },
      {
        name: "JavaScript",
        icon: "/tech-icons/javascript.svg",
        color: "#F7DF1E",
      },
      {
        name: "HTML5",
        icon: "/tech-icons/html5.svg",
        color: "#E34F26",
      },
    ],
  },
  {
    id: "backend",
    icon: Server,
    title: "Backend",

    skills: [
      {
        name: "Python",
        icon: "/tech-icons/python.svg",
        color: "#3776AB",
      },
      {
        name: "Django",
        icon: "/tech-icons/django.svg",
        color: "#092E20",
      },
      {
        name: "FastAPI",
        icon: "/tech-icons/fastapi.svg",
        color: "#009688",
      },
      {
        name: "REST APIs",
        icon: "/tech-icons/rest.svg",
        color: "#6B7280",
      },
      {
        name: "PostgreSQL",
        icon: "/tech-icons/postgresql.svg",
        color: "#4169E1",
      },
      {
        name: "MySQL",
        icon: "/tech-icons/mysql.svg",
        color: "#4479A1",
      },
    ],
  },
  {
    id: "ai",
    icon: Brain,
    title: "AI & ML",

    skills: [
      {
        name: "PyTorch",
        icon: "/tech-icons/pytorch.svg",
        color: "#EE4C2C",
      },
      {
        name: "Scikit-learn",
        icon: "/tech-icons/scikitlearn.svg",
        color: "#F7931E",
      },
      {
        name: "Hugging Face",
        icon: "/tech-icons/huggingface.svg",
        color: "#FFD21E",
      },
      {
        name: "XGBoost",
        icon: "/tech-icons/xgboost.svg",
        color: "#189AB4",
      },
      {
        name: "LangChain",
        icon: "/tech-icons/langchain.svg",
        color: "#1C3C3C",
      },
      {
        name: "LangGraph",
        icon: "/tech-icons/langgraph.svg",
        color: "#1C3C3C",
      },
    ],
  },
  {
    id: "generative",
    icon: Sparkles,
    title: "Generative AI",

    skills: [
      {
        name: "LLMs",
        icon: "/tech-icons/llm.svg",
        color: "#8B5CF6",
      },
      {
        name: "RAG",
        icon: "/tech-icons/rag.svg",
        color: "#6366F1",
      },
      {
        name: "AI Agents",
        icon: "/tech-icons/agents.svg",
        color: "#A855F7",
      },
      {
        name: "Prompt Engineering",
        icon: "/tech-icons/prompt.svg",
        color: "#EC4899",
      },
      {
        name: "Vector Databases",
        icon: "/tech-icons/vector.svg",
        color: "#14B8A6",
      },
      {
        name: "MCP",
        icon: "/tech-icons/mcp.svg",
        color: "#F59E0B",
      },
    ],
  },
];

// Define particle type
interface Particle {
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  xKeyframes: string[];
  yKeyframes: string[];
  scaleKeyframes: number[];
  opacityKeyframes: number[];
}

// Generate particles function
const generateParticles = (count: number): Particle[] => {
  return Array.from({ length: count }, () => {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    
    return {
      x,
      y,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
      xKeyframes: [
        `${x}%`,
        `${x + (Math.random() - 0.5) * 20}%`,
        `${x}%`
      ],
      yKeyframes: [
        `${y}%`,
        `${y + (Math.random() - 0.5) * 20}%`,
        `${y}%`
      ],
      scaleKeyframes: [0, 1.5, 0],
      opacityKeyframes: [0, 1, 0],
    };
  });
};

// Generate particles once at module level
const initialParticles = generateParticles(20);

// Particle component
const AIParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {initialParticles.map((particle, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-purple-500"
          style={{
            width: particle.size,
            height: particle.size,
          }}
          initial={{
            x: particle.xKeyframes[0],
            y: particle.yKeyframes[0],
            scale: particle.scaleKeyframes[0],
            opacity: particle.opacityKeyframes[0],
          }}
          animate={{
            x: particle.xKeyframes,
            y: particle.yKeyframes,
            scale: particle.scaleKeyframes,
            opacity: particle.opacityKeyframes,
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Skill card variants
const skillCardVariants: Variants = {
  hidden: { 
    opacity: 0, 
    scale: 0.8,
    rotateY: 90,
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    rotateY: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    }
  },
  hover: {
    scale: 1.05,
    rotateY: 5,
    rotateX: -5,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 10,
    }
  }
};

// Tech Icon Component with fallback
const TechIcon = ({
  name,
  icon,
  color,
}: {
  name: string;
  icon: string;
  color?: string;
}) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    // Fallback to a stylized, color-branded letter icon
    return (
      <div
        className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center text-sm font-bold border"
        style={{
          backgroundColor: color ? `${color}22` : "rgba(107,114,128,0.2)",
          color: color || "rgb(var(--text))",
          borderColor: color ? `${color}55` : "transparent",
        }}
      >
        {name.charAt(0)}
      </div>
    );
  }

  return (
    <div className="relative w-8 h-8 sm:w-10 sm:h-10">
      <Image
        src={`${basePath}${icon}`}
        alt={name}
        width={40}
        height={40}
        className="object-contain"
        onError={() => setImgError(true)}
      />
    </div>
  );
};

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState("frontend");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="relative min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--text))] flex items-center justify-center py-20 px-4 sm:px-6 md:px-12">
      <div className="w-full max-w-6xl">
        {/* Section Title */}
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 } as Transition}
        >
          <motion.span 
            className="inline-block text-xs sm:text-sm uppercase tracking-[0.3em] text-[rgb(var(--glow))] mb-3 sm:mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 } as Transition}
          >
            Expertise
          </motion.span>
          <motion.h2 
            className={`${bebas.className} text-4xl sm:text-5xl lg:text-6xl uppercase`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 } as Transition}
          >
            Skills & Technologies
          </motion.h2>
        </motion.div>

        {/* Category Selector */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 } as Transition}
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.id}
                onClick={() => setActiveSkill(category.id)}
                className={`relative px-6 sm:px-8 py-4 sm:py-5 rounded-2xl flex items-center gap-3 transition-all duration-300
                  ${activeSkill === category.id 
                    ? 'bg-[rgb(var(--card))] shadow-xl scale-105' 
                    : 'bg-transparent hover:bg-[rgb(var(--card))/0.5]'
                  }
                  border backdrop-blur-sm`}
                style={{
                  borderColor: 'rgb(var(--border))'
                }}
                whileHover={{ scale: activeSkill === category.id ? 1.05 : 1.02 }}
                whileTap={{ scale: 0.95 }}
              >
                {activeSkill === category.id && (
                  <motion.div
                    layoutId="activeSkillBg"
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r opacity-10`}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className={`w-5 h-5 sm:w-6 sm:h-6`} />
                <span className={`text-base sm:text-lg font-semibold ${activeSkill === category.id ? 'text-[rgb(var(--text))]' : 'text-[rgb(var(--muted))]'}`}>
                  {category.title}
                </span>
          
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skills Grid Display */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSkill}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
            >
              {skillCategories
                .find((cat) => cat.id === activeSkill)
                ?.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    variants={skillCardVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    custom={index}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="relative group cursor-pointer"
                  >
                    <div className={`p-4 sm:p-5 rounded-xl border transition-all duration-300 h-full border-[rgb(var(--border))] bg-[rgb(var(--card))/0.3]
                
                      backdrop-blur-sm`}
                    >
                      {/* Hover gradient overlay */}
                      <motion.div 
                        className={`absolute inset-0 rounded-xl bg-gradient-to-br  opacity-0 transition-opacity duration-300`}
                        animate={{
                          opacity: hoveredSkill === skill.name ? 0.1 : 0
                        }}
                      />

                      <div className="relative z-10 flex flex-col items-center text-center gap-2 sm:gap-3 ">
                        {/* Tech Icon */}
                        <motion.div
                          animate={{
                            scale: hoveredSkill === skill.name ? 1.15 : 1,
                            y: hoveredSkill === skill.name ? -2 : 0,
                          }}
                          transition={{ duration: 0.3 }}
                          className="relative"
                        >
                          <TechIcon
                            name={skill.name}
                            icon={skill.icon}
                            color={skill.color}
                          />
                          
                          {/* Glow effect behind icon on hover */}
                          {hoveredSkill === skill.name && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 0.2 }}
                              className="absolute inset-0 rounded-full blur-md"
                              style={{ backgroundColor: skill.color }}
                            />
                          )}
                        </motion.div>

                        {/* Skill Name */}
                        <h3 className="text-xs sm:text-sm font-medium text-[rgb(var(--text))] leading-tight">
                          {skill.name}
                        </h3>

                        {/* Hover Indicator */}
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ 
                            opacity: hoveredSkill === skill.name ? 1 : 0,
                            height: hoveredSkill === skill.name ? 'auto' : 0
                          }}
                          className="flex items-center gap-1 text-[10px] text-[rgb(var(--glow))]"
                        >
                         
             
                        </motion.div>

                        {/* Glow effect on hover */}
                        {hoveredSkill === skill.name && (
                          <motion.div
                            layoutId="skillGlow"
                            className="absolute -inset-1 rounded-xl opacity-10 blur-lg"
                            style={{
                              background: `linear-gradient(135deg, ${skill.color || 'transparent'}, transparent)`
                            }}
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* AI Special Badge */}
        {(activeSkill === "ai" || activeSkill === "generative") && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-12 p-6 sm:p-8 rounded-2xl border border-purple-500/30 bg-purple-500/5 relative overflow-hidden"
          >
            <AIParticles />
            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <Cpu className="w-10 h-10 sm:w-12 sm:h-12 text-purple-500" />
              </motion.div>

              <div>
                <h3 className={`${bebas.className} text-2xl sm:text-3xl uppercase mb-1`}>
                  Applied AI in Production
                </h3>
                <p className="text-sm text-[rgb(var(--muted))] max-w-2xl">
                  Hands-on experience with multimodal deep learning,
                  LLM-powered agents, RAG, and tool-calling — shipped as secure,
                  production-grade full-stack applications.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}