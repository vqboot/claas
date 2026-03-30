import { motion } from "framer-motion";
import { CheckCircle, Truck, ShieldCheck, Wrench, Settings } from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Оригинал и аналоги",
    description: "Широкий ассортимент оригинальных запчастей и проверенных качественных аналогов для техники Claas."
  },
  {
    icon: Truck,
    title: "Быстрая доставка",
    description: "Оперативная логистика по всей России. Минимизируем простой вашей техники в разгар сезона."
  },
  {
    icon: CheckCircle,
    title: "В наличии на складе",
    description: "Самые востребованные расходные материалы и узлы всегда в наличии на нашем складе в Благовещенске."
  },
  {
    icon: Wrench,
    title: "Экспертный подбор",
    description: "Наши специалисты помогут точно подобрать деталь по каталожным номерам и VIN-коду вашей машины."
  }
];

export function Benefits() {
  return (
    <section className="py-24 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black mb-4"
          >
            Почему выбирают <span className="text-primary">нас</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Мы понимаем ценность каждого часа в период сельскохозяйственных работ.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors duration-300">
                <benefit.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 opacity-5 pointer-events-none">
        <Settings className="w-96 h-96 animate-[spin_60s_linear_infinite]" />
      </div>
    </section>
  );
}
