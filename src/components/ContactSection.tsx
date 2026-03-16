import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Instagram, Globe } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [focused, setFocused] = useState<string | null>(null);

  return (
    <section id="contact" className="relative z-10 py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-heading font-bold text-primary uppercase tracking-widest mb-4">
            Contact
          </h2>
          <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground">
            Let's <span className="gradient-text">Connect</span>
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto glass-neon rounded-2xl p-8 md:p-10"
        >
          <div className="grid md:grid-cols-5 gap-10">
            <form className="md:col-span-3 space-y-6" onSubmit={(e) => e.preventDefault()}>
              {["Name", "Email", "Message"].map((field) => {
                const isTextarea = field === "Message";
                const Tag = isTextarea ? "textarea" : "input";
                return (
                  <div key={field} className="relative">
                    <Tag
                      className={`w-full bg-secondary/50 border border-border rounded-lg px-4 pt-6 pb-2 text-foreground font-body text-sm focus:outline-none focus:border-primary transition-colors ${
                        isTextarea ? "h-32 resize-none" : ""
                      }`}
                      onFocus={() => setFocused(field)}
                      onBlur={(e: any) => {
                        if (!e.target.value) setFocused(null);
                      }}
                      {...(!isTextarea ? { type: field === "Email" ? "email" : "text" } : {})}
                    />
                    <label
                      className={`absolute left-4 transition-all duration-200 pointer-events-none font-body ${
                        focused === field
                          ? "top-2 text-xs text-primary"
                          : "top-4 text-sm text-muted-foreground"
                      }`}
                    >
                      {field}
                    </label>
                  </div>
                );
              })}
              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-primary text-primary-foreground font-heading font-bold text-sm hover:scale-[1.02] transition-transform glow-cyan"
              >
                Send Message
              </button>
            </form>

            <div className="md:col-span-2 flex flex-col justify-center gap-5">
              <a
                href="mailto:ankan404.exe@gmail.com"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors font-body"
              >
                <Mail size={18} className="text-primary" />
                ankan404.exe@gmail.com
              </a>
              <a
                href="https://instagram.com/_ankan.exe"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors font-body"
              >
                <Instagram size={18} className="text-primary" />
                @_ankan.exe
              </a>
              <a
                href="https://devfolio.co/@ankanexe"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors font-body"
              >
                <Globe size={18} className="text-primary" />
                Devfolio: ankanexe
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
