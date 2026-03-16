import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Ankan's work blends creativity and technical mastery — a true digital innovator.",
    author: "Client A",
    role: "Startup Founder",
  },
  {
    quote: "Nova delivered beyond expectations. The designs were stunning and the code was flawless.",
    author: "Client B",
    role: "Product Manager",
  },
  {
    quote: "Working with Ankan was a game-changer for our brand identity and web presence.",
    author: "Client C",
    role: "Creative Director",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="relative z-10 py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-heading font-bold text-primary uppercase tracking-widest mb-4">
            Testimonials
          </h2>
          <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground">
            What <span className="gradient-text">Clients Say</span>
          </h3>
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-neon rounded-2xl p-8 min-w-[320px] md:min-w-[380px] snap-center flex-shrink-0"
            >
              <Quote className="text-primary/40 mb-4" size={32} />
              <p className="text-foreground/90 leading-relaxed italic font-body">
                "{t.quote}"
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
                  <span className="text-sm font-heading font-bold text-foreground">{t.author[0]}</span>
                </div>
                <div>
                  <p className="text-sm font-heading font-bold text-foreground">{t.author}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
