import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ShieldCheck, Award, FileCheck, Leaf } from "lucide-react";

// Import images from assets folder
import isoImage from "../assets/iso-image.jpg";
import gmpImage from "../assets/gmp-image.jpg";
import iso14001Image from "../assets/iso14001-image.jpg";
import fssaiImage from "../assets/fssai-image.jpg";

const certs = [
  {
    icon: ShieldCheck,
    title: "ISO 9001:2015",
    desc: "Quality Management System",
    color: "from-green-600 to-emerald-500",
    keyword: "Quality",
    image: isoImage,
    direction: "left",
  },
  {
    icon: Award,
    title: "GMP Certified",
    desc: "Good Manufacturing Practice",
    color: "from-green-600 to-emerald-500",
    keyword: "Excellence",
    image: gmpImage,
    direction: "right",
  },
  {
    icon: FileCheck,
    title: "ISO 14001",
    desc: "Environmental Management",
    color: "from-green-600 to-emerald-500",
    keyword: "Driven",
    image: iso14001Image,
    direction: "left",
  },
  {
    icon: Leaf,
    title: "FSSAI Approved",
    desc: "Food Safety Compliance",
    color: "from-green-600 to-emerald-500",
    keyword: "By",
    image: fssaiImage,
    direction: "right",
  },
];

const Quality = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredWord, setHoveredWord] = useState(null);

  const phraseWords = ["Driven", "By", "Quality", "Excellence"];
  
  const wordToCert = {
    "Driven": certs[2],
    "By": certs[3],
    "Quality": certs[0],
    "Excellence": certs[1],
  };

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

  const wordVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25,
      },
    },
  };

  const getIconVariants = (direction) => {
    const xValue = direction === "left" ? -100 : 100;
    return {
      hidden: { opacity: 0, x: xValue },
      visible: {
        opacity: 1,
        x: 0,
        transition: {
          type: "spring",
          stiffness: 120,
          damping: 20,
          duration: 0.8,
          delay: 0.1,
        },
      },
      exit: {
        opacity: 0,
        x: direction === "left" ? 100 : -100,
        transition: {
          duration: 0.4,
          ease: [0.4, 0, 0.2, 1],
        },
      },
    };
  };

  const activeCert = hoveredWord ? wordToCert[hoveredWord] : null;
  const animationDirection = activeCert?.direction || "left";

  return (
    <section
      id="quality"
      ref={ref}
      className="relative py-10 md:py-12 overflow-hidden bg-gradient-to-br from-white via-green-50/20 to-white"
    >
      <div className="container relative z-10 mx-auto px-4 lg:px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block text-sm md:text-base font-semibold uppercase tracking-[0.2em] text-green-700 bg-green-50/80 backdrop-blur-sm px-4 py-1.5 rounded-full mb-4">
            ✦ Excellence Certified ✦
          </span>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-8"
        >
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-3">
            {phraseWords.map((word, idx) => (
              <motion.span
                key={word}
                variants={wordVariants}
                onMouseEnter={() => setHoveredWord(word)}
                onMouseLeave={() => setHoveredWord(null)}
                className={`relative text-3xl md:text-4xl lg:text-5xl font-display font-bold cursor-pointer transition-all duration-300 ${
                  hoveredWord === word
                    ? "text-green-600 scale-110"
                    : hoveredWord && hoveredWord !== word
                    ? "text-green-300 scale-90 blur-[1px]"
                    : "text-slate-700"
                }`}
                whileHover={{ scale: 1.15, y: -5 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="relative min-h-[260px] flex items-center justify-center mb-12"
        >
          {activeCert ? (
            <motion.div
              key={activeCert.title}
              variants={getIconVariants(animationDirection)}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col items-center text-center w-full"
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute w-64 h-64 rounded-full bg-green-400/20 blur-3xl"
              />

              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative w-[70%] mx-auto"
              >
                <motion.div
                  className={`rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br ${activeCert.color}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <motion.img 
                    src={activeCert.image} 
                    alt={activeCert.title}
                    className="w-full h-auto object-cover rounded-xl"
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    whileHover={{ scale: 1.05 }}
                  />
                </motion.div>
                
                {/* Floating particles effect */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full bg-green-400/60"
                    initial={{
                      x: "50%",
                      y: "50%",
                      opacity: 0,
                    }}
                    animate={{
                      x: [`${50 + (i % 2 === 0 ? -40 : 40)}%`, `${50 + (i % 2 === 0 ? -60 : 60)}%`],
                      y: [`${50 + (i % 3 === 0 ? -30 : 30)}%`, `${50 + (i % 3 === 0 ? -50 : 50)}%`],
                      opacity: [0, 0.6, 0],
                      scale: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3 + i,
                      repeat: Infinity,
                      delay: i * 0.5,
                      ease: "easeInOut",
                    }}
                    style={{
                      left: `${20 + (i * 12)}%`,
                      top: `${10 + (i * 15)}%`,
                    }}
                  />
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                className="mt-6 text-center"
              >
                <motion.h3 
                  className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-800 to-emerald-700 bg-clip-text text-transparent"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  {activeCert.title}
                </motion.h3>
                <div className="w-16 h-0.5 bg-gradient-to-r from-green-500 to-emerald-400 mx-auto rounded-full my-3" />
                <p className="text-slate-600 text-base max-w-md mx-auto">
                  {activeCert.desc}
                </p>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-slate-400"
            >
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ShieldCheck className="w-20 h-20 mx-auto opacity-30" strokeWidth={1} />
              </motion.div>
              <p className="mt-3 text-base font-medium">Hover over any word above</p>
              <p className="text-sm">to discover our certifications</p>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 md:gap-5"
        >
          {["FDA Compliance", "HACCP Certified", "Sustainable Practices", "Global Standards"].map(
            (tag, i) => (
              <motion.span
                key={tag}
                whileHover={{ scale: 1.05, y: -2 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-green-200 text-green-700 text-xs font-medium flex items-center gap-2 hover:border-green-400 transition-all"
              >
                <motion.span 
                  className="w-1.5 h-1.5 rounded-full bg-green-500"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                />
                {tag}
              </motion.span>
            )
          )}
        </motion.div>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={inView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 text-center text-xs text-green-600 border-t border-green-200/80 pt-6 inline-block w-full"
        >
          <div className="flex justify-center gap-5 flex-wrap">
            <motion.span 
              className="inline-flex items-center gap-1"
              whileHover={{ scale: 1.05, x: 2 }}
            >
              ✓ ISO 9001:2015 certified
            </motion.span>
            <motion.span 
              className="inline-flex items-center gap-1"
              whileHover={{ scale: 1.05, x: 2 }}
            >
              ✓ GMP since 2010
            </motion.span>
            <motion.span 
              className="inline-flex items-center gap-1"
              whileHover={{ scale: 1.05, x: 2 }}
            >
              ✓ ISO 14001:2024
            </motion.span>
            <motion.span 
              className="inline-flex items-center gap-1"
              whileHover={{ scale: 1.05, x: 2 }}
            >
              ✓ FSSAI License No. 123456
            </motion.span>
          </div>
        </motion.div>
      </div>

      <style>{`
        .font-display {
          font-family: 'Playfair Display', 'Georgia', serif;
        }
      `}</style>
    </section>
  );
};

export default Quality;