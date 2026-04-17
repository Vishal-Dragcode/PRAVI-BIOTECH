import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Microscope, Dna, Brain, BarChart3, Beaker, ShieldCheck } from "lucide-react";

// Import images from assets folder
import advancedLabsImg from "../assets/advanced-labs.jpg";
import genomicsImg from "../assets/genomics.jpg";
import aiDrivenImg from "../assets/ai-driven.jpg";
import clinicalTrialsImg from "../assets/clinical-trials.jpg";
import fermentationImg from "../assets/fermentation.jpg";
import ipPatentsImg from "../assets/ip-patents.jpg";

const capabilities = [
  { 
    icon: Microscope, 
    title: "Advanced Labs", 
    desc: "State-of-the-art BSL-2 laboratories equipped with cutting-edge analytical instruments.",
    bgImage: advancedLabsImg
  },
  { 
    icon: Dna, 
    title: "Genomics", 
    desc: "Next-gen sequencing and bioinformatics for strain development and characterization.",
    bgImage: genomicsImg
  },
  { 
    icon: Brain, 
    title: "AI-Driven R&D", 
    desc: "Machine learning models accelerate compound discovery and formulation optimization.",
    bgImage: aiDrivenImg
  },
  { 
    icon: BarChart3, 
    title: "Clinical Trials", 
    desc: "Rigorous Phase I–III trials ensuring safety, efficacy, and regulatory compliance.",
    bgImage: clinicalTrialsImg
  },
  { 
    icon: Beaker, 
    title: "Fermentation", 
    desc: "Large-scale fermentation technology for consistent, cost-effective production.",
    bgImage: fermentationImg
  },
  { 
    icon: ShieldCheck, 
    title: "IP & Patents", 
    desc: "50+ patents protecting our proprietary formulations and processes worldwide.",
    bgImage: ipPatentsImg
  },
];

const Research = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Smoother easing function
  const smoothEase = [0.25, 0.1, 0.25, 1];

  return (
    <section id="research" className="py-10 bg-muted/50 relative overflow-hidden" ref={ref}>
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,100,0,0.03)_1px,_transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10 ml-16 lg:ml-20">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: smoothEase }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.5, ease: smoothEase }}
            className="text-sm font-semibold uppercase tracking-wider text-primary inline-block px-4 py-1.5 rounded-full bg-primary/10"
          >
            Research & Innovation
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: smoothEase }}
            className="text-4xl md:text-4xl lg:text-4xl font-display font-bold mt-5 text-foreground"
          >
            Where Science Meets
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent"> the Future</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.7, ease: smoothEase }}
            className="text-muted-foreground mt-5 max-w-2xl mx-auto text-lg"
          >
            Our dedicated R&D team pushes the boundaries of biotechnology, transforming ideas into world-class products.
          </motion.p>
        </motion.div>

        {/* Horizontal moving line of capability cards - made bigger */}
        <div className="relative overflow-hidden py-8">
          <motion.div
            className="flex gap-6 md:gap-8 items-stretch"
            initial={{ x: "-50%" }}
            animate={{ x: ["-50%", "0%"] }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          >
            {[...capabilities, ...capabilities].map((c, i) => (
              <motion.div
                key={`${c.title}-${i}`}
                onMouseEnter={() => setActiveIndex(i % capabilities.length)}
                onMouseLeave={() => setActiveIndex(null)}
                className="flex-shrink-0 w-[320px] md:w-[380px] min-h-[380px] rounded-3xl bg-transparent border border-slate-800/80 p-6 shadow-2xl shadow-black/10 backdrop-blur-xl relative overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: (i % capabilities.length) * 0.1, ease: smoothEase }}
                whileHover={{ 
                  scale: 1.05,
                  y: -10,
                  transition: { duration: 0.3, ease: smoothEase }
                }}
              >
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={c.bgImage} 
                    alt={`${c.title} background`}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/40 group-hover:from-black/70 group-hover:via-black/40 group-hover:to-black/30 transition-all duration-300" />
                </div>

                <motion.div
                  animate={{
                    scale: activeIndex === i % capabilities.length ? 1.05 : 1,
                    transition: { duration: 0.3, ease: smoothEase },
                  }}
                  className="relative z-10 h-full flex flex-col justify-center"
                >
                  <motion.div
                    className="absolute -inset-4 rounded-3xl bg-emerald-500/20"
                    animate={{
                      opacity: activeIndex === i % capabilities.length ? 1 : 0,
                    }}
                    transition={{ duration: 0.3, ease: smoothEase }}
                  />

                  <div className="relative flex flex-col items-center text-center gap-5">
                    <motion.div
                      className="w-20 h-20 rounded-3xl bg-white/10 backdrop-blur-md flex items-center justify-center shadow-lg border border-white/30 group-hover:border-emerald-400/60 transition-all duration-300"
                      whileHover={{ rotate: [0, -3, 3, 0], scale: 1.02 }}
                      transition={{ duration: 0.5, ease: smoothEase }}
                    >
                      <c.icon className="w-10 h-10 text-emerald-400 stroke-[1.5] drop-shadow-lg" />
                    </motion.div>

                    <div>
                      <h4 className="font-bold text-white text-xl md:text-2xl drop-shadow-md">{c.title}</h4>
                      <p className="text-sm text-white/80 leading-relaxed drop-shadow-sm mt-2 max-w-[280px]">{c.desc}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Hover glow effect */}
                <motion.div 
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(16,185,129,0.15) 0%, transparent 70%)'
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom indicator text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.3, duration: 0.6, ease: smoothEase }}
          className="text-center mt-16"
        >
          <p className="text-sm text-muted-foreground tracking-wide uppercase">
          </p>  
        </motion.div>
      </div>
    </section>
  );
};

export default Research;