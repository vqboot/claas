import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-xl">СИ</span>
              </div>
              <span className="font-display font-black text-2xl text-white tracking-tight">
                СНАБТЕХИМПОРТ
              </span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
              Надежный поставщик оригинальных запчастей для сельскохозяйственной техники Claas. Обеспечиваем бесперебойную работу вашего бизнеса.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Контакты</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+79145703834" className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="font-semibold">+7 (914) 570-38-34</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@snabtehimport.ru" className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span>info@snabtehimport.ru</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Адрес</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>Амурская обл.,<br /> г. Благовещенск,<br />ул. Текстильная 112</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300 mt-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <span>Пн-Пт: 09:00 - 18:00</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} ООО «Снабтехимпорт». Все права защищены.</p>
          <p>Не является публичной офертой.</p>
        </div>
      </div>
    </footer>
  );
}
