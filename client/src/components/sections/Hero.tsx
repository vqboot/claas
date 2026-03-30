import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export function Hero() {
  const scrollToForm = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-20 overflow-hidden bg-secondary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Combine harvester working in field */}
        <img
          src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop"
          alt="Claas Combine Harvester"
          className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-transparent" />
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6"
          >
            Оригинальные запчасти <span className="text-primary">CLAAS</span> с доставкой
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl font-light leading-relaxed"
          >
            Бесперебойная работа вашей сельскохозяйственной техники в сезон уборки урожая. Прямые поставки комплектующих для комбайнов высочайшего качества.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={scrollToForm}
              className="group flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-xl text-lg hover:bg-primary/90 shadow-[0_0_40px_rgba(0,166,81,0.3)] hover:shadow-[0_0_60px_rgba(0,166,81,0.5)] transition-all duration-300 hover:-translate-y-1"
            >
              Оставить заявку
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="tel:+79145703834"
              className="flex items-center justify-center px-8 py-4 bg-white/10 text-white font-bold rounded-xl text-lg backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              Позвонить сейчас
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
