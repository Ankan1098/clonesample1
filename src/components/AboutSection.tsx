import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { label: "Projects Completed", value: 12, suffix: "+" },
  { label: "Years of Experience", value: 3, suffix: "" },
  { label: "Happy Clients", value: 5, suffix: "+" },
];

const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      className="text-4xl md:text-5xl font-heading font-extrabold gradient-text"
    >
      {inView ? (
        <CountUp target={value} />
      ) : (
        "0"
      )}
      {suffix}
    </motion.span>
  );
};

const CountUp = ({ target }: { target: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const counted = useRef(false);

  if (!counted.current && ref.current) {
    // handled in useEffect below
  }

  return <AnimatedNumber target={target} />;
};

const AnimatedNumber = ({ target }: { target: number }) => {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setVal(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    tick();
  }, [inView, target]);

  return <span ref={ref}>{val}</span>;
};

import { useEffect, useState } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative z-10 py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-sm font-heading font-bold text-primary uppercase tracking-widest mb-4">
              About Me
            </h2>
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground mb-6">
              Crafting Digital <span className="gradient-text">Experiences</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed text-lg">
              I'm Ankan aka Nova, a CSE undergrad, passionate about programming, designing, and building innovative startups. I craft digital experiences that blend code, design, and creativity.
            </p>
            <div className="grid grid-cols-3 gap-6 mt-10">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <Counter value={s.value} suffix={s.suffix} />
                  <p className="text-xs text-muted-foreground mt-2 font-body">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-64 h-64 md:w-80 md:h-80 rounded-full neon-border flex items-center justify-center animate-float"
            >
              <div className="w-56 h-56 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <span className="text-6xl md:text-8xl font-heading font-extrabold gradient-text">N</span>
              </div>
            </motion.div>
            {/* Decorative dots */}
            <div className="absolute top-0 right-0 w-4 h-4 rounded-full bg-primary/40 animate-pulse-neon" />
            <div className="absolute bottom-10 left-0 w-3 h-3 rounded-full bg-accent/40 animate-pulse-neon" style={{ animationDelay: "1s" }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
