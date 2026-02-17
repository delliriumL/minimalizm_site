import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bg-black text-white py-20 px-6 mt-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="text-3xl font-black tracking-tighter mb-6 block">
            INSITE<span className="text-zinc-500 font-light">HUB</span>
          </Link>
          <p className="text-zinc-400 max-w-md text-sm leading-relaxed mb-8">
            Лигалтех консалтинг на пересечении юриспруденции и искусственного интеллекта. 
            Создаем будущее правовых сервисов сегодня.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-sm hover:text-zinc-400 transition-colors">Telegram</a>
            <a href="#" className="text-sm hover:text-zinc-400 transition-colors">LinkedIn</a>
            <a href="#" className="text-sm hover:text-zinc-400 transition-colors">YouTube</a>
          </div>
        </div>
        
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-6">Навигация</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/about" className="hover:text-zinc-400 transition-colors">О нас</Link></li>
            <li><Link href="/services" className="hover:text-zinc-400 transition-colors">Услуги</Link></li>
            <li><Link href="/cases" className="hover:text-zinc-400 transition-colors">Кейсы</Link></li>
            <li><Link href="/blog" className="hover:text-zinc-400 transition-colors">Блог</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-6">Контакты</h4>
          <ul className="space-y-4 text-sm">
            <li className="text-zinc-400">г. Москва, ул. Арбат, 1</li>
            <li><a href="mailto:hello@insitehub.ai" className="hover:text-zinc-400 transition-colors">hello@insitehub.ai</a></li>
            <li><a href="tel:+79991234567" className="hover:text-zinc-400 transition-colors">+7 (999) 123-45-67</a></li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto pt-20 mt-20 border-t border-zinc-800 flex flex-col md:row justify-between items-center text-[10px] text-zinc-600 uppercase tracking-widest">
        <p>© 2026 INSITE HUB. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-8 mt-4 md:mt-0">
          <Link href="/privacy" className="hover:text-zinc-400 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-zinc-400 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};
