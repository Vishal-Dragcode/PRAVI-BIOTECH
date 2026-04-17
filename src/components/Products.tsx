import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { FlaskConical, Leaf, Pill, Atom, ArrowRight } from "lucide-react";

// Import background images
import enzymesBg from "../assets/enzymes-bg.jpg";
import probioticsBg from "../assets/probiotics-bg.jpg";
import nutraceuticalsBg from "../assets/nutraceuticals-bg.jpg";
import researchBg from "../assets/research-bg.jpg";

const products = [
  {
    icon: FlaskConical,
    title: "Enzymes",
    desc: "Industrial-grade and specialty enzymes for pharmaceutical, food processing, and textile industries.",
    features: ["High purity", "Custom formulations", "Scalable production"],
    bgImage: enzymesBg,
  },
  {
    icon: Leaf,
    title: "Probiotics",
    desc: "Clinically validated probiotic strains for digestive health, immunity, and wellness applications.",
    features: ["Strain-specific", "Clinically tested", "Shelf-stable"],
    bgImage: probioticsBg,
  },
  {
    icon: Pill,
    title: "Nutraceuticals",
    desc: "Premium bioactive compounds and nutritional supplements backed by rigorous scientific research.",
    features: ["Bio-available", "GMP certified", "Evidence-based"],
    bgImage: nutraceuticalsBg,
  },
  {
    icon: Atom,
    title: "Research Chemicals",
    desc: "Ultra-pure reagents and biochemicals for academic research and diagnostic applications.",
    features: ["99.9% purity", "COA included", "Global shipping"],
    bgImage: researchBg,
  },
];

const Products = () => {
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const inView = useInView(ref, { 
    once: false,
    margin: "-50px",
    amount: 0.2,
    triggerOnce: false
  });

  // Reset animation when inView changes
  useEffect(() => {
    if (inView) {
      setHasAnimated(true);
      // Reset animation after it completes
      const timer = setTimeout(() => {
        setHasAnimated(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
        ease: "easeOut"
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      x: -100,
      scale: 0.8,
    },
    visible: { 
      opacity: 1, 
      x: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 20,
        duration: 0.8,
        ease: "easeOut"
      },
    },
  };

  return (
    <section id="products" className="py-10 overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Our Products</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 text-foreground">
            Solutions Engineered by Science
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            From enzymes to nutraceuticals, our comprehensive product portfolio serves diverse industries worldwide.
          </p>
        </motion.div>

        <motion.div
          key={inView ? "visible" : "hidden"}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {products.map((p, i) => (
            <motion.div
              key={p.title}
              variants={cardVariants}
              custom={i}
              whileHover={{
                scale: 1.08,
                y: -12,
                transition: { type: "spring", stiffness: 400, damping: 15 }
              }}
              className="group relative rounded-full p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-border/50 overflow-visible cursor-pointer aspect-square flex flex-col items-center text-center"
              style={{
                backgroundImage: `url(${p.bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Dark overlay for better text visibility */}
              <div className="absolute inset-0 bg-black/50 rounded-full" />
              
              {/* Animated gradient background on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full"
                initial={false}
              />
              
              {/* Shine effect on hover */}
              <motion.div
                className="absolute -inset-full top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent rotate-45 rounded-full"
                initial={{ x: "-200%" }}
                whileHover={{ x: "200%" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />

              {/* Pulse animation on view */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 20,
                  delay: i * 0.1
                }}
                className="absolute inset-0 rounded-full bg-green-500/5"
              />

              {/* Icon with enhanced animations */}
              <motion.div
                whileHover={{ 
                  scale: 1.3, 
                  rotate: 10,
                  transition: { type: "spring", stiffness: 400, damping: 10 }
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: i * 0.1 + 0.2
                }}
                className="relative z-10 mb-3 mt-2"
              >
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                  <p.icon className="w-16 h-16 text-white drop-shadow-lg" strokeWidth={1.5} />
                </div>
              </motion.div>

              {/* Title with fade in */}
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
                className="text-xl font-bold text-white mb-2 relative z-10 inline-block group"
              >
                {p.title}
                <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-green-500 to-emerald-500 group-hover:w-full transition-all duration-300" />
              </motion.h3>

              {/* Description with fade in */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 + 0.4, duration: 0.5 }}
                className="relative z-10 px-4 mb-3 max-h-24 overflow-y-auto"
                style={{
                  scrollbarWidth: "thin",
                  scrollbarColor: "rgba(34, 197, 94, 0.3) transparent",
                }}
              >
                <p className="text-white/90 text-xs leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>

              {/* Features with staggered animation */}
              <motion.ul className="space-y-1.5 relative z-10 w-full px-2">
                {p.features.map((f, idx) => (
                  <motion.li
                    key={f}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 + 0.5 + (idx * 0.1), duration: 0.4 }}
                    className="flex items-center justify-center gap-2 text-xs text-white/80 group-hover:translate-x-1 transition-transform duration-300"
                    whileHover={{ scale: 1.05, x: 5 }}
                  >
                    <motion.div 
                      className="w-1.5 h-1.5 rounded-full bg-green-400"
                      whileHover={{ scale: 1.5 }}
                      animate={{ 
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: idx * 0.3
                      }}
                    />
                    <span className="group-hover:text-white transition-colors duration-300">{f}</span>
                  </motion.li>
                ))}
              </motion.ul>

              {/* Learn more button that appears on hover */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileHover={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
              >
                <div className="flex items-center gap-1 text-green-400 text-xs font-semibold">
                  Learn more 
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </motion.div>

              {/* Card border glow effect */}
              <motion.div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  boxShadow: "0 0 0 2px rgba(34, 197, 94, 0.4), 0 0 0 4px rgba(34, 197, 94, 0.2)",
                }}
              />

              {/* Floating particles animation */}
              <motion.div
                className="absolute top-1/4 right-1/4 w-1 h-1 rounded-full bg-green-400/60"
                animate={{
                  y: [0, -15, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut"
                }}
              />
              
              <motion.div
                className="absolute bottom-1/4 left-1/4 w-1 h-1 rounded-full bg-green-400/60"
                animate={{
                  y: [0, 15, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut"
                }}
              />

              {/* Rotating ring on hover */}
              <motion.div
                className="absolute inset-0 rounded-full pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-green-400/50"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .font-display {
          font-family: 'Playfair Display', 'Georgia', serif;
        }
        .custom-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(34, 197, 94, 0.3) transparent;
        }
        .custom-scroll::-webkit-scrollbar {
          width: 3px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background-color: rgba(34, 197, 94, 0.3);
          border-radius: 20px;
        }
      `}</style>
    </section>
  );
};

export default Products;