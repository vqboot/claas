import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { insertLeadSchema, type InsertLead } from "@shared/schema";
import { useCreateLead } from "@/hooks/use-leads";

export function LeadForm() {
  const mutation = useCreateLead();
  
  const form = useForm<InsertLead>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertLead) => {
    mutation.mutate(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <section id="lead-form" className="py-24 bg-white relative overflow-hidden clip-diagonal-reverse pb-32 pt-32">
      {/* Industrial background pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0, 166, 81, 0.4) 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
              Свяжитесь с нами для оформления <span className="text-primary">заказа</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Оставьте заявку, и наш специалист свяжется с вами в течение 15 минут для уточнения деталей по запчастям и условиям доставки.
            </p>
            
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-8">
              <h4 className="font-bold text-lg mb-2">Для быстрого подбора:</h4>
              <p className="text-gray-600 text-sm">
                Укажите в сообщении каталожные номера деталей или модель и VIN-код вашего комбайна Claas. Это ускорит обработку заявки.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-dark p-8 md:p-10 rounded-3xl"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Форма заявки</h3>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Ваше имя *</label>
                <input
                  {...form.register("name")}
                  className={`w-full bg-white/10 border ${form.formState.errors.name ? 'border-red-500 focus:ring-red-500' : 'border-white/20 focus:border-primary focus:ring-primary/50'} text-white rounded-xl px-4 py-3 outline-none focus:ring-2 transition-all placeholder:text-gray-500`}
                  placeholder="Иван Иванов"
                />
                {form.formState.errors.name && (
                  <p className="text-red-400 text-sm mt-1">{form.formState.errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Телефон *</label>
                <input
                  {...form.register("phone")}
                  className={`w-full bg-white/10 border ${form.formState.errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-white/20 focus:border-primary focus:ring-primary/50'} text-white rounded-xl px-4 py-3 outline-none focus:ring-2 transition-all placeholder:text-gray-500`}
                  placeholder="+7 (999) 000-00-00"
                />
                {form.formState.errors.phone && (
                  <p className="text-red-400 text-sm mt-1">{form.formState.errors.phone.message}</p>
                )}
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">E-mail (необязательно)</label>
                <input
                  {...form.register("email")}
                  className={`w-full bg-white/10 border ${form.formState.errors.email ? 'border-red-500 focus:ring-red-500' : 'border-white/20 focus:border-primary focus:ring-primary/50'} text-white rounded-xl px-4 py-3 outline-none focus:ring-2 transition-all placeholder:text-gray-500`}
                  placeholder="email@example.com"
                />
                {form.formState.errors.email && (
                  <p className="text-red-400 text-sm mt-1">{form.formState.errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Сообщение / Номера деталей</label>
                <textarea
                  {...form.register("message")}
                  rows={4}
                  className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-gray-500 resize-none"
                  placeholder="Интересуют запчасти..."
                />
              </div>

              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-xl px-6 py-4 flex items-center justify-center gap-2 shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Отправка...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Отправить заявку
                  </>
                )}
              </button>
              
              <p className="text-center text-xs text-gray-400 mt-4">
                Нажимая на кнопку, вы даете согласие на обработку персональных данных.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
