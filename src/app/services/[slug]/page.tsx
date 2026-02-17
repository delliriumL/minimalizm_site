"use client";

import React from "react";
import { useParams } from "next/navigation";
import { services } from "@/lib/data/services";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-black mb-4">УСЛУГА НЕ НАЙДЕНА</h1>
        <Link href="/services" className="text-sm font-bold uppercase border-b border-black">Назад к услугам</Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="pt-32 pb-20 px-6 md:px-20 border-b border-black">
        <Link href="/services" className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest mb-12 hover:text-zinc-500 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Назад к услугам</span>
        </Link>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          <div>
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-[0.2em] mb-4 block">
              {service.category}
            </span>
            <h1 className="text-4xl md:text-7xl font-black uppercase leading-[0.9] tracking-tighter">
              {service.title}
            </h1>
          </div>
          <p className="text-xl font-light text-zinc-500 uppercase leading-relaxed">
            {service.description}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="grid grid-cols-1 md:grid-cols-3 border-b border-black">
        <div className="col-span-2 p-6 md:p-20 border-r border-black">
          <h2 className="text-2xl font-black uppercase mb-12 border-b border-black pb-4">Что мы предлагаем</h2>
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <span className="text-4xl font-black text-zinc-100">0{i}</span>
                    <h4 className="text-sm font-black uppercase">Этап реализации {i}</h4>
                  </div>
                  <p className="text-sm font-light text-zinc-600 leading-relaxed">
                    Детальное описание процесса предоставления услуги, методология и ожидаемые результаты на данном этапе работы. Мы используем передовые ИИ-инструменты для анализа данных.
                  </p>
                </div>
              ))}
            </div>
            
            <div className="bg-zinc-50 p-12 border border-black/5 rounded-sm">
              <h3 className="text-xl font-black uppercase mb-8">Преимущества работы с нами</h3>
              <ul className="space-y-4">
                {[
                  "Глубокая юридическая экспертиза",
                  "Собственные ИИ-разработки для правового анализа",
                  "Полная конфиденциальность и безопасность",
                  "Индивидуальный подход к структурированию",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-4 text-sm font-medium">
                    <CheckCircle2 className="w-5 h-5 text-black" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sidebar / CTA */}
        <div className="col-span-1 p-6 md:p-12 space-y-12 bg-zinc-50/50">
          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Стоимость</h3>
            <p className="text-3xl font-black">от 150 000 ₽</p>
            <p className="text-xs text-zinc-500 uppercase font-medium">Окончательная стоимость зависит от сложности проекта и объема работы.</p>
          </div>

          <div className="space-y-8 pt-12 border-t border-black/10">
            <Link 
              href="/contact" 
              className="w-full flex justify-between items-center bg-black text-white p-6 text-xs font-black uppercase tracking-widest hover:bg-zinc-800 transition-colors"
            >
              <span>Оставить заявку</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/calculator" 
              className="w-full flex justify-between items-center border border-black p-6 text-xs font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all"
            >
              <span>Рассчитать стоимость</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="pt-12">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-6">Связанные услуги</h4>
            <div className="space-y-4">
              {services.slice(0, 3).filter(s => s.id !== service.id).map(s => (
                <Link key={s.id} href={`/services/${s.slug}`} className="block text-xs font-bold uppercase hover:underline">
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
