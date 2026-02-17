"use client";

import React, { useState } from "react";
import { ArrowRight, Send, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      toast.success("Заявка успешно отправлена");
    }, 1500);
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-32 pb-20 px-6 md:px-20 border-b border-black">
        <h1 className="text-[clamp(3rem,10vw,12rem)] font-black uppercase leading-[0.8] tracking-tighter mb-12">
          Связаться<br/>с нами
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-end">
          <p className="text-2xl font-light text-zinc-500 uppercase max-w-xl">
            Обсудите ваш проект с экспертами Insite Hub. Мы гарантируем полную конфиденциальность и оперативный ответ.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 border-b border-black">
        {/* Contact Form */}
        <div className="p-6 md:p-20 border-r border-black">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-20">
              <div className="w-20 h-20 bg-black text-white flex items-center justify-center rounded-full">
                <Check className="w-10 h-10" />
              </div>
              <h2 className="text-4xl font-black uppercase tracking-tighter">Спасибо!</h2>
              <p className="text-zinc-500 uppercase font-medium">Ваша заявка принята. Мы свяжемся с вами в течение 24 часов.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="text-xs font-black uppercase border-b border-black pb-2"
              >
                Отправить еще раз
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Ваше Имя</label>
                  <input 
                    required
                    type="text" 
                    placeholder="ИВАН ИВАНОВ"
                    className="w-full border-b border-zinc-200 py-4 focus:border-black focus:outline-none transition-colors bg-transparent uppercase text-sm font-bold"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Email</label>
                  <input 
                    required
                    type="email" 
                    placeholder="HELLO@COMPANY.COM"
                    className="w-full border-b border-zinc-200 py-4 focus:border-black focus:outline-none transition-colors bg-transparent uppercase text-sm font-bold"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Тип услуги</label>
                <select className="w-full border-b border-zinc-200 py-4 focus:border-black focus:outline-none transition-colors bg-transparent uppercase text-sm font-bold appearance-none">
                  <option>ВЫБЕРИТЕ УСЛУГУ</option>
                  <option>BLOCKCHAIN & DEFI</option>
                  <option>M&A СДЕЛКИ</option>
                  <option>НАЛОГОВЫЙ КОНСАЛТИНГ</option>
                  <option>ВНЕДРЕНИЕ ИИ</option>
                </select>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Сообщение</label>
                <textarea 
                  rows={4}
                  placeholder="ОПИШИТЕ ВАШ ЗАПРОС..."
                  className="w-full border-b border-zinc-200 py-4 focus:border-black focus:outline-none transition-colors bg-transparent uppercase text-sm font-bold resize-none"
                />
              </div>

              <button 
                disabled={isSubmitting}
                className="group flex items-center justify-between w-full bg-black text-white p-8 text-xs font-black uppercase tracking-[0.2em] hover:bg-zinc-800 transition-all disabled:bg-zinc-300"
              >
                <span>{isSubmitting ? "ОТПРАВКА..." : "ОТПРАВИТЬ ЗАЯВКУ"}</span>
                <Send className={cn("w-5 h-5 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform", isSubmitting && "animate-pulse")} />
              </button>
            </form>
          )}
        </div>

        {/* Contact Info */}
        <div className="p-6 md:p-20 bg-zinc-50 flex flex-col justify-between">
          <div className="space-y-20">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-8">Офис Москва</h4>
              <p className="text-3xl font-black uppercase leading-tight">
                УЛИЦА АРБАТ, 1<br/>119019, МОСКВА
              </p>
            </div>

            <div>
              <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-8">Прямые контакты</h4>
              <div className="space-y-4">
                <a href="mailto:hello@insitehub.ai" className="block text-2xl font-black uppercase hover:text-zinc-500 transition-colors">HELLO@INSITEHUB.AI</a>
                <a href="tel:+79991234567" className="block text-2xl font-black uppercase hover:text-zinc-500 transition-colors">+7 999 123 45 67</a>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-8">Соцсети</h4>
              <div className="flex space-x-8">
                <a href="#" className="text-xs font-black uppercase border-b border-black pb-1 hover:text-zinc-500 hover:border-zinc-500 transition-all">Telegram</a>
                <a href="#" className="text-xs font-black uppercase border-b border-black pb-1 hover:text-zinc-500 hover:border-zinc-500 transition-all">LinkedIn</a>
                <a href="#" className="text-xs font-black uppercase border-b border-black pb-1 hover:text-zinc-500 hover:border-zinc-500 transition-all">YouTube</a>
              </div>
            </div>
          </div>

          <div className="pt-20">
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest italic">
              "БУДУЩЕЕ ПРАВА — ЭТО НЕ ПРО ЗАКОНЫ, А ПРО АЛГОРИТМЫ, КОТОРЫЕ ИХ ОБЕСПЕЧИВАЮТ."
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
