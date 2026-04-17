import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, FlaskConical, Globe, Leaf, Users, Clock } from "lucide-react";

const reasons = [
  { icon: Sparkles, title: "Premium Quality", desc: "Every product undergoes rigorous quality control with 99.9% purity standards." },
  { icon: FlaskConical, title: "Advanced R&D", desc: "200+ scientists driving innovation with $50M annual research investment." },
  { icon: Globe, title: "Global Reach", desc: "Trusted by clients in 40+ countries across 6 continents." },
  { icon: Leaf, title: "Sustainable", desc: "Green chemistry practices reducing environmental impact by 60%." },
  { icon: Users, title: "Expert Team", desc: "Multidisciplinary team with decades of combined biotech experience." },
  { icon: Clock, title: "Fast Delivery", desc: "Streamlined logistics ensuring timely delivery worldwide." },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 gradient-primary" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 text-primary-foreground">
            Why PRAVI ?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl p-6 border border-primary-foreground/10 hover:bg-primary-foreground/5 transition-colors duration-300"
              style={{ background: "hsl(0 0% 100% / 0.05)", backdropFilter: "blur(10px)" }}
            >
              <r.icon className="w-8 h-8 text-secondary mb-4" />
              <h4 className="font-bold text-primary-foreground text-lg mb-2">{r.title}</h4>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
