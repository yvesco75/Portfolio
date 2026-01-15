// src/components/Navbar.tsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

const navLinks = [
  { name: "nav.home", href: "#hero" },
  { name: "nav.about", href: "#about" },
  { name: "nav.skills", href: "#skills" },
  { name: "nav.projects", href: "#projects" },
  { name: "nav.contact", href: "#contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/CV_Yves_Godonou.pdf";
    link.download = "CV_Yves_Godonou.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg" : "bg-transparent"
      }`}
      role="navigation"
      aria-label="Navigation principale"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.a
            href="#hero"
            className="text-2xl font-heading font-bold text-gradient"
            whileHover={{ scale: 1.05 }}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#hero");
            }}
            aria-label="Retour à l'accueil"
          >
            YG
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <motion.button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                whileHover={{ y: -2 }}
                aria-label={`Naviguer vers ${t(link.name)}`}
              >
                {t(link.name)}
              </motion.button>
            ))}
            
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <LanguageToggle />
              <Button 
                size="sm" 
                className="gap-2" 
                onClick={handleDownloadCV}
                aria-label="Télécharger le CV au format PDF"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                {t("nav.cv")}
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
            <button
              className="text-foreground p-2 hover:bg-accent/10 rounded-lg transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pb-4"
            role="menu"
            aria-label="Menu mobile"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="text-left text-muted-foreground hover:text-foreground transition-colors py-2 px-4 rounded-lg hover:bg-accent/10"
                  role="menuitem"
                  aria-label={`Naviguer vers ${t(link.name)}`}
                >
                  {t(link.name)}
                </button>
              ))}
              <Button 
                size="sm" 
                className="gap-2 w-fit" 
                onClick={handleDownloadCV}
                role="menuitem"
                aria-label="Télécharger le CV"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                {t("nav.cv")}
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};