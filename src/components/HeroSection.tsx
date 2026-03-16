import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const lines = [
  "Hi, I'm Ankan aka Nova.",
  "Programmer. Vibe Coder. Graphic Designer.",
  "Startup & Tech Innovator.",
];

const HeroSection = () => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (currentLine >= lines.length) {
      setDone(true);
      return;
    }
    const timer = setTimeout(() => {
      const line = lines[currentLine];
      if (currentChar < line.length) {
        setDisplayedLines((prev) => {
          const copy = [...prev];
          copy[currentLine] = line.slice(0, currentChar + 1);
          return copy;
        });
        setCurrentChar((c) => c + 1);
      } else {
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
        setDisplayedLines((prev) => [...prev, ""]);
      }
    }, 40);
    return () => clearTimeout(timer);
  }, [currentLine, currentChar]);

  return (
    <section className="relative min-h-screen flex items-center justify-center z-10">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="min-h-[180px] md:min-h-[200px] flex flex-col items-center justify-center">
            {displayedLines.map((line, i) => (
              <h1
                key={i}
                className={`font-heading font-extrabold leading-tight ${
                  i === 0
                    ? "text-4xl md:text-6xl lg:text-7xl gradient-text"
                    : i === 1
                    ? "text-xl md:text-3xl lg:text-4xl text-foreground/90 mt-3"
                    : "text-lg md:text-2xl text-primary glow-cyan-text mt-2"
                }`}
              >
                {line}
                {i === currentLine && !done && (
                  <span className="inline-block w-[3px] h-[1em] bg-primary ml-1 animate-pulse-neon align-middle" />
                )}
              </h1>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: done ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          >
            <a
              href="#work"
              className="px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-heading font-bold text-sm hover:scale-105 transition-transform duration-300 glow-cyan"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-full border border-accent/50 text-accent font-heading font-bold text-sm hover:bg-accent/10 hover:scale-105 transition-all duration-300 glow-pink"
            >
              Hire Me
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="text-primary animate-scroll-hint" size={28} />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
