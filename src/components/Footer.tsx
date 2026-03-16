import { ArrowUp, Github, Instagram, Linkedin, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-border/30 py-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground font-body">
          © 2026 Ankan aka Nova | All Rights Reserved
        </p>

        <div className="flex items-center gap-5">
          {[
            { icon: Instagram, href: "https://instagram.com/_ankan.exe" },
            { icon: Globe, href: "https://devfolio.co/@ankanexe" },
            { icon: Github, href: "https://github.com" },
            { icon: Linkedin, href: "https://linkedin.com" },
          ].map(({ icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary hover:glow-cyan transition-all duration-300"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-10 h-10 rounded-full neon-border flex items-center justify-center text-primary hover:bg-primary/10 transition-all animate-pulse-neon"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
