// components/Footer.tsx
"use client";

import { motion, type Variants,  } from "framer-motion";
import { Bebas_Neue } from "next/font/google";
import { useState } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUp,
  Copy,
  Check,

} from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});

// Contact information
const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "purushothamgowda847@gmail.com",
    href: "mailto:purushothamgowda847@gmail.com",
    color: "text-blue-400",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7204144705",
    href: "tel:+917204144705",
    color: "text-green-400",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bengaluru, Karnataka, India",
    href: "https://maps.google.com/?q=Bangalore,India",
    color: "text-red-400",
  },
];

// Social links
const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    href: "https://github.com/purushotham847",
    color: "hover:text-gray-400",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/purushotham-bm/",
    color: "hover:text-blue-500",
  },
  {
    name: "Twitter",
    icon: FaXTwitter,
    href: "https://x.com/Purushotham_007",
    color: "",
  },
  
];

// Quick links
const quickLinks = [
  { label: "Home", href: "#intro" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
];

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

// Copy to clipboard hook
const useCopyToClipboard = () => {
  const [copied, setCopied] = useState(false);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return { copied, copy };
};

export default function Footer() {

  const { copied, copy } = useCopyToClipboard();



  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[rgb(var(--bg))] text-[rgb(var(--text))] border-t border-[rgb(var(--border))]">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgb(var(--glow))/0.02] to-[rgb(var(--glow))/0.05] pointer-events-none" />
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Main Footer Content */}
        <div className="py-16 sm:py-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className=""
          >


            <motion.div variants={itemVariants} className="flex justify-between space-y-8">
              {/* Contact Information */}
              <div className="space-y-4">
                <h4 className={`${bebas.className} text-2xl sm:text-3xl uppercase mb-4`}>
                  Contact Info
                </h4>
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('http') ? "_blank" : undefined}
                      rel={item.href.startsWith('http') ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 p-3 rounded-xl border border-transparent hover:border-[rgb(var(--border))] 
                        hover:bg-[rgb(var(--card))] transition-all duration-300 group"
                      whileHover={{ x: 5 }}
                    >
                      <div className={`p-2 rounded-lg bg-[rgb(var(--card))] ${item.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[rgb(var(--muted))] mb-0.5">{item.label}</p>
                        <p className="text-sm font-medium truncate">{item.value}</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          copy(item.value);
                        }}
                        className="p-2 rounded-lg hover:bg-[rgb(var(--bg))] transition-colors opacity-0 group-hover:opacity-100"
                        title="Copy to clipboard"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </motion.a>
                  );
                })}
              </div>


              <div>
                <h4 className={`${bebas.className} text-2xl sm:text-3xl uppercase mb-4`}>
                  Follow Me
                </h4>
                <div className="flex gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] 
                          text-[rgb(var(--muted))] ${social.color} transition-all duration-300`}
                        whileHover={{ scale: 1.1, y: -3 }}
                        whileTap={{ scale: 0.9 }}
                        title={social.name}
                      >
                        <Icon className="w-5 h-5" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[rgb(var(--border))] py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Scroll to Top */}
            <motion.button
              onClick={scrollToTop}
              className="p-3 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] 
                text-[rgb(var(--muted))] hover:text-[rgb(var(--glow))] hover:border-[rgb(var(--glow))]
                transition-all duration-300"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>


              {/* Quick Links */}
              <div>

                <div className="flex flex-wrap gap-2">
                  {quickLinks.map((link) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      className="px-4 py-2 rounded-xl border border-[rgb(var(--border))] text-sm text-[rgb(var(--muted))] 
                        hover:border-[rgb(var(--glow))] hover:text-[rgb(var(--text))] 
                        bg-[rgb(var(--card))/0.5] backdrop-blur-sm transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </div>
              </div>
            {/* Copyright */}
            <motion.p 
              className="text-xs sm:text-sm text-[rgb(var(--muted))] flex items-center gap-1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              © {currentYear} Purushotham BM.
              
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  );
}