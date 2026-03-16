import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skillCategories = [
  {
    title: "Programming & Web Dev",
    skills: [
      { name: "JavaScript", level: 90 },
      { name: "Python", level: 80 },
      { name: "React", level: 85 },
      { name: "Node.js", level: 75 },
    ],
  },
  {
    title: "Graphic Design",
    skills: [
      { name: "Figma", level: 90 },
      { name: "Illustrator", level: 80 },
      { name: "Photoshop", level: 85 },
    ],
  },
  {
    title: "Startup & Tech",
    skills: [
      { name: "Product Ideation", level: 88 },
      { name: "MVP Building", level: 82 },
      { name: "Prototyping", level: 85 },
    ],
  },
];

const SkillRing = ({ name, level, delay }: { name: string; level: number; delay: number }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (level / 100) * circumference;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center group cursor-pointer"
    >
      <div className="relative w-24 h-24 md:w-28 md:h-28">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(240 10% 20%)" strokeWidth="4" />
          <motion.circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={inView ? { strokeDashoffset: offset } : {}}
            transition={{ duration: 1.2, delay: delay + 0.2, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(178 100% 50%)" />
              <stop offset="100%" stopColor="hsl(320 100% 50%)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-heading font-bold text-foreground group-hover:text-primary transition-colors">
            {level}%
          </span>
        </div>
      </div>
      <span className="mt-3 text-xs text-muted-foreground font-body group-hover:text-foreground transition-colors text-center">
        {name}
      </span>
    </motion.div>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative z-10 py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-heading font-bold text-primary uppercase tracking-widest mb-4">
            Skills
          </h2>
          <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground">
            My <span className="gradient-text">Expertise</span>
          </h3>
        </motion.div>

        <div className="space-y-16">
          {skillCategories.map((cat, ci) => (
            <div key={cat.title}>
              <motion.h4
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: ci * 0.1 }}
                className="text-lg font-heading font-bold text-foreground/80 mb-8 text-center"
              >
                {cat.title}
              </motion.h4>
              <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                {cat.skills.map((s, si) => (
                  <SkillRing key={s.name} name={s.name} level={s.level} delay={si * 0.1} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
