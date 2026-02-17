"use client";

import React, { useState, useEffect } from "react";
import { services } from "@/lib/data/services";
import { ArrowRight, Calculator as CalcIcon, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function CalculatorPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [complexity, setComplexity] = useState(1);
  const [total, setTotal] = useState(0);

  const basePrice = 150000;

  useEffect(() => {
    let currentTotal = selectedServices.length * basePrice * complexity;
    setTotal(currentTotal);
  }, [selectedServices, complexity]);

  const toggleService = (id: string) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-32 pb-20 px-6 md:px-20 border-b border-black">
        <h1 className="text-[clamp(3rem,8vw,10rem)] font-black uppercase leading-[0.8] tracking-tighter mb-12">
          Калькулятор<br/>Стоимости
        </h1>
        <p className="text-2xl font-light text-zinc-500 uppercase max-w-2xl">
          Предварительный расчет стоимости услуг Insite Hub. Точная оценка предоставляется после консультации.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 border-b border-black">
        <div className="md:col-span-2 p-6 md:p-20 border-r border-black">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-12 text-zinc-400">1. Выберите услуги</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => toggleService(service.id)}
                className={cn(
                  "p-8 border text-left transition-all duration-300 flex justify-between items-start group",
                  selectedServices.includes(service.id) 
                    ? "border-black bg-black text-white" 
                    : "border-zinc-200 hover:border-black"
                )}
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest mb-4 block opacity-60">
                    {service.category}
                  </span>
                  <h3 className="text-sm font-black uppercase">{service.title}</h3>
                </div>
                {selectedServices.includes(service.id) && <Check className="w-5 h-5" />}
              </button>
            ))}
          </div>

          <h2 className="text-xs font-black uppercase tracking-[0.2em] mt-20 mb-12 text-zinc-400">2. Сложность проекта</h2>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Стандарт", val: 1, desc: "Типовые задачи" },
              { label: "Продвинутый", val: 1.5, desc: "Нестандартные кейсы" },
              { label: "Enterprise", val: 2.5, desc: "Сверхсложные проекты" }
            ].map((item) => (
              <button
                key={item.val}
                onClick={() => setComplexity(item.val)}
                className={cn(
                  "p-8 border text-left transition-all duration-300",
                  complexity === item.val ? "border-black bg-black text-white" : "border-zinc-200 hover:border-black"
                )}
              >
                <h4 className="text-sm font-black uppercase mb-2">{item.label}</h4>
                <p className="text-[10px] uppercase opacity-60">{item.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-1 p-6 md:p-12 bg-zinc-50/50 sticky top-20 h-fit">
          <div className="space-y-12">
            <div className="flex items-center space-x-4">
              <CalcIcon className="w-6 h-6" />
              <h3 className="text-xs font-black uppercase tracking-widest">Итоговый расчет</h3>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-400">
                <span>Услуг выбрано:</span>
                <span className="text-black">{selectedServices.length}</span>
              </div>
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-400">
                <span>Коэффициент сложности:</span>
                <span className="text-black">x{complexity}</span>
              </div>
            </div>

            <div className="pt-12 border-t border-black">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-4 block">Ориентировочная стоимость</span>
              <div className="text-5xl font-black mb-8">
                {total.toLocaleString()} ₽
              </div>
              <Button className="w-full bg-black text-white rounded-none py-8 text-xs font-black uppercase tracking-widest hover:bg-zinc-800">
                Заказать консультацию
              </Button>
            </div>

            <p className="text-[10px] text-zinc-400 leading-relaxed uppercase italic">
              *Данный расчет является предварительным и не является публичной офертой. 
              Для получения точного предложения свяжитесь с нашими экспертами.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
