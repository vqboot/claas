import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoSrc from "@assets/Frame_33712_1774846046083.png";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-gray-900 ${
        isScrolled ? "shadow-lg shadow-black/40 py-3" : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src={logoSrc}
              alt="Снабтехимпорт"
              className="h-10 w-auto object-contain"
              data-testid="img-logo"
            />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a 
              href="tel:+79145703834" 
              className="flex items-center gap-2 font-semibold text-white hover:text-primary transition-colors"
            >
              <Phone className="w-5 h-5" />
              +7 (914) 570-38-34
            </a>
            
            <button
              onClick={scrollToForm}
              className="px-6 py-2.5 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              Оставить заявку
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 rounded-md text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-gray-900 shadow-xl border-t border-gray-700 p-4 flex flex-col gap-4 md:hidden"
          >
            <a 
              href="tel:+79145703834" 
              className="flex items-center gap-3 text-white font-semibold p-3 bg-gray-800 rounded-lg"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Phone className="w-5 h-5" />
              </div>
              +7 (914) 570-38-34
            </a>
            <button
              onClick={scrollToForm}
              className="w-full py-4 bg-primary text-white font-semibold rounded-xl"
            >
              Оставить заявку
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
