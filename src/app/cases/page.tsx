"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cases = [
  {
    title: "Структурирование криптофонда в ОАЭ",
    category: "Blockchain & DeFi",
    year: "2025",
    description: "Разработка юридической обвязки для инвестиционного фонда с использованием смарт-контрактов."
  },
  {
    title: "M&A сделка в сфере FinTech",
    category: "Corporate",
    year: "2024",
    description: "Полное сопровождение слияния двух крупных IT-компаний с оценкой интеллектуальной собственности."
  },
  {
    title: "Внедрение ИИ в юротдел корпорации",
    category: "LegalTech",
    year: "2025",
    description: "Автоматизация анализа договоров и проверки контрагентов с помощью нейросетей."
  }
];

export default function CasesPage() {
  return (
    <div className="bg-white min-h-screen">
      <section className="pt-32 pb-20 px-6 md:px-20 border-b border-black">
        <h1 className="text-[clamp(3rem,10vw,12rem)] font-black uppercase leading-[0.8] tracking-tighter mb-12">
          Кейсы
        </h1>
        <p className="text-2xl font-light text-zinc-500 uppercase max-w-2xl">
          Практические результаты нашей работы и реализованные проекты.
        </p>
      </section>

      <section className="border-b border-black">
        {cases.map((item, idx) => (
          <Link 
            key={idx} 
            href={`/cases/${idx}`} 
            className="grid grid-cols-1 md:grid-cols-12 gap-8 p-12 border-b last:border-b-0 border-black hover:bg-black hover:text-white transition-colors duration-500 group"
          >
            <div className="md:col-span-1 text-xs font-bold text-zinc-400 uppercase">{item.year}</div>
            <div className="md:col-span-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block mb-2">{item.category}</span>
              <h3 className="text-3xl font-black uppercase leading-none">{item.title}</h3>
            </div>
            <div className="md:col-span-5 text-sm font-light opacity-60 group-hover:opacity-100 transition-opacity">
              {item.description}
            </div>
            <div className="md:col-span-2 flex justify-end items-center">
              <ArrowRight className="w-8 h-8 opacity-20 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-500" />
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
