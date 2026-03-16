import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import fezaImg from "@/assets/project-feza.jpg";
import designImg from "@/assets/project-design.jpg";
import codeImg from "@/assets/project-code.jpg";
import techImg from "@/assets/project-tech.jpg";

const projects = [
  {
    title: "Feza T-Shirt Startup",
    category: "Branding / UI/UX",
    description: "Complete branding, UI/UX mockups, and visual identity for a modern streetwear startup.",
    image: fezaImg,
  },
  {
    title: "Graphic Design Works",
    category: "Design",
    description: "Curated collection of posters, social media banners, and visual campaigns.",
    image: designImg,
  },
  {
    title: "Programming Projects",
    category: "Development",
    description: "Mini web apps and interactive tools built with modern JavaScript frameworks.",
    image: codeImg,
  },
  {
    title: "Tech Experiments",
    category: "AI / Prototypes",
    description: "AI tools, MVPs, and experimental prototypes pushing creative boundaries.",
    image: techImg,
  },
];

const PortfolioSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="work" className="relative z-10 py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-heading font-bold text-primary uppercase tracking-widest mb-4">
            Portfolio
          </h2>
          <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground">
            Selected <span className="gradient-text">Works</span>
          </h3>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              onClick={() => setSelected(i)}
              className="group relative overflow-hidden rounded-xl cursor-pointer neon-border"
            >
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-64 md:h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-xs text-primary font-heading font-bold uppercase tracking-wider">
                  {p.category}
                </span>
                <h4 className="text-xl font-heading font-bold text-foreground mt-1">{p.title}</h4>
                <p className="text-sm text-muted-foreground mt-2">{p.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-neon rounded-2xl max-w-2xl w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={projects[selected].image}
                  alt={projects[selected].title}
                  className="w-full h-64 md:h-80 object-cover"
                />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-foreground hover:text-primary transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 md:p-8">
                <span className="text-xs text-primary font-heading font-bold uppercase tracking-wider">
                  {projects[selected].category}
                </span>
                <h4 className="text-2xl font-heading font-bold text-foreground mt-2">
                  {projects[selected].title}
                </h4>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {projects[selected].description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PortfolioSection;
